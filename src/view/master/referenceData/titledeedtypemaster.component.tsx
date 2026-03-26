import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  ITitleDeedTypeMaster,
  ITitleDeedTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  dbdTitleDeedTypeCode: string;
  dbdTitleDeedTypeName: string;
}

interface IErrorMessage {
  dbdTitleDeedTypeCode?: string;
  dbdTitleDeedTypeName?: string;
}

export const TitleDeedTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdTitleDeedTypeCode: "",
    dbdTitleDeedTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [searchText, setSearchText] = useState<string>("");

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<ITitleDeedTypeMaster>({
    createBy: 0,
    createDate: "",
    dbdTitleDeedTypeCode: "",
    dbdTitleDeedTypeName: "",
    isActive: false,
    isDelete: false,
    titleDeedTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [titleDeedTypeMasterData, setTitleDeedTypeMasterData] = useState<
    ITitleDeedTypeMaster[]
  >([]);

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
    MasterService.postGetSomeTitleDeedTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setTitleDeedTypeMasterData(res.data);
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
    if (!formData.dbdTitleDeedTypeCode || !formData.dbdTitleDeedTypeName) {
      return
    }
    const payload: ITitleDeedTypeMasterPayload = {
      dbdTitleDeedTypeCode: "",
      dbdTitleDeedTypeName: "",
      titleDeedTypeId: 0,
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdTitleDeedTypeCode = formData.dbdTitleDeedTypeCode;
      payload.dbdTitleDeedTypeName = formData.dbdTitleDeedTypeName;

      MasterService.postTitleDeedTypeMaster(payload)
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
      payload.titleDeedTypeId = editTarget.titleDeedTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdTitleDeedTypeCode = formData.dbdTitleDeedTypeCode;
      payload.dbdTitleDeedTypeName = formData.dbdTitleDeedTypeName;

      MasterService.putTitleDeedTypeMaster(payload)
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
      dbdTitleDeedTypeName: "",
      dbdTitleDeedTypeCode: "",

    })
    setErrorMessage({})
    setMode("add");
    //getDropdown
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: ITitleDeedTypeMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      dbdTitleDeedTypeCode: data.dbdTitleDeedTypeCode,
      dbdTitleDeedTypeName: data.dbdTitleDeedTypeName,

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
        MasterService.deleteTitleDeedTypeMasterById(id)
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
        dbdTitleDeedTypeName: searchText || undefined,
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
          <BaseForm label="ประเภทเอกสารสิทธิที่ดิน">
            <InputText
              placeholder="ประเภทเอกสารสิทธิที่ดิน"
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
          mode === "add" ? "เพิ่มประเภทเอกสารสิทธิที่ดิน" : "แก้ไขประเภทเอกสารสิทธิที่ดิน"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทเอกสารสิทธิ" required>
                <InputText
                  placeholder="รหัสประเภทเอกสารสิทธิ"
                  value={formData.dbdTitleDeedTypeCode}
                  maxLength={4}
                  onChange={(val: string) => {
                    handleChange("dbdTitleDeedTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdTitleDeedTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทเอกสารสิทธิ" required>
                <InputText
                  placeholder="ประเภทเอกสารสิทธิ"
                  value={formData.dbdTitleDeedTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdTitleDeedTypeName", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdTitleDeedTypeName}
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
                  handleChange("dbdTitleDeedTypeCode", "");
                  handleChange("dbdTitleDeedTypeName", "");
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
        header="รายการประเภทเอกสารสิทธิที่ดิน"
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
        deleteFunction={(data: ITitleDeedTypeMaster, index) => {
          handleDelete(data.titleDeedTypeId);
        }}
        data={titleDeedTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทเอกสารสิทธิ",
            key: "dbdTitleDeedTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทเอกสารสิทธิ",
            key: "dbdTitleDeedTypeName",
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
