import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IJuristicType,
  IJuristicTypePayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  dbdJuristicTypeCode: string;
  dbdJuristicTypeName: string;
}

interface IErrorMessage {
  dbdJuristicTypeCode?: string;
  dbdJuristicTypeName?: string;
}

export const JuristicType: React.FC = () => {
  //form
  const [formData, setFormData] = useState<IFormData>({
    dbdJuristicTypeCode: "",
    dbdJuristicTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [submit, setSubmit] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IJuristicType>({
    juristicTypeId: 0,
    dbdJuristicTypeCode: "",
    dbdJuristicTypeName: "",
    juristicName: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [juristicTypeData, setJuristicTypeData] = useState<IJuristicType[]>([]);

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();

  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);

  //popup control ref
  const popupRef = useRef<IPopupRef>(null);

  useEffect(() => {
    handleGetData(pagging);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    MasterService.postGetSomeJuristicTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setJuristicTypeData(res.data);
        hideLoading();
      })
      .catch((err) => {
        hideLoading();
      })
      .finally(() => { });
  };

  const handleAdd = () => {
    setSubmit(false);
    setMode("add");
    setFormData({
      dbdJuristicTypeCode: "",
      dbdJuristicTypeName: "",
    });
    setErrorMessage({})
    popupRef.current?.openPopup();
  };

  const handleEdit = (data: IJuristicType) => {
    setSubmit(false);
    setMode("edit");
    setEditTarget(data);
    setFormData({
      dbdJuristicTypeCode: data.dbdJuristicTypeCode,
      dbdJuristicTypeName: data.dbdJuristicTypeName,
    });
    setErrorMessage({})
    popupRef.current?.openPopup();
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSave = () => {
    setSubmit(true);

    if (!formData.dbdJuristicTypeCode || !formData.dbdJuristicTypeName) {
      return;
    }
    const payload: IJuristicTypePayload = {
      juristicTypeId: 0,
      dbdJuristicTypeCode: "",
      dbdJuristicTypeName: "",
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdJuristicTypeCode = formData.dbdJuristicTypeCode;
      payload.dbdJuristicTypeName = formData.dbdJuristicTypeName;

      MasterService.postJuristicTypeMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" });
          popupRef.current?.closePopup();
          setPagging({ ...pagging, page: 1 });
          handleGetData(pagging);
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
      payload.juristicTypeId = editTarget.juristicTypeId;
      payload.dbdJuristicTypeCode = formData.dbdJuristicTypeCode;
      payload.dbdJuristicTypeName = formData.dbdJuristicTypeName;

      MasterService.putJuristicTypeMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" });
          popupRef.current?.closePopup();
          setPagging({ ...pagging, page: 1 });
          handleGetData(pagging);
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

  const handleDelete = (id: any) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteJuristicTypeMasterById(id)
          .then(() => {
            success({ title: "ลบข้อมูลสำเร็จ" });
            handleGetData(pagging);
            hideLoading();
          })
          .catch((err) => {
            error({ title: err.error });
            hideLoading();
          })
          .finally(() => { });
      },
      onClose: () => { },
    });
  };

  const handleSearch = (p: IPaggingSearch) => {

    setPagging({ ...p });
    handleGetData({ ...p })

    // showLoading();
    // MasterService.postGetSomeJuristicTypeMaster({
    //   ...p,
    // })
    //   .then((res) => {
    //     setJuristicTypeData(res.data);
    //     hideLoading();
    //   })
    //   .catch((err) => {
    //     error({ title: err.error });
    //     hideLoading();
    //   });
  };

  return (
    <>
      <PopupDialog
        header={
          mode === "add" ? "เพิ่มประเภทนิติบุคคล (DBD)" : "แก้ไขประเภทนิติบุคคล (DBD)"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8 flex-wrap">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสประเภทนิติบุคคล" required={true}>
                <InputText
                  placeholder="รหัสประเภทนิติบุคคล"
                  value={formData.dbdJuristicTypeCode}
                  maxLength={1}
                  onChange={(val: string) => {
                    handleChange("dbdJuristicTypeCode", val);
                  }}
                  required
                  submited={submit}
                  forceErrorMessage={errorMessage.dbdJuristicTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ประเภทนิติบุคคล" required={true}>
                <InputText
                  placeholder="ประเภทนิติบุคคล"
                  value={formData.dbdJuristicTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdJuristicTypeName", val);
                  }}
                  required
                  submited={submit}
                />
              </BaseForm>
            </div>
          </div>
          <div className="flex mt-6 space-x-4 mx-8 mb-4">
            <div className="ml-auto flex space-x-4">
              <Button
                text="ยกเลิก"
                className="p-[12px] w-[100px] h-[40px] text-[16px]"
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="white"
                onClick={() => {
                  popupRef.current?.closePopup();
                  handleChange("dbdJuristicTypeCode", "");
                  handleChange("dbdJuristicTypeName", "");
                }}
              />
              <Button
                text="บันทึก"
                className="p-[12px] w-[100px] h-[40px] text-[16px]"
                onClick={() => {
                  handleSave();
                }}
              />
            </div>
          </div>
        </div>
      </PopupDialog>

      <DataTable
        header="รายการประเภทนิติบุคคล"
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
        deleteFunction={(data: IJuristicType, index) => {
          handleDelete(data.juristicTypeId);
        }}
        data={juristicTypeData}
        columns={[
          {
            header: "รหัสประเภทนิติบุคคล",
            key: "dbdJuristicTypeCode",
            class: "whitespace-nowrap",
            truncate: true,
          },
          {
            header: "ประเภทนิติบุคคล",
            key: "dbdJuristicTypeName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "14rem",
          },
          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
            truncate: true,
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
          },
          {
            // region วันที่แก้ไขตอนสร้างยังไม่แสดงเป็น - ที่ต้องแก้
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
        onSort={(sortKey, sortMode) => {
          // setPagging({
          //   ...pagging,
          //   sortBy: sortMode ? sortKey : undefined,
          //   order: sortMode,
          // });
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
