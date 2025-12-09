import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IIdentificationDocumentType,
  IIdentificationDocumentTypePaylod,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  identificationDocumentTypeCode: string;
  identificationDocumentTypeTh: string;
}
interface IErrorMessage {
  identificationDocumentTypeCode?: string;
  identificationDocumentTypeTh?: string;
}
interface ISearchData {
  identificationDocumentTypeTh?: string;
}

export const IdentificationDocumentType: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    identificationDocumentTypeCode: "",
    identificationDocumentTypeTh: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IIdentificationDocumentType>({
    identificationDocumentTypeId: 0,
    identificationDocumentTypeEn: "",
    identificationDocumentTypeTh: "",
    identificationDocumentTypeCode: "",
    isExpiredDateRequired: false,
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [identificationDocumentTypeData, setIdentificationDocumentTypeData] =
    useState<IIdentificationDocumentType[]>([]);

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();
  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });
  const [search,] = useState<ISearchData>({});
  const [, setDropdown] = useState<IIdentificationDocumentType[]>([]);
  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);

  useEffect(() => {
    showLoading();
    MasterService.getIdentificationDocumentType()
      .then((res) => {
        setDropdown(res);
        hideLoading();
      })
      .catch(() => { });
    handleGetData(pagging);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    MasterService.postGetSomeIdentificationDocumentType(pagging)

      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setIdentificationDocumentTypeData(res.data);
        hideLoading();
      })
      .catch((err) => {
        hideLoading();
        error({ title: err.error });
      })
      .finally(() => { });
  };

  const handleAdd = () => {
    setSubmited(false);
    setMode("add");
    setFormData({
      identificationDocumentTypeCode: "",
      identificationDocumentTypeTh: "",
    });
    setErrorMessage({})
    popupRef.current?.openPopup();
  };

  const handleEdit = (data: IIdentificationDocumentType) => {
    setSubmited(false);
    setMode("edit");
    setEditTarget(data);
    setFormData({
      identificationDocumentTypeCode: data.identificationDocumentTypeCode,
      identificationDocumentTypeTh: data.identificationDocumentTypeTh,
    });
    setErrorMessage({})
    popupRef.current?.openPopup();
  };

  const handleDelete = (data: IIdentificationDocumentType) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ต้องการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteIdentificationDocumentTypeById(
          data.identificationDocumentTypeId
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

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if(errorMessage[key]){
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSave = () => {
    setSubmited(true);
    if (!formData.identificationDocumentTypeCode || !formData.identificationDocumentTypeTh) {
      return
    }
    const payload: IIdentificationDocumentTypePaylod = {
      identificationDocumentTypeEn: "",
      identificationDocumentTypeId: 0,
      identificationDocumentTypeTh: "",
      identificationDocumentTypeCode: "",
      isActive: false,
      isExpiredDateRequired: false,
      identificationDocument: [],
    };

    showLoading();
    if (mode === "add") {
      payload.identificationDocumentTypeCode =
        formData.identificationDocumentTypeCode;
      payload.identificationDocumentTypeTh =
        formData.identificationDocumentTypeTh;

      MasterService.postIdentificationDocumentType(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" });
          hideLoading();
          popupRef.current?.closePopup();
          setPagging({ ...pagging, page: 1 });
          handleGetData(pagging);
        })
        .catch(err => {
          error({ title: err.error })
          setErrorMessage({...err.message})
          hideLoading()
        })
        .finally(() => { });
    } else {
      payload.identificationDocumentTypeId =
        editTarget.identificationDocumentTypeId;
      payload.isActive = editTarget.isActive;
      payload.isExpiredDateRequired = editTarget.isExpiredDateRequired;
      payload.identificationDocumentTypeCode =
        formData.identificationDocumentTypeCode;
      payload.identificationDocumentTypeTh =
        formData.identificationDocumentTypeTh;

      MasterService.putIdentificationDocumentType(payload)
        .then((res) => {
          success({ title: "แก้ไขข้อมูลสำเร็จ" });
          hideLoading();
          popupRef.current?.closePopup();
          setPagging({ ...pagging, page: 1 });
          handleGetData(pagging);
        })
        .catch(err => {
          error({ title: err.error })
          setErrorMessage({...err.message})
          hideLoading()
        })
        .finally(() => { });
    }
  };
  const handleSearch = (pagging: IPaggingSearch) => {
    setPagging(pagging);
    handleGetData({ ...pagging, filter: search });
  };

  return (
    <>
      {/* <div className="flex   ">
        <div className="w-full">
          <BaseForm label="ประเภทเอกสารยืนยันตัวตน">
            <Dropdown
              data={dropdown}
              value={search.identificationDocumentTypeTh}
              onChange={(val, search) => {
                if (search) {
                  handleSearchChange(
                    "identificationDocumentTypeTh",
                    search.identificationDocumentTypeTh
                  );
                } else {
                  handleSearchChange("identificationDocumentTypeTh", undefined);
                }
              }}
              labelKey="identificationDocumentTypeTh"
              valueKey="identificationDocumentTypeId"
              placeholder="ประเภทเอกสารยืนยันตัวตน"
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
                handleSearch(pagging);
              }}
            />
          </div>
        </div>
      </BaseForm> */}

      <PopupDialog
        header={
          mode === "add" ? "เพิ่มประเภทเอกสารยืนยันตัวตน" : "แก้ไขประเภทเอกสารยืนยันตัวตน"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสหลักฐานแสดงตัวตน" required={true}>
                <InputText
                  placeholder="รหัสหลักฐานแสดงตัวตน"
                  value={formData.identificationDocumentTypeCode}
                  maxLength={1}
                  onChange={(val: string) => {
                    handleChange("identificationDocumentTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.identificationDocumentTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทหลักฐานแสดงตัวตน" required={true}>
                <InputText
                  placeholder="ประเภทหลักฐานแสดงตัวตน"
                  value={formData.identificationDocumentTypeTh}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("identificationDocumentTypeTh", val);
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
                  handleChange("identificationDocumentTypeCode", "");
                  handleChange("identificationDocumentTypeTh", "");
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
        header="รายการประเภทเอกสารยืนยันตัวตน"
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
        deleteFunction={handleDelete}
        data={identificationDocumentTypeData}
        columns={[
          {
            header: "รหัสหลักฐานแสดงตัวตน",
            key: "identificationDocumentTypeCode",
            class: "whitespace-nowrap",
            truncate:true,
            width:"15rem",
          },
          {
            header: "ประเภทหลักฐานแสดงตัวตน",
            key: "identificationDocumentTypeTh",
            class: "whitespace-nowrap",
            truncate:true,
            width:"15rem",
          },
          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่สร้าง",
            key: "createDate",
            class: "whitespace-nowrap",
            type: "datetime",
          },
          {
            header: "แก้ไขโดย",
            key: "updateByName",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่แก้ไข",
            key: "updateDate",
            class: "whitespace-nowrap",
            type: "datetime",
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

          handleGetData(p);

          handleSearch(p);
        }}
        onSort={(sortKey, sortMode) => {
          setPagging({
            ...pagging,
            sortBy: sortMode ? sortKey : undefined,
            order: sortMode,
          });
          handleSearch({
            ...pagging,
            sortBy: sortMode ? sortKey : undefined,
            order: sortMode,
          });
        }}
        totalItem={totalItem}
        totalPage={totalPage}
        page={pagging.page}
        itemsPerPage={pagging.size}
      />
    </>
  );
};
