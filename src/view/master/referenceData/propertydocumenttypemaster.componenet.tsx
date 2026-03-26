import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IPropertyDocumentTypeMaster,
  IPropertyDocumentTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  dbdPropertyDocumentTypeCode: string;
  dbdPropertyDocumentTypeName: string;
}

interface IErrorMessage {
  dbdPropertyDocumentTypeCode?: string;
  dbdPropertyDocumentTypeName?: string;
}

export const PropertyDocumentTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdPropertyDocumentTypeCode: "",
    dbdPropertyDocumentTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [searchText, setSearchText] = useState<string>("");

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IPropertyDocumentTypeMaster>({
    createBy: 0,
    createDate: "",
    dbdPropertyDocumentTypeCode: "",
    dbdPropertyDocumentTypeName: "",
    isActive: false,
    isDelete: false,
    propertyDocumentTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [propertyDocumentTypeMasterData, setPropertyDocumentTypeMasterData] =
    useState<IPropertyDocumentTypeMaster[]>([]);

  const { showLoading, hideLoading } = useLoading();
  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);
  useEffect(() => {
    handleGetData(pagging);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    MasterService.postGetSomePropertyDocumentTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setPropertyDocumentTypeMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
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
    if (!formData.dbdPropertyDocumentTypeCode || !formData.dbdPropertyDocumentTypeName) {
      return
    }
    const payload: IPropertyDocumentTypeMasterPayload = {
      dbdPropertyDocumentTypeCode: "",
      dbdPropertyDocumentTypeName: "",
      isActive: false,
      propertyDocumentTypeId: 0,
    };
    showLoading();
    if (mode === "add") {
      payload.dbdPropertyDocumentTypeCode =
        formData.dbdPropertyDocumentTypeCode;
      payload.dbdPropertyDocumentTypeName =
        formData.dbdPropertyDocumentTypeName;

      MasterService.postPropertyDocumentTypeMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          hideLoading();
          popupRef.current?.closePopup();
          handleGetData(pagging);
        })
        .catch(err => {
          if (err.status !== 409) {
            error({ title: err.error })
          }
          setErrorMessage({ ...err.message })
          hideLoading()
        })
        .finally(() => { });
    } else {
      payload.propertyDocumentTypeId = editTarget.propertyDocumentTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdPropertyDocumentTypeCode =
        formData.dbdPropertyDocumentTypeCode;
      payload.dbdPropertyDocumentTypeName =
        formData.dbdPropertyDocumentTypeName;

      MasterService.putPropertyDocumentTypeMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          popupRef.current?.closePopup();
          hideLoading();
          handleGetData(pagging);

        })
        .catch(err => {
          if (err.status !== 409) {
            error({ title: err.error })
          }
          setErrorMessage({ ...err.message })
          hideLoading()
        })
        .finally(() => { });
    }
  };

  const handleAdd = () => {
    setSubmited(false)
    setFormData({
      dbdPropertyDocumentTypeCode: "",
      dbdPropertyDocumentTypeName: "",

    })
    setErrorMessage({})
    setMode("add");
    //getDropdown
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: IPropertyDocumentTypeMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      dbdPropertyDocumentTypeCode: data.dbdPropertyDocumentTypeCode,
      dbdPropertyDocumentTypeName: data.dbdPropertyDocumentTypeName,

    })
    setErrorMessage({})
    setMode("edit");

    popupRef.current?.openPopup();
  }

  const handleDelete = (id: any) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deletePropertyDocumentTypeMasterById(id)
          .then(() => {
            success({ title: "ลบข้อมูลสำเร็จ" })
            handleGetData(pagging);
            hideLoading();
          })

          .catch(err => {
            error({ title: err.error })
            hideLoading()
          })
          .finally(() => { });
      },
      onClose: () => { },
    })
  }

  const handleSearch = (p: IPaggingSearch) => {
    const payload: IPaggingSearch = {
      ...p,
      filter: {
        dbdPropertyDocumentTypeName: searchText || undefined,
      },
    };
    setPagging(payload);
    handleGetData(payload);
  };
  return (
    <>
      {/* {false && <>
      <div className="flex   ">
        <div className="w-full">
          <BaseForm label="ประเภทอสังหาริมทรัพย์ ">
            <InputText
              placeholder="ประเภทอสังหาริมทรัพย์"
              value={searchText}
              maxLength={50}
              onChange={(val: string) => {
                setSearchText(val);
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
              onClick={() => {
                setSearchText("");
              }}
              iconSize={13}
            />
          </div>

          <div className="w-[120px] h-[40px]">
            <Button
              text="ค้นหา"
              onClick={() => {
                handleSearch({ ...pagging, page: 1, sortBy: undefined, order: undefined });
              }}
            />
          </div>
        </div>
      </BaseForm>
      </>} */}

      <PopupDialog
        header={
          mode === "add" ? "เพิ่มประเภทเอกสารอ้างอิงอสังหาริมทรัพย์" : "แก้ไขประเภทเอกสารอ้างอิงอสังหาริมทรัพย์"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทเอกสารอ้างอิงอสังหาทรัพย์" required>
                <InputText
                  placeholder="รหัสประเภทเอกสารอ้างอิงอสังหาทรัพย์"
                  value={formData.dbdPropertyDocumentTypeCode}
                  maxLength={1}
                  onChange={(val: string) => {
                    handleChange("dbdPropertyDocumentTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdPropertyDocumentTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทเอกสารอ้างอิงอสังหาทรัพย์" required>
                <InputText
                  placeholder="ประเภทเอกสารอ้างอิงอสังหาทรัพย์"
                  value={formData.dbdPropertyDocumentTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdPropertyDocumentTypeName", val);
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
                  handleChange("dbdPropertyDocumentTypeCode", "");
                  handleChange("dbdPropertyDocumentTypeName", "");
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
        header="รายการประเภทเอกสารอ้างอิงอสังหาริมทรัพย์"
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
        deleteFunction={(data: IPropertyDocumentTypeMaster, index) => {
          handleDelete(data.propertyDocumentTypeId);
        }}
        data={propertyDocumentTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทเอกสารอ้างอิงอสังหาริมทรัพย์",
            key: "dbdPropertyDocumentTypeCode",
            class: "whitespace-nowrap",
            width: "18.25rem",
          },
          {
            header: "ประเภทเอกสารอ้างอิงอสังหาริมทรัพย์",
            key: "dbdPropertyDocumentTypeName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "17rem",
          },
          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "8rem",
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
            truncate: true,
            width: "8rem",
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
