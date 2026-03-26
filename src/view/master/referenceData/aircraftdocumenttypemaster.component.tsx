import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IAircraftDocumentTypeMaster,
  IAircraftDocumentTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  dbdAircraftDocumentTypeCode: string;
  dbdAircraftDocumentTypeName: string;
}

interface IErrorMessage {
  dbdAircraftDocumentTypeCode?: string;
  dbdAircraftDocumentTypeName?: string;
}

export const AircraftDocumentTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdAircraftDocumentTypeCode: "",
    dbdAircraftDocumentTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [searchText, setSearchText] = useState<string>("");

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IAircraftDocumentTypeMaster>({
    createBy: 0,
    createDate: "",
    dbdAircraftDocumentTypeCode: "",
    dbdAircraftDocumentTypeName: "",
    isActive: false,
    isDelete: false,
    aircraftDocumentTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [aircraftDocumentTypeMasterData, setAircraftDocumentTypeMasterData] =
    useState<IAircraftDocumentTypeMaster[]>([]);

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
    MasterService.postGetSomeAircraftDocumentTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setAircraftDocumentTypeMasterData(res.data);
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
    if (!formData.dbdAircraftDocumentTypeCode || !formData.dbdAircraftDocumentTypeName) {
      return
    }
    const payload: IAircraftDocumentTypeMasterPayload = {
      aircraftDocumentTypeId: 0,
      dbdAircraftDocumentTypeCode: "",
      dbdAircraftDocumentTypeName: "",
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdAircraftDocumentTypeCode =
        formData.dbdAircraftDocumentTypeCode;
      payload.dbdAircraftDocumentTypeName =
        formData.dbdAircraftDocumentTypeName;

      MasterService.postAircraftDocumentTypeMaster(payload)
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
      payload.aircraftDocumentTypeId = editTarget.aircraftDocumentTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdAircraftDocumentTypeCode =
        formData.dbdAircraftDocumentTypeCode;
      payload.dbdAircraftDocumentTypeName =
        formData.dbdAircraftDocumentTypeName;

      MasterService.putAircraftDocumentTypeMaster(payload)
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
      dbdAircraftDocumentTypeCode: "",
      dbdAircraftDocumentTypeName: "",

    })
    setMode("add");
    //getDropdown
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: IAircraftDocumentTypeMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      dbdAircraftDocumentTypeCode: data.dbdAircraftDocumentTypeCode,
      dbdAircraftDocumentTypeName: data.dbdAircraftDocumentTypeName,

    })
    setMode("edit");

    popupRef.current?.openPopup();
  }

  const handleDelete = (id: any) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteAircraftDocumentTypeMasterById(id)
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
        dbdAircraftDocumentTypeName: searchText || undefined,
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
          <BaseForm label="เอกสารประเภทเครื่องบิน">
            <InputText
              placeholder="เอกสารประเภทเครื่องบิน"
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
          mode === "add" ? "เพิ่มประเภทเอกสารอ้างอิงเครื่องบิน" : "แก้ไขประเภทเอกสารอ้างอิงเครื่องบิน"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทเอกสารอ้างอิงเครื่องบิน" required>
                <InputText
                  placeholder="รหัสประเภทเอกสารอ้างอิงเครื่องบิน"
                  value={formData.dbdAircraftDocumentTypeCode}
                  maxLength={1}
                  onChange={(val: string) => {
                    handleChange("dbdAircraftDocumentTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdAircraftDocumentTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทเอกสารอ้างอิงเครื่องบิน" required>
                <InputText
                  placeholder="ประเภทเอกสารอ้างอิงเครื่องบิน"
                  value={formData.dbdAircraftDocumentTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdAircraftDocumentTypeName", val);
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
                  handleChange("dbdAircraftDocumentTypeCode", "");
                  handleChange("dbdAircraftDocumentTypeName", "");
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
        header="รายการประเภทเอกสารอ้างอิงเครื่องบิน"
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
        deleteFunction={(data: IAircraftDocumentTypeMaster, index) => {
          handleDelete(data.aircraftDocumentTypeId);
        }}
        data={aircraftDocumentTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทเอกสารอ้างอิงเครื่องบิน",
            key: "dbdAircraftDocumentTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทเอกสารอ้างอิงเครื่องบิน",
            key: "dbdAircraftDocumentTypeName",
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
