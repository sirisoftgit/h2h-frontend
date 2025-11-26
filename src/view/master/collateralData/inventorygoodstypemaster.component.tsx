import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IInventoryGoodsTypeMaster,
  IInventoryGoodsTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";

interface IFormData {
  dbdInventoryGoodsTypeCode: string;
  dbdInventoryGoodsTypeName: string;
}

export const InventoryGoodsTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
  dbdInventoryGoodsTypeCode: "",
  dbdInventoryGoodsTypeName: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IInventoryGoodsTypeMaster>({
  createBy: 0,
  createDate: "",
  dbdInventoryGoodsTypeCode: "",
  dbdInventoryGoodsTypeName: "",
  inventoryGoodsTypeId: 0,
  isActive: false,
  isDelete: false,
  updateBy: 0,
  updateDate: "",
  });

  const [inventoryGoodsTypeMasterData, setInventoryGoodsTypeMasterData] = useState<
    IInventoryGoodsTypeMaster[]
  >([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getInventoryGoodsTypeMaster()
      .then((res) => {
        console.log(res);
        setInventoryGoodsTypeMasterData(res)
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IInventoryGoodsTypeMasterPayload = {
      dbdInventoryGoodsTypeCode: "",
      dbdInventoryGoodsTypeName: "",
      inventoryGoodsTypeId: 0,
      isActive: false
    };

    if (mode === "add") {
      payload.dbdInventoryGoodsTypeCode = formData.dbdInventoryGoodsTypeCode;
      payload.dbdInventoryGoodsTypeName = formData.dbdInventoryGoodsTypeName;

      MasterService.postInventoryGoodsTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.inventoryGoodsTypeId = editTarget.inventoryGoodsTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdInventoryGoodsTypeCode = formData.dbdInventoryGoodsTypeCode;
      payload.dbdInventoryGoodsTypeName = formData.dbdInventoryGoodsTypeName;

      MasterService.putInventoryGoodsTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteInventoryGoodsTypeMaster(id)
      .then(() => {})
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
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทเอกสารอ้างอิงเครื่องจักร">
                <InputText
                  placeholder="ระบุรหัสประเภทเอกสารอ้างอิงเครื่องจักร"
                  value={formData.dbdInventoryGoodsTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdInventoryGoodsTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อประเภทเอกสารอ้างอิงเครื่องจักร">
                <InputText
                  placeholder="ระบุชื่อประเภทเอกสารอ้างอิงเครื่องจักร"
                  value={formData.dbdInventoryGoodsTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdInventoryGoodsTypeName", val);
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
                  handleChange("dbdInventoryGoodsTypeCode", "");
                  handleChange("dbdInventoryGoodsTypeName", "");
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
        editFunction={(data: IInventoryGoodsTypeMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            dbdInventoryGoodsTypeCode: data.dbdInventoryGoodsTypeCode,
            dbdInventoryGoodsTypeName: data.dbdInventoryGoodsTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IInventoryGoodsTypeMaster, index) => {
          handleDelete(data.inventoryGoodsTypeId);
        }}
        data={inventoryGoodsTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทเอกสารอ้างอิงเครื่องจักร",
            key: "dbdMachineDocumentTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อประเภทเอกสารอ้างอิงเครื่องจักร",
            key: "dbdMachineDocumentTypeName",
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
