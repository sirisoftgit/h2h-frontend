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

export const RentalAssetTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdRentalAssetTypeCode: "",
    dbdRentalAssetTypeName: "",
  });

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
          success({ title: "บันทึกสำเร็จ" })
          hideLoading();
          popupRef.current?.closePopup();
          handleGetData(pagging);
        })
        .catch(err => {
          error({ title: err.error })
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
          success({ title: "แก้ไขข้อมูลสำเร็จ" })
          popupRef.current?.closePopup();
          hideLoading();
          handleGetData(pagging);
        })
        .catch(err => {
          error({ title: err.error })
          hideLoading()
        })
        .finally(() => { });
    }
  };

  const handleAdd = () => {
    setSubmited(false)
    setFormData({
      dbdRentalAssetTypeCode: "",
      dbdRentalAssetTypeName: "",

    })
    setMode("add");
    //getDropdown
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: IRentalAssetTypeMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      dbdRentalAssetTypeCode: data.dbdRentalAssetTypeCode,
      dbdRentalAssetTypeName: data.dbdRentalAssetTypeCode,

    })
    setMode("edit");

    popupRef.current?.openPopup();
  }

  const handleDelete = (id: any) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ต้องการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteRentalAssetTypeMasterById(id)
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
      {false && <><div className="flex   ">
        <div className="w-full">
          <BaseForm label="เอกสารประเภทสิทธิการเช่า">
            <InputText
              placeholder="ระบุชื่อเอกสารประเภทสิทธิการเช่า"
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
        </BaseForm></>}

      <PopupDialog
        header={
          mode === "add" ? "เพิ่มข้อมูลเอกสารประเภทสิทธิการเช่า" : "แก้ไขข้อมูลเอกสารประเภทสิทธิการเช่า"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสเอกสารประเภทสิทธิการเช่า" required>
                <InputText
                  placeholder="ระบุรหัสเอกสารประเภทสิทธิการเช่า"
                  value={formData.dbdRentalAssetTypeCode}
                  maxLength={1}
                  onChange={(val: string) => {
                    handleChange("dbdRentalAssetTypeCode", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อเอกสารประเภทสิทธิการเช่า" required>
                <InputText
                  placeholder="ระบุชื่อเอกสารประเภทสิทธิการเช่า"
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
                className="p-[12px] text-[16px]"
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
        addFunction={() => {
          setSubmited(false);
          setMode("add");
          setFormData({
            dbdRentalAssetTypeCode: "",
            dbdRentalAssetTypeName: "",
          });
          popupRef.current?.openPopup();
        }}
        editMode="function"
        editFunction={(data: IRentalAssetTypeMaster, index) => {
          setSubmited(false);
          setMode("edit");
          setEditTarget(data);
          setFormData({
            dbdRentalAssetTypeCode: data.dbdRentalAssetTypeCode,
            dbdRentalAssetTypeName: data.dbdRentalAssetTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IRentalAssetTypeMaster, index) => {
          handleDelete(data.rentalAssetTypeId);
        }}
        data={rentalAssetTypeMasterData}
        columns={[
          {
            header: "รหัสเอกสารประเภทสิทธิการเช่า",
            key: "dbdRentalAssetTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อเอกสารประเภทสิทธิการเช่า",
            key: "dbdRentalAssetTypeName",
            class: "whitespace-nowrap",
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
          console.log(newPage);
          const p = pagging;
          p.page = newPage;
          setPagging({ ...pagging, page: newPage });
          handleSearch(p);
        }}
        onSizeChange={(newSize) => {
          console.log(newSize);
          const p = pagging;
          p.page = 1;
          p.size = newSize;
          setPagging({ ...pagging, page: 1, size: newSize });
          handleGetData(p);
        }}
        totalItem={totalItem}
        totalPage={totalPage}
        page={pagging.page}
        itemsPerPage={pagging.size}
      />
    </>
  );
};
