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

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getRentalAssetTypeMaster()
      .then((res) => {
        console.log(res);
        setRentalAssetTypeMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IRentalAssetTypeMasterPayload = {
      dbdRentalAssetTypeCode: "",
      dbdRentalAssetTypeName: "",
      isActive: false,
      rentalAssetTypeId: 0,
    };

    if (mode === "add") {
      payload.dbdRentalAssetTypeCode = formData.dbdRentalAssetTypeCode;
      payload.dbdRentalAssetTypeName = formData.dbdRentalAssetTypeName;

      MasterService.postRentalAssetTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.rentalAssetTypeId = editTarget.rentalAssetTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdRentalAssetTypeCode = formData.dbdRentalAssetTypeCode;
      payload.dbdRentalAssetTypeName = formData.dbdRentalAssetTypeName;

      MasterService.putRentalAssetTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteRentalAssetTypeMasterById(id)
      .then(() => {
        handleGetData();
      })
      .catch(() => {})
      .finally(() => {});
  };

  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const handleSearch = (p: IPaggingSearch) => {
    const payload = {
      page: p.page,
      size: p.size,
    };
  };

  return (
    <>
      <div className="flex -translate-y-6 ">
        <div className="w-full">
          <BaseForm label="เอกสารประเภทสิทธิการเช่า">
            <InputText
              placeholder="ระบุชื่อเอกสารประเภทสิทธิการเช่า"
              value={""}
              maxLength={11}
              onChange={(val: string) => {}}
            />
          </BaseForm>
        </div>
      </div>
      <BaseForm>
        <div className="flex justify-end gap-4">
          <div className="w-[140px] h-[45px]">
            <Button
              text="ล้างการค้นหา"
              outline
              iconSrc={"/icons/cross.svg"}
              onClick={() => {}}
            />
          </div>

          <div className="w-[120px] h-[45px]">
            <Button text="ค้นหา" onClick={() => {}} />
          </div>
        </div>
      </BaseForm>

      <PopupDialog
        header="เพิ่มข้อมูลเอกสารประเภทสิทธิการเช่า"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสเอกสารประเภทสิทธิการเช่า">
                <InputText
                  placeholder="ระบุรหัสเอกสารประเภทสิทธิการเช่า"
                  value={formData.dbdRentalAssetTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdRentalAssetTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อเอกสารประเภทสิทธิการเช่า">
                <InputText
                  placeholder="ระบุชื่อเอกสารประเภทสิทธิการเช่า"
                  value={formData.dbdRentalAssetTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdRentalAssetTypeName", val);
                  }}
                />
              </BaseForm>
            </div>
          </div>
          <div className="flex mt-6 space-x-4 mx-8 mb-4">
            <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
              <Button
                text="ยกเลิก"
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="white"
                onClick={() => {
                  popupRef.current?.closePopup();
                  handleChange("dbdRentalAssetTypeCode", "");
                  handleChange("dbdRentalAssetTypeName", "");
                }}
              />
              <Button
                text="บันทึก"
                onClick={() => {
                  handleSave();
                }}
              />
            </div>
          </div>
        </div>
      </PopupDialog>

      <DataTable
        header="รายการเอกสารประเภทสิทธิการเช่า"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        showEdit
        showDelete
        addMode="function"
        addFunction={() => {
          setMode("add");
          popupRef.current?.openPopup();
        }}
        editMode="function"
        editFunction={(data: IRentalAssetTypeMaster, index) => {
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
            key: "createBy",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่สร้าง",
            key: "createDate",
            class: "whitespace-nowrap",
          },
          {
            header: "แก้ไขโดย",
            key: "updateBy",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่แก้ไข",
            key: "updateDate",
            class: "whitespace-nowrap",
          },
        ]}
        onPageChange={(newPage) => {
          console.log(newPage);
          const p = pagging;
          p.page = newPage;
          setPagging({ ...pagging, page: newPage });
          handleSearch(p);
        }}
      />
    </>
  );
};
