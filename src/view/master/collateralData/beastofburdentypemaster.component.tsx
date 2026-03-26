import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IBeastOfBurdenTypeMaster,
  IBeastOfBurdenTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  dbdBeastOfBurdenTypeCode: string;
  dbdBeastOfBurdenTypeName: string;
}

interface IErrorMessage {
  dbdBeastOfBurdenTypeCode?: string;
  dbdBeastOfBurdenTypeName?: string;
}

export const BeastOfBurdenTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdBeastOfBurdenTypeCode: "",
    dbdBeastOfBurdenTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [searchText] = useState<string>("");

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IBeastOfBurdenTypeMaster>({
    beastOfBurdenTypeId: 0,
    dbdBeastOfBurdenTypeCode: "",
    dbdBeastOfBurdenTypeName: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [beastOfBurdenTypeMasterData, setBeastOfBurdenTypeMasterData] =
    useState<IBeastOfBurdenTypeMaster[]>([]);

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
    MasterService.postGetSomeBeastOfBurdenTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setBeastOfBurdenTypeMasterData(res.data);
        hideLoading();
      })
      .catch((err) => { })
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

    if (!formData?.dbdBeastOfBurdenTypeCode || !formData?.dbdBeastOfBurdenTypeName
    ) {
      return
    }

    const payload: IBeastOfBurdenTypeMasterPayload = {
      beastOfBurdenTypeId: 0,
      dbdBeastOfBurdenTypeCode: "",
      dbdBeastOfBurdenTypeName: "",
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdBeastOfBurdenTypeCode = formData.dbdBeastOfBurdenTypeCode;
      payload.dbdBeastOfBurdenTypeName = formData.dbdBeastOfBurdenTypeName;

      MasterService.postBeastOfBurdenTypeMaster(payload)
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
      payload.beastOfBurdenTypeId = editTarget.beastOfBurdenTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdBeastOfBurdenTypeCode = formData.dbdBeastOfBurdenTypeCode;
      payload.dbdBeastOfBurdenTypeName = formData.dbdBeastOfBurdenTypeName;

      MasterService.putBeastOfBurdenTypeMaster(payload)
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
      dbdBeastOfBurdenTypeCode: "",
      dbdBeastOfBurdenTypeName: "",
    });
    popupRef.current?.openPopup();
  };

  const handleEdit = (data: IBeastOfBurdenTypeMaster) => {
    setSubmited(false);
    setErrorMessage({})
    setMode("edit");
    setEditTarget(data);
    setFormData({
      dbdBeastOfBurdenTypeCode: data.dbdBeastOfBurdenTypeCode,
      dbdBeastOfBurdenTypeName: data.dbdBeastOfBurdenTypeName,
    });
    popupRef.current?.openPopup();
  };

  const handleDelete = (data: IBeastOfBurdenTypeMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteBeastOfBurdenTypeMasterById(
          data.beastOfBurdenTypeId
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

  const handleSearch = (p: IPaggingSearch) => {
    const payload: IPaggingSearch = {
      ...p,
      filter: {
        dbdBeastOfBurdenTypeName: searchText || undefined,
      },
    };
    setPagging(payload);
    handleGetData(payload);
  };

  return (
    <>
      <PopupDialog
        header={
          mode === "add" ? "เพิ่มประเภทสัตว์พาหนะ" : "แก้ไขประเภทสัตว์พาหนะ"
        }
        ref={popupRef}
        onClose={() => {
          handleChange("dbdBeastOfBurdenTypeCode", "");
          handleChange("dbdBeastOfBurdenTypeName", "");
        }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทสัตว์พาหนะ" required>
                <InputText
                  placeholder="รหัสประเภทสัตว์พาหนะ"
                  value={formData.dbdBeastOfBurdenTypeCode}
                  maxLength={1}
                  onChange={(val: string) => {
                    handleChange("dbdBeastOfBurdenTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdBeastOfBurdenTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทสัตว์พาหนะ" required>
                <InputText
                  placeholder="ประเภทสัตว์พาหนะ"
                  value={formData.dbdBeastOfBurdenTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdBeastOfBurdenTypeName", val);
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
                  handleChange("dbdBeastOfBurdenTypeCode", "");
                  handleChange("dbdBeastOfBurdenTypeName", "");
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
        header="รายการประเภทสัตว์พาหนะ"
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
        data={beastOfBurdenTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทสัตว์พาหนะ",
            key: "dbdBeastOfBurdenTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทสัตว์พาหนะ",
            key: "dbdBeastOfBurdenTypeName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "14rem",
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
