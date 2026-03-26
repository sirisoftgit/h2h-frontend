import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IRentalAssetTypeMaster,
  IRentalAssetTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  dbdRentalAssetTypeCode: string;
  dbdRentalAssetTypeName: string;
}

interface IErrorMessage {
  dbdRentalAssetTypeCode?: string;
  dbdRentalAssetTypeName?: string;
}

export const RentalAssetTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdRentalAssetTypeCode: "",
    dbdRentalAssetTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [searchText, setSearchText] = useState<string>("");

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IRentalAssetTypeMaster>({
    createBy: 0,
    createDate: "",
    dbdRentalAssetTypeCode: "",
    dbdRentalAssetTypeName: "",
    isActive: false,
    isDelete: false,
    rentalAssetTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [rentalAssetTypeMasterData, setRentalAssetTypeMasterData] = useState<
    IRentalAssetTypeMaster[]
  >([]);


  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const { showLoading, hideLoading } = useLoading();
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
    MasterService.postGetSomeRentalAssetTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setRentalAssetTypeMasterData(res.data);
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
    if (!formData.dbdRentalAssetTypeCode || !formData.dbdRentalAssetTypeName) {
      return
    }

    const payload: IRentalAssetTypeMasterPayload = {
      dbdRentalAssetTypeCode: "",
      dbdRentalAssetTypeName: "",
      isActive: false,
      rentalAssetTypeId: 0,
    };
    showLoading();

    if (mode === "add") {
      payload.dbdRentalAssetTypeCode = formData.dbdRentalAssetTypeCode;
      payload.dbdRentalAssetTypeName = formData.dbdRentalAssetTypeName;

      MasterService.postRentalAssetTypeMaster(payload)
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
      payload.rentalAssetTypeId = editTarget.rentalAssetTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdRentalAssetTypeCode = formData.dbdRentalAssetTypeCode;
      payload.dbdRentalAssetTypeName = formData.dbdRentalAssetTypeName;

      MasterService.putRentalAssetTypeMaster(payload)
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
    setErrorMessage({})
    setMode("add");
    setFormData({
      dbdRentalAssetTypeCode: "",
      dbdRentalAssetTypeName: "",

    })

    //getDropdown
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: IRentalAssetTypeMaster) => {
    setSubmited(false)
    setErrorMessage({})
    setMode("edit");
    setEditTarget(data)
    setFormData({
      dbdRentalAssetTypeCode: data.dbdRentalAssetTypeCode,
      dbdRentalAssetTypeName: data.dbdRentalAssetTypeName,

    })


    popupRef.current?.openPopup();
  }

  const handleDelete = (data: IRentalAssetTypeMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteRentalAssetTypeMasterById(data.rentalAssetTypeId)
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
        dbdRentalAssetTypeName: searchText || undefined,
      },
    };
    setPagging(payload);
    handleGetData(payload);
  };

  return (
    <>
      {/* {false && <><div className="flex   ">
        <div className="w-full">
          <BaseForm label="เอกสารประเภทสิทธิการเช่า">
            <InputText
              placeholder="เอกสารประเภทสิทธิการเช่า"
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
        </BaseForm></>} */}

      <PopupDialog
        header={
          mode === "add" ? "เพิ่มประเภททรัพย์การเช่า" : "แก้ไขประเภททรัพย์การเช่า"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภททรัพย์ที่เช่า" required>
                <InputText
                  placeholder="รหัสประเภททรัพย์ที่เช่า"
                  value={formData.dbdRentalAssetTypeCode}
                  maxLength={1}
                  onChange={(val: string) => {
                    handleChange("dbdRentalAssetTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdRentalAssetTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภททรัพย์ที่เช่า" required>
                <InputText
                  placeholder="ประเภททรัพย์ที่เช่า"
                  value={formData.dbdRentalAssetTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdRentalAssetTypeName", val);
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
                  handleChange("dbdRentalAssetTypeCode", "");
                  handleChange("dbdRentalAssetTypeName", "");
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
        header="รายการประเภททรัพย์การเช่า"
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
        data={rentalAssetTypeMasterData}
        columns={[
          {
            header: "รหัสประเภททรัพย์ที่เช่า",
            key: "dbdRentalAssetTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภททรัพย์ที่เช่า",
            key: "dbdRentalAssetTypeName",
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
