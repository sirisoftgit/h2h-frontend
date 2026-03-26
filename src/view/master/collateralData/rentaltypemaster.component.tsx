import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IRentalTypeMaster,
  IRentalTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";
interface IFormData {
  dbdRentalTypeCode: string;
  dbdRentalTypeName: string;
}

interface IErrorMessage {
  dbdRentalTypeCode?: string;
  dbdRentalTypeName?: string;
}

export const RentalTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdRentalTypeCode: "",
    dbdRentalTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [searchText, setSearchText] = useState<string>("");
  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IRentalTypeMaster>({
    rentalTypeId: 0,
    dbdRentalTypeCode: "",
    dbdRentalTypeName: "",

    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [rentalTypeMasterData, setRentalTypeMasterData] = useState<
    IRentalTypeMaster[]
  >([]);

  const { showLoading, hideLoading } = useLoading();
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
    showLoading()
    MasterService.postGetSomeRentalTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setRentalTypeMasterData(res.data);
        hideLoading()
      })
      .catch((err) => {
        hideLoading()
      })
      .finally(() => { });
  };

  const handleAdd = () => {
    setSubmited(false);
    setErrorMessage({})
    setMode("add");
    setFormData({
      dbdRentalTypeCode: "",
      dbdRentalTypeName: "",
    });
    popupRef.current?.openPopup();
  }

  const handleEdit = (item: IRentalTypeMaster) => {
    setSubmited(false);
    setErrorMessage({})
    setMode("edit");
    setEditTarget(item);
    setFormData({
      dbdRentalTypeCode: item.dbdRentalTypeCode,
      dbdRentalTypeName: item.dbdRentalTypeName,
    });
    popupRef.current?.openPopup();
  }

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSave = () => {
    setSubmited(true);

    if (!formData.dbdRentalTypeCode || !formData.dbdRentalTypeName) {
      return;
    }

    const payload: IRentalTypeMasterPayload = {
      dbdRentalTypeCode: "",
      dbdRentalTypeName: "",
      isActive: false,
      isDelete: false,
      rentalTypeId: 0,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdRentalTypeCode = formData.dbdRentalTypeCode;
      payload.dbdRentalTypeName = formData.dbdRentalTypeName;

      MasterService.postRentalTypeMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" });
          popupRef.current?.closePopup();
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
      payload.rentalTypeId = editTarget.rentalTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdRentalTypeCode = formData.dbdRentalTypeCode;
      payload.dbdRentalTypeName = formData.dbdRentalTypeName;

      MasterService.putRentalTypeMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" });
          popupRef.current?.closePopup();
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

  const handleDelete = (data: IRentalTypeMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteRentalTypeMasterById(data.rentalTypeId)
          .then(() => {
            success({ title: "ลบข้อมูลสำเร็จ" });
            handleGetData(pagging);
            hideLoading();
          })
          .catch((err) => {
            error({ title: err.error });
            hideLoading();
          })
          .finally(() => { }
          );
      },
      onClose: () => { },
    })
  };

  const handleSearch = (p: IPaggingSearch) => {
    const payload: IPaggingSearch = {
      ...p,
      // page: 1,
      filter: {
        dbdRentalTypeName: searchText || undefined,
      },
    };
    setPagging(payload);
    handleGetData(payload);
  };


  return (
    <>
      {/* {false && <><div className="flex   ">
        <div className="w-full">
          <BaseForm label="ประเภทสิทธิการเช่า">
            <InputText
              placeholder="ประเภทสิทธิการเช่า"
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
                  const p = { ...pagging, page: 1 };
                  setPagging(p);
                  handleGetData(p);
                }}
                iconSize={13}
              />
            </div>

            <div className="w-[120px] h-[40px]">
              <Button
                text="ค้นหา"
                onClick={() => {
                  handleSearch(pagging);
                }}
              />
            </div>
          </div>
        </BaseForm></>} */}

      <PopupDialog
        header={
          mode === "add" ? "เพิ่มประเภทสิทธิการเช่า" : "แก้ไขประเภทสิทธิการเช่า"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทสิทธิการเช่า" required>
                <InputText
                  placeholder="รหัสประเภทสิทธิการเช่า"
                  value={formData.dbdRentalTypeCode}
                  maxLength={1}
                  onChange={(val: string) => {
                    handleChange("dbdRentalTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdRentalTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทสิทธิการเช่า" required>
                <InputText
                  placeholder="ประเภทสิทธิการเช่า"
                  value={formData.dbdRentalTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdRentalTypeName", val);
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
                className="p-[12px] w-[100px] h-[40px] text-[16px]"
                onClick={() => {
                  popupRef.current?.closePopup();
                  handleChange("dbdRentalTypeCode", "");
                  handleChange("dbdRentalTypeName", "");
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
        header="รายการประเภทสิทธิการเช่า"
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
        data={rentalTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทสิทธิการเช่า",
            key: "dbdRentalTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทสิทธิการเช่า",
            key: "dbdRentalTypeName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "12rem",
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
