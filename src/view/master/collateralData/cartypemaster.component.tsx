import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  ICarTypeMaster,
  ICarTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";
import Dropdown from "../../../component/ui/dropdown.component";

interface IFormData {
  cbsCarTypeCode: string;
  cbsCarTypeName: string;
  dbdCarTypeCode: string;
  dbdCarTypeName: string;
}

interface IErrorMessage {
  cbsCarTypeCode?: string;
  cbsCarTypeName?: string;
  dbdCarTypeCode?: string;
  dbdCarTypeName?: string;
}

interface ISearchData {
  dbdCarTypeName?: string;
}

export const CarTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsCarTypeCode: "",
    cbsCarTypeName: "",
    dbdCarTypeCode: "",
    dbdCarTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [search, setSearch] = useState<ISearchData>({});

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<ICarTypeMaster>({
    carTypeId: 0,
    cbsCarTypeCode: "",
    cbsCarTypeName: "",
    createBy: 0,
    createDate: "",
    dbdCarTypeCode: "",
    dbdCarTypeName: "",
    isActive: false,
    isDelete: false,
    updateBy: 0,
    updateDate: "",
  });

  const [carTypeMasterData, setCarTypeMasterData] = useState<ICarTypeMaster[]>(
    []
  );

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();
  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });
  const [currnetSearch, setCurrentSearch] = useState<ISearchData>({});
  const [carTypeDropdown, setCarTypeDropdown] = useState<ICarTypeMaster[]>([]);
  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);

  useEffect(() => {
    handleGetData(pagging);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    MasterService.postGetSomeCarTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setCarTypeMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        hideLoading();
      })
      .finally(() => { });
  };

  const handleAdd = () => {
    setSubmited(false);
    setErrorMessage({})
    setMode("add");
    setFormData({
      cbsCarTypeCode: "",
      cbsCarTypeName: "",
      dbdCarTypeCode: "",
      dbdCarTypeName: "",
    });
    popupRef.current?.openPopup();
  };

  const handleEdit = (data: ICarTypeMaster) => {
    setSubmited(false);
    setErrorMessage({})
    setMode("edit");
    setEditTarget(data);
    setFormData({
      cbsCarTypeCode: data.cbsCarTypeCode,
      cbsCarTypeName: data.cbsCarTypeName,
      dbdCarTypeCode: data.dbdCarTypeCode,
      dbdCarTypeName: data.dbdCarTypeName,
    });
    popupRef.current?.openPopup();
  };

  const handleDelete = (data: ICarTypeMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteCarTypeMasterById(data.carTypeId)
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

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSave = () => {
    setSubmited(true);

    if (!formData.dbdCarTypeCode || !formData.dbdCarTypeName) {
      return
    }
    const payload: ICarTypeMasterPayload = {
      carTypeId: 0,
      cbsCarTypeCode: "",
      cbsCarTypeName: "",
      dbdCarTypeCode: "",
      dbdCarTypeName: "",
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.cbsCarTypeCode = formData.cbsCarTypeCode;
      payload.cbsCarTypeName = formData.cbsCarTypeName;
      payload.dbdCarTypeCode = formData.dbdCarTypeCode;
      payload.dbdCarTypeName = formData.dbdCarTypeName;

      MasterService.postCarTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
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
      payload.carTypeId = editTarget.carTypeId;
      payload.isActive = editTarget.isActive;
      payload.cbsCarTypeCode = formData.cbsCarTypeCode;
      payload.cbsCarTypeName = formData.cbsCarTypeName;
      payload.dbdCarTypeCode = formData.dbdCarTypeCode;
      payload.dbdCarTypeName = formData.dbdCarTypeName;

      MasterService.putCarTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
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

  const handleSearchClear = () => {
    setSearch({
      dbdCarTypeName: undefined,
    });
    setCurrentSearch({
      dbdCarTypeName: undefined,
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

  const handleReset = () => {
    setSearch({});
  };

  return (
    <>
      <div className="flex   ">
        <div className="w-full">
          <BaseForm label="ประเภทรถยนต์">
            <Dropdown
              data={carTypeDropdown}
              value={search.dbdCarTypeName}
              onChange={(val, car) => {
                if (car) {
                  handleSearchChange("dbdCarTypeName", car.dbdCarTypeName);
                } else {
                  handleSearchChange("dbdCarTypeName", undefined);
                }
              }}
              labelKey="dbdCarTypeName"
              valueKey="carTypeId"
              placeholder="ประเภทรถยนต์"
              onClear={() => {
                handleSearchChange("dbdCarTypeName", undefined);
              }}
              onOpen={() => {
                MasterService.getCarTypeMaster()
                  .then((res) => {
                    setCarTypeDropdown(res);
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
        header={mode === "add" ? "เพิ่มประเภทรถยนต์" : "แก้ไขประเภทรถยนต์"}
        ref={popupRef}
        onClose={() => {
          handleChange("cbsCarTypeCode", "");
          handleChange("cbsCarTypeName", "");
          handleChange("dbdCarTypeCode", "");
          handleChange("dbdCarTypeName", "");
        }}
      >
        <div className="w-full">
          <div className="flex flex-wrap gap-4 mx-8">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสรถยนต์" required>
                <InputText
                  placeholder="รหัสรถยนต์"
                  value={formData.dbdCarTypeCode}
                  maxLength={4}
                  onChange={(val: string) => {
                    handleChange("dbdCarTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdCarTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ประเภทรถยนต์" required>
                <InputText
                  placeholder="ประเภทรถยนต์"
                  value={formData.dbdCarTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdCarTypeName", val);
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
                  handleChange("cbsCarTypeCode", "");
                  handleChange("cbsCarTypeName", "");
                  handleChange("dbdCarTypeCode", "");
                  handleChange("dbdCarTypeName", "");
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
        header="รายการประเภทรถยนต์"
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
        data={carTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทรถยนต์",
            key: "dbdCarTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทรถยนต์",
            key: "dbdCarTypeName",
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
