import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IIntellectualPropertyTypeMaster,
  IIntellectualPropertyTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  dbdIntellectualPropertyTypeCode: string;
  dbdIntellectualPropertyTypeName: string;
}

interface IErrorMessage {
  dbdIntellectualPropertyTypeCode?: string;
  dbdIntellectualPropertyTypeName?: string;
}

export const IntellectualPropertyTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdIntellectualPropertyTypeCode: "",
    dbdIntellectualPropertyTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IIntellectualPropertyTypeMaster>(
    {
      dbdIntellectualPropertyTypeCode: "",
      dbdIntellectualPropertyTypeName: "",
      intellectualPropertyTypeId: 0,
      isActive: false,
      isDelete: false,
      createBy: 0,
      createDate: "",
      updateBy: 0,
      updateDate: "",
    }
  );

  const [
    intellectualPropertyTypeMasterData,
    setIntellectualPropertyTypeMasterData,
  ] = useState<IIntellectualPropertyTypeMaster[]>([]);

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();
  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);
  useEffect(() => {
    handleGetData(pagging);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    MasterService.postGetSomeIntellectualPropertyTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setIntellectualPropertyTypeMasterData(res.data);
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
      dbdIntellectualPropertyTypeCode: "",
      dbdIntellectualPropertyTypeName: "",
    });
    popupRef.current?.openPopup();
  };

  const handleEdit = (data: IIntellectualPropertyTypeMaster) => {
    setSubmited(false);
    setErrorMessage({})
    setMode("edit");
    setEditTarget(data);
    setFormData({
      dbdIntellectualPropertyTypeCode: data.dbdIntellectualPropertyTypeCode,
      dbdIntellectualPropertyTypeName: data.dbdIntellectualPropertyTypeName,
    });
    popupRef.current?.openPopup();
  };

  const handleDelete = (data: IIntellectualPropertyTypeMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteIntellectualPropertyTypeMasterById(
          data.intellectualPropertyTypeId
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
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSave = () => {
    setSubmited(true);

    if (!formData.dbdIntellectualPropertyTypeCode || !formData.dbdIntellectualPropertyTypeName) {
      return
    }
    const payload: IIntellectualPropertyTypeMasterPayload = {
      dbdIntellectualPropertyTypeCode: "",
      dbdIntellectualPropertyTypeName: "",
      intellectualPropertyTypeId: 0,
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdIntellectualPropertyTypeCode =
        formData.dbdIntellectualPropertyTypeCode;
      payload.dbdIntellectualPropertyTypeName =
        formData.dbdIntellectualPropertyTypeName;

      MasterService.postIntellectualPropertyTypeMaster(payload)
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
      payload.intellectualPropertyTypeId =
        editTarget.intellectualPropertyTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdIntellectualPropertyTypeCode =
        formData.dbdIntellectualPropertyTypeCode;
      payload.dbdIntellectualPropertyTypeName =
        formData.dbdIntellectualPropertyTypeName;

      MasterService.putIntellectualPropertyTypeMaster(payload)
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

  const handleSearch = (pagging: IPaggingSearch) => {
    setPagging(pagging);
    handleGetData({ ...pagging });
  };

  return (
    <>
      <PopupDialog
        header={
          mode === "add" ? "เพิ่มประเภททรัพย์สินทางปัญญา" : "แก้ไขประเภททรัพย์สินทางปัญญา"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภททรัพย์สินทางปัญญา" required>
                <InputText
                  placeholder="รหัสประเภททรัพย์สินทางปัญญา"
                  value={formData.dbdIntellectualPropertyTypeCode}
                  maxLength={1}
                  onChange={(val: string) => {
                    handleChange("dbdIntellectualPropertyTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdIntellectualPropertyTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภททรัพย์สินทางปัญญา" required>
                <InputText
                  placeholder="ประเภททรัพย์สินทางปัญญา"
                  value={formData.dbdIntellectualPropertyTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdIntellectualPropertyTypeName", val);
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
                  handleChange("dbdIntellectualPropertyTypeCode", "");
                  handleChange("dbdIntellectualPropertyTypeName", "");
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
        header="รายการประเภททรัพย์สินทางปัญญา"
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
        data={intellectualPropertyTypeMasterData}
        columns={[
          {
            header: "รหัสประเภททรัพย์สินทางปัญญา",
            key: "dbdIntellectualPropertyTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภททรัพย์สินทางปัญญา",
            key: "dbdIntellectualPropertyTypeName",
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
