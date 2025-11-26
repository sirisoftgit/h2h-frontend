import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  ICarTypeMaster,
  ICarTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";

interface IFormData {
  cbsCarTypeCode: string;
  cbsCarTypeName: string;
  dbdCarTypeCode: string;
  dbdCarTypeName: string;
}

export const CarTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsCarTypeCode: "",
    cbsCarTypeName: "",
    dbdCarTypeCode: "",
    dbdCarTypeName: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<ICarTypeMaster>({
    carTypeId: 0,
    cbsCarTypeCode: "",
    cbsCarTypeName: "",
    createBy: 0,
    createDate: "",
    dbdCarTypeCode: "",
    dbdCarTypeName: "",
    isActive: false,
    isDelete: false,
    updateBy: 0,
    updateDate: "",
  });

  const [carTypeMasterData, setCarTypeMasterData] = useState<ICarTypeMaster[]>(
    []
  );

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getCarTypeMaster()
      .then((res) => {
        console.log(res);
        setCarTypeMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: ICarTypeMasterPayload = {
      carTypeId: 0,
      cbsCarTypeCode: "",
      cbsCarTypeName: "",
      dbdCarTypeCode: "",
      dbdCarTypeName: "",
      isActive: false,
    };

    if (mode === "add") {
      payload.cbsCarTypeCode = formData.cbsCarTypeCode;
      payload.cbsCarTypeName = formData.cbsCarTypeName;
      payload.dbdCarTypeCode = formData.dbdCarTypeCode;
      payload.dbdCarTypeName = formData.dbdCarTypeName;

      MasterService.postCarTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.carTypeId = editTarget.carTypeId;
      payload.isActive = editTarget.isActive;
      payload.cbsCarTypeCode = formData.cbsCarTypeCode;
      payload.cbsCarTypeName = formData.cbsCarTypeName;
      payload.dbdCarTypeCode = formData.dbdCarTypeCode;
      payload.dbdCarTypeName = formData.dbdCarTypeName;

      MasterService.putCarTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteCarTypeMasterById(id)
      .then(() => {handleGetData();})
      .catch(() => {})
      .finally(() => {});
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
        <BaseForm label="ประเภทเอกสารอ้างอิงเครื่องจักร">
          <div className="w-[305px]">
            <InputText
              placeholder="ระบุชื่อประเภทเอกสารอ้างอิงเครื่องจักร"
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
        header="เพิ่มข้อมูลประเภทเอกสารอ้างอิงเครื่องจักร"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-[761px]">
          <div className="flex flex-wrap gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทเอกสารอ้างอิงเครื่องจักร">
                <InputText
                  placeholder="ระบุรหัสประเภทเอกสารอ้างอิงเครื่องจักร"
                  value={formData.cbsCarTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsCarTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อประเภทเอกสารอ้างอิงเครื่องจักร">
                <InputText
                  placeholder="ระบุชื่อประเภทเอกสารอ้างอิงเครื่องจักร"
                  value={formData.cbsCarTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsCarTypeName", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อประเภทเอกสารอ้างอิงเครื่องจักร">
                <InputText
                  placeholder="ระบุชื่อประเภทเอกสารอ้างอิงเครื่องจักร"
                  value={formData.dbdCarTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdCarTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อประเภทเอกสารอ้างอิงเครื่องจักร">
                <InputText
                  placeholder="ระบุชื่อประเภทเอกสารอ้างอิงเครื่องจักร"
                  value={formData.dbdCarTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdCarTypeName", val);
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
                  handleChange("cbsCarTypeCode", "");
                  handleChange("cbsCarTypeName", "");
                  handleChange("dbdCarTypeCode", "");
                  handleChange("dbdCarTypeName", "");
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
        header="รายการประเภทเอกสารอ้างอิงเครื่องจักร"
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
        editFunction={(data: ICarTypeMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            cbsCarTypeCode: data.cbsCarTypeCode,
            cbsCarTypeName: data.cbsCarTypeName,
            dbdCarTypeCode: data.dbdCarTypeCode,
            dbdCarTypeName: data.dbdCarTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: ICarTypeMaster, index) => {
          handleDelete(data.carTypeId);
        }}
        data={carTypeMasterData}
        columns={[
          {
            header: "รหัสcbs:ประเภทรถ",
            key: "cbsCarTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อcbs:ประเภทรถ",
            key: "cbsCarTypeName",
            class: "whitespace-nowrap",
          },
          {
            header: "รหัสdbd:ประเภทรถ",
            key: "dbdCarTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อdbd:ประเภทรถ",
            key: "dbdCarTypeName",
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
