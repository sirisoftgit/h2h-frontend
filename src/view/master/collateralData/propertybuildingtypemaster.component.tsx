import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IPropertyBuildingTypeMaster,
  IPropertyBuildingTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import Dropdown from "../../../component/ui/dropdown.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  dbdPropertyBuildingTypeCode: string;
  dbdPropertyBuildingTypeName: string;
}

interface IErrorMessage {
  dbdPropertyBuildingTypeCode?: string;
  dbdPropertyBuildingTypeName?: string;
}

interface ISearchData {
  dbdPropertyBuildingTypeName?: string;
}

export const PropertyBuildingTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdPropertyBuildingTypeCode: "",
    dbdPropertyBuildingTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [search, setSearch] = useState<ISearchData>({});

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IPropertyBuildingTypeMaster>({
    createBy: 0,
    createDate: "",
    dbdPropertyBuildingTypeCode: "",
    dbdPropertyBuildingTypeName: "",
    isActive: false,
    isDelete: false,
    propertyBuildingTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [currnetSearch, setCurrentSearch] = useState<ISearchData>({})
  const [propertyBuildingTypeMasterData, setPropertyBuildingTypeMasterData] =
    useState<IPropertyBuildingTypeMaster[]>([]);

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();
  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });


  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);
  const [dropdown, setDropdown] = useState<IPropertyBuildingTypeMaster[]>([]);
  useEffect(() => {
    handleGetData(pagging);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    MasterService.postGetSomePropertyBuildingTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setPropertyBuildingTypeMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error });
        hideLoading();
      })
      .finally(() => { });
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSave = () => {
    setSubmited(true);
    showLoading();
    if (
      !formData.dbdPropertyBuildingTypeCode ||
      formData.dbdPropertyBuildingTypeName === ""
    ) {
      hideLoading();
      return;
    }
    const payload: IPropertyBuildingTypeMasterPayload = {
      dbdPropertyBuildingTypeCode: "",
      dbdPropertyBuildingTypeName: "",
      propertyBuildingTypeId: 0,
      isActive: false,
    };

    if (mode === "add") {
      payload.dbdPropertyBuildingTypeCode =
        formData.dbdPropertyBuildingTypeCode;
      payload.dbdPropertyBuildingTypeName =
        formData.dbdPropertyBuildingTypeName;

      MasterService.postPropertyBuildingTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
          success({ title: "บันทึกข้อมูลสำเร็จ" });
          hideLoading();
        })
        .catch((err) => {
          if (err.status !== 409) {
            error({ title: err.error })
          }
          setErrorMessage({ ...err.message })
          hideLoading();
        })
        .finally(() => { });
    } else {
      payload.propertyBuildingTypeId = editTarget.propertyBuildingTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdPropertyBuildingTypeCode =
        formData.dbdPropertyBuildingTypeCode;
      payload.dbdPropertyBuildingTypeName =
        formData.dbdPropertyBuildingTypeName;

      MasterService.putPropertyBuildingTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
          success({ title: "บันทึกข้อมูลสำเร็จ" });
          hideLoading();
        })
        .catch((err) => {
          if (err.status !== 409) {
            error({ title: err.error })
          }
          setErrorMessage({ ...err.message })
          hideLoading();
        })
        .finally(() => { });
    }
  };

  const handleAdd = () => {
    setSubmited(false);
    setErrorMessage({})
    setMode("add");
    setFormData({
      dbdPropertyBuildingTypeCode: "",
      dbdPropertyBuildingTypeName: "",
    });
    popupRef.current?.openPopup();
  };

  const handleEdit = (data: IPropertyBuildingTypeMaster) => {
    setSubmited(false);
    setErrorMessage({})
    setMode("edit");
    setEditTarget(data);
    setFormData({
      dbdPropertyBuildingTypeCode: data.dbdPropertyBuildingTypeCode,
      dbdPropertyBuildingTypeName: data.dbdPropertyBuildingTypeName,
    });
    popupRef.current?.openPopup();
  };

  const handleDelete = (data: IPropertyBuildingTypeMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deletePropertyBuildingTypeMasterById(
          data.propertyBuildingTypeId
        )
          .then(() => {
            handleSearch(pagging);
            success({ title: "ลบข้อมูลสำเร็จ" });
            hideLoading();
          })
          .catch((err) => {
            error({ title: err.error });
            hideLoading();
          });
      },
      onClose: () => { },
    });
  };

  const handleSearchClear = () => {
    setSearch({
      dbdPropertyBuildingTypeName: undefined,
    });
    setCurrentSearch({
      dbdPropertyBuildingTypeName: undefined,
    });
    const p = { ...pagging, page: 1 };
    setPagging(p);
    handleGetData(p);
  };
  const handleSearchChange = (key: keyof ISearchData, value: any) => {
    setSearch((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearch = (pagging: IPaggingSearch, search?: ISearchData) => {
    if (search) {
      setCurrentSearch(search);
    }
    setPagging(pagging);
    handleGetData({ ...pagging, filter: search ? search : currnetSearch });
  };

  return (
    <>
      <div className="flex   ">
        <div className="w-full">
          <BaseForm label="ประเภทสิ่งปลูกสร้าง">
            <Dropdown
              data={dropdown}
              value={search.dbdPropertyBuildingTypeName}
              onChange={(val, search) => {
                if (search) {
                  handleSearchChange(
                    "dbdPropertyBuildingTypeName",
                    search.dbdPropertyBuildingTypeName
                  );
                } else {
                  handleSearchChange("dbdPropertyBuildingTypeName", undefined);
                }
              }}
              labelKey="dbdPropertyBuildingTypeName"
              valueKey="propertyBuildingTypeId"
              placeholder="ประเภทสิ่งปลูกสร้าง"
              onOpen={() => {
                MasterService.getPropertyBuildingTypeMaster()
                  .then((res) => {
                    setDropdown(res);
                  })
                  .catch((err) => {
                    error({ title: err.error });
                  });
              }}
            />
          </BaseForm>
        </div>
      </div>

      <BaseForm>
        <div className="flex justify-end gap-4">
          <div className="w-[140px] h-[40px]">
            <Button
              text="ล้างการค้นหา"
              outline
              iconSrc={"/icons/cross.svg"}
              onClick={handleSearchClear}
              iconSize={13}
            />
          </div>

          <div className="w-[120px] h-[40px]">
            <Button
              text="ค้นหา"
              onClick={() => {
                const p = pagging;
                p.page = 1;
                p.sortBy = undefined;
                p.order = undefined;
                handleSearch(pagging, search);
              }}
            />
          </div>
        </div>
      </BaseForm>

      <PopupDialog
        header={
          mode === "add"
            ? "เพิ่มประเภทสิ่งปลูกสร้าง"
            : "แก้ไขประเภทสิ่งปลูกสร้าง"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทสิ่งปลูกสร้าง" required>
                <InputText
                  placeholder="รหัสประเภทสิ่งปลูกสร้าง"
                  value={formData.dbdPropertyBuildingTypeCode}
                  maxLength={1}
                  onChange={(val: string) => {
                    handleChange("dbdPropertyBuildingTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdPropertyBuildingTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทสิ่งปลูกสร้าง" required>
                <InputText
                  placeholder="ประเภทสิ่งปลูกสร้าง"
                  value={formData.dbdPropertyBuildingTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdPropertyBuildingTypeName", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>
          </div>
          <div className="flex mt-6 space-x-4 mx-8 mb-4">
            <div className="ml-auto flex space-x-4">
              <Button
                text="ยกเลิก"
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="white"
                className="p-[12px] text-[16px]"
                onClick={() => {
                  popupRef.current?.closePopup();
                  handleChange("dbdPropertyBuildingTypeCode", "");
                  handleChange("dbdPropertyBuildingTypeName", "");
                }}
              />
              <Button
                text="บันทึก"
                className="p-[12px] text-[16px]  min-w-[100px]"
                onClick={() => {
                  handleSave();
                }}
              />
            </div>
          </div>
        </div>
      </PopupDialog>

      <DataTable
        header="รายการประเภทสิ่งปลูกสร้าง"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        showEdit
        showDelete
        addMode="function"
        addFunction={handleAdd}
        editMode="function"
        editFunction={handleEdit}
        deleteMode="function"
        scrollOffset={-300}
        deleteFunction={handleDelete}
        data={propertyBuildingTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทสิ่งปลูกสร้าง",
            key: "dbdPropertyBuildingTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทสิ่งปลูกสร้าง",
            key: "dbdPropertyBuildingTypeName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "16rem",
          },
          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่สร้าง",
            key: "createDate",
            type: "datetime",
            class: "whitespace-nowrap",
            truncate: false,
            width: "12rem",
          },
          {
            header: "แก้ไขโดย",
            key: "updateByName",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่แก้ไข",
            key: "updateDate",
            type: "datetime",
            class: "whitespace-nowrap",
            truncate: false,
            width: "12rem",
          },
        ]}
        onPageChange={(newPage) => {
          const p = pagging;
          p.page = newPage;
          setPagging({ ...pagging, page: newPage });
          handleSearch(p);
        }}
        onSizeChange={(newSize) => {
          const p = pagging;
          p.page = 1;
          p.size = newSize;
          setPagging({ ...pagging, page: 1, size: newSize });
          handleSearch(p);
        }}
        totalItem={totalItem}
        totalPage={totalPage}
        page={pagging.page}
        itemsPerPage={pagging.size}
      />
    </>
  );
};
