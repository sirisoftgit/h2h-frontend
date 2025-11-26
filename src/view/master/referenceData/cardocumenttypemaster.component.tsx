import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  ICarDocumentTypeMaster,
  ICarDocumentTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";

interface IFormData {
  cbsCarDocumentTypeCode: string;
  cbsCarDocumentTypeName: string;
  dbdCarDocumentTypeCode: string;
  dbdCarDocumentTypeName: string;
}

export const CarDocumentTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsCarDocumentTypeCode: "",
    cbsCarDocumentTypeName: "",
    dbdCarDocumentTypeCode: "",
    dbdCarDocumentTypeName: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<ICarDocumentTypeMaster>({
    createBy: 0,
    createDate: "",
    cbsCarDocumentTypeCode: "",
    cbsCarDocumentTypeName: "",
    dbdCarDocumentTypeCode: "",
    dbdCarDocumentTypeName: "",
    isActive: false,
    isDelete: false,
    carDocumentTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [carDocumentTypeMasterData, setCarDocumentTypeMasterData] = useState<
    ICarDocumentTypeMaster[]
  >([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getCarDocumentTypeMaster()
      .then((res) => {
        console.log(res);
        setCarDocumentTypeMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: ICarDocumentTypeMasterPayload = {
      carDocumentTypeId: 0,
      cbsCarDocumentTypeCode: "",
      cbsCarDocumentTypeName: "",
      dbdCarDocumentTypeCode: "",
      dbdCarDocumentTypeName: "",
      isActive: false,
    };

    if (mode === "add") {
      payload.cbsCarDocumentTypeName = formData.cbsCarDocumentTypeName;
      payload.cbsCarDocumentTypeCode = formData.cbsCarDocumentTypeCode;
      payload.dbdCarDocumentTypeName = formData.dbdCarDocumentTypeName;
      payload.dbdCarDocumentTypeCode = formData.dbdCarDocumentTypeCode;

      MasterService.postCarDocumentTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.carDocumentTypeId = editTarget.carDocumentTypeId;
      payload.isActive = editTarget.isActive;
      payload.cbsCarDocumentTypeName = formData.cbsCarDocumentTypeName;
      payload.cbsCarDocumentTypeCode = formData.cbsCarDocumentTypeCode;
      payload.dbdCarDocumentTypeName = formData.dbdCarDocumentTypeName;
      payload.dbdCarDocumentTypeCode = formData.dbdCarDocumentTypeCode;

      MasterService.putCarDocumentTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteCarDocumentTypeMasterById(id)
      .then(() => {handleGetData();})
      .catch(() => {})
      .finally(() => {});
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
        <BaseForm label="เอกสาประเภทรถยนต์">
          <div className="w-[305px]">
            <InputText
              placeholder="ระบุชื่อเอกสารประเภทรถยนต์"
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
        header="เพิ่มข้อมูลเอกสารประเภทรถยนต์"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-[761px]">
          <div className="flex flex-wrap gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสเอกสารประเภทรถยนต์(CBS)">
                <InputText
                  placeholder="ระบุรหัสเอกสารประเภทรถยนต์(CBS)"
                  value={formData.cbsCarDocumentTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsCarDocumentTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อเอกสารประเภทรถยนต์(CBS)">
                <InputText
                  placeholder="ระบุชื่อเอกสารประเภทรถยนต์(CBS)"
                  value={formData.cbsCarDocumentTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("cbsCarDocumentTypeName", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="รหัสเอกสารประเภทรถยนต์(DBD)">
                <InputText
                  placeholder="ระบุรหัสเอกสารประเภทรถยนต์(DBD)"
                  value={formData.dbdCarDocumentTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdCarDocumentTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อเอกสารประเภทรถยนต์(DBD)">
                <InputText
                  placeholder="ระบุรหัสเอกสารประเภทรถยนต์(DBD)"
                  value={formData.dbdCarDocumentTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdCarDocumentTypeName", val);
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
                  handleChange("cbsCarDocumentTypeCode", "");
                  handleChange("cbsCarDocumentTypeName", "");
                  handleChange("dbdCarDocumentTypeCode", "");
                  handleChange("dbdCarDocumentTypeName", "");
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
        header="รายการเอกสารประเภทเครื่องบิน"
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
        editFunction={(data: ICarDocumentTypeMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            cbsCarDocumentTypeCode: data.cbsCarDocumentTypeCode,
            cbsCarDocumentTypeName: data.cbsCarDocumentTypeName,
            dbdCarDocumentTypeCode: data.dbdCarDocumentTypeCode,
            dbdCarDocumentTypeName: data.dbdCarDocumentTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: ICarDocumentTypeMaster, index) => {
          handleDelete(data.carDocumentTypeId);
        }}
        data={carDocumentTypeMasterData}
        columns={[
          {
            header: "รหัสเอกสารประเภทเครื่องบิน(cbs)",
            key: "cbsCarDocumentTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อเอกสารประเภทเครื่องบิน(cbs)",
            key: "cbsCarDocumentTypeName",
            class: "whitespace-nowrap",
          },
          {
            header: "รหัสเอกสารประเภทเครื่องบิน(dbd)",
            key: "dbdCarDocumentTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อเอกสารประเภทเครื่องบิน(dbd)",
            key: "dbdCarDocumentTypeName",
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
