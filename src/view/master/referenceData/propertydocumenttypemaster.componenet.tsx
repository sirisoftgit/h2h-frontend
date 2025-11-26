import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IPropertyDocumentTypeMaster,
  IPropertyDocumentTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";

interface IFormData {
  dbdPropertyDocumentTypeCode: string;
  dbdPropertyDocumentTypeName: string;
}

export const PropertyDocumentTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdPropertyDocumentTypeCode: "",
    dbdPropertyDocumentTypeName: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IPropertyDocumentTypeMaster>({
    createBy: 0,
    createDate: "",
    dbdPropertyDocumentTypeCode: "",
    dbdPropertyDocumentTypeName: "",
    isActive: false,
    isDelete: false,
    propertyDocumentTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [propertyDocumentTypeMasterData, setPropertyDocumentTypeMasterData] = useState<
    IPropertyDocumentTypeMaster[]
  >([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getPropertyDocumentTypeMaster()
      .then((res) => {
        console.log(res);
        setPropertyDocumentTypeMasterData(res)
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IPropertyDocumentTypeMasterPayload = {
      dbdPropertyDocumentTypeCode: "",
      dbdPropertyDocumentTypeName: "",
      isActive: false,
      propertyDocumentTypeId: 0
    };

    if (mode === "add") {
      payload.dbdPropertyDocumentTypeCode = formData.dbdPropertyDocumentTypeCode;
      payload.dbdPropertyDocumentTypeName = formData.dbdPropertyDocumentTypeName;

      MasterService.postPropertyDocumentTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.propertyDocumentTypeId = editTarget.propertyDocumentTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdPropertyDocumentTypeCode = formData.dbdPropertyDocumentTypeCode;
      payload.dbdPropertyDocumentTypeName = formData.dbdPropertyDocumentTypeName;

      MasterService.putPropertyDocumentTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deletePropertyDocumentTypeMasterById(id)
      .then(() => {handleGetData();})
      .catch(() => {})
      .finally(() => {});
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
        <BaseForm label="ประเภทอสังหาริมทรัพย์ ">
          <div className="w-[305px]">
            <InputText
              placeholder="ระบุชื่อประเภทอสังหาริมทรัพย์"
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
        header="เพิ่มข้อมูลประเภทอสังหาริมทรัพย์"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-[761px]">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทอสังหาริมทรัพย์">
                <InputText
                  placeholder="ระบุรหัสประเภทอสังหาริมทรัพย์"
                  value={formData.dbdPropertyDocumentTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdPropertyDocumentTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อประเภทอสังหาริมทรัพย์">
                <InputText
                  placeholder="ระบุชื่อประเภทอสังหาริมทรัพย์"
                  value={formData.dbdPropertyDocumentTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdPropertyDocumentTypeName", val);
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
                  handleChange("dbdPropertyDocumentTypeCode", "");
                  handleChange("dbdPropertyDocumentTypeName", "");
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
        header="รายการประเภทอสังหาริมทรัพย์"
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
        editFunction={(data: IPropertyDocumentTypeMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            dbdPropertyDocumentTypeCode: data.dbdPropertyDocumentTypeCode,
            dbdPropertyDocumentTypeName: data.dbdPropertyDocumentTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IPropertyDocumentTypeMaster, index) => {
          handleDelete(data.propertyDocumentTypeId);
        }}
        data={propertyDocumentTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทอสังหาริมทรัพย์",
            key: "dbdPropertyDocumentTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อประเภทอสังหาริมทรัพย์",
            key: "dbdPropertyDocumentTypeName",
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
