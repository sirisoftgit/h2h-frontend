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
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";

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

  const [inventoryGoodsTypeMasterData, setInventoryGoodsTypeMasterData] =
    useState<IInventoryGoodsTypeMaster[]>([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getInventoryGoodsTypeMaster()
      .then((res) => {
        console.log(res);
        setInventoryGoodsTypeMasterData(res);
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
      isActive: false,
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
          <BaseForm label="ประเภทสินค้าคงคลัง">
            <InputText
              placeholder="ระบุชื่อประเภทสินค้าคงคลัง"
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
        header="เพิ่มข้อมูลประเภทสินค้าคงคลัง"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทสินค้าคงคลัง">
                <InputText
                  placeholder="ระบุรหัสประเภทสินค้าคงคลัง"
                  value={formData.dbdInventoryGoodsTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdInventoryGoodsTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อประเภทสินค้าคงคลัง">
                <InputText
                  placeholder="ระบุชื่อประเภทสินค้าคงคลัง"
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
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="white"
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
        header="รายการประเภทสินค้าคงคลัง"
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
            header: "รหัสประเภทสินค้าคงคลัง",
            key: "dbdInventoryGoodsTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อประเภทสินค้าคงคลัง",
            key: "dbdInventoryGoodsTypeName",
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
            type: "datetime",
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
      />
    </>
  );
};
