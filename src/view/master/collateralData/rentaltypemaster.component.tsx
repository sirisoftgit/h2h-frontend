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

interface IFormData {
  dbdRentalTypeCode: string;
  dbdRentalTypeName: string;
}

export const RentalTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdRentalTypeCode: "",
    dbdRentalTypeName: "",
  });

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

  const [rentalTypeMasterData, setRentalTypeMasterrData] = useState<
    IRentalTypeMaster[]
  >([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getRentalTypeMaster()
      .then((res) => {
        console.log(res);
        setRentalTypeMasterrData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IRentalTypeMasterPayload = {
      dbdRentalTypeCode: "",
      dbdRentalTypeName: "",
      isActive: false,
      isDelete: false,
      rentalTypeId: 0
    };

    if (mode === "add") {
      payload.dbdRentalTypeCode = formData.dbdRentalTypeCode;
      payload.dbdRentalTypeName = formData.dbdRentalTypeName;

      MasterService.postRentalTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.rentalTypeId = editTarget.rentalTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdRentalTypeCode = formData.dbdRentalTypeCode;
      payload.dbdRentalTypeName = formData.dbdRentalTypeName;

      MasterService.putRentalTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteRentalTypeMasterById(id)
      .then(() => {handleGetData();})
      .catch(() => {})
      .finally(() => {});
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
        <BaseForm label="ประเภทสิทธิการเช่า">
          <div className="w-[305px]">
            <InputText
              placeholder="ระบุชื่อประเภทสิทธิการเช่า"
              value={""}
              maxLength={11}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>

        <BaseForm>
          <div className="w-[120px] h-[40px]">
            <Button text="ค้นหา" />
          </div>
        </BaseForm>
      </div>

      <PopupDialog
        header="เพิ่มข้อมูลประเภทสิทธิการเช่า"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-[761px]">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทสิทธิการเช่า">
                <InputText
                  placeholder="ระบุรหัสประเภทสิทธิการเช่า"
                  value={formData.dbdRentalTypeCode}
                  maxLength={2}
                  onChange={(val: string) => {
                    handleChange("dbdRentalTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อประเภทสิทธิการเช่า">
                <InputText
                  placeholder="ระบุชื่อประเภทสิทธิการเช่า"
                  value={formData.dbdRentalTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdRentalTypeName", val);
                  }}
                />
              </BaseForm>
            </div>
          </div>
          <div className="flex mt-6 space-x-4 mx-8 mb-4">
            <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
              <Button
                text="ยกเลิก"
                outline={true}
                bgColor="black"
                textColor="gray"
                onClick={() => {
                  popupRef.current?.closePopup();
                  handleChange("dbdRentalTypeCode", "");
                  handleChange("dbdRentalTypeName", "");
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
        header="รายการประเภทสิทธิการเช่า"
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
        editFunction={(data: IRentalTypeMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            dbdRentalTypeCode: data.dbdRentalTypeCode,
            dbdRentalTypeName: data.dbdRentalTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IRentalTypeMaster, index) => {
          handleDelete(data.rentalTypeId);
        }}
        data={rentalTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทสิทธิการเช่า",
            key: "dbdRentalTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อประเภทสิทธิการเช่า",
            key: "dbdRentalTypeName",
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
      />
    </>
  );
};
