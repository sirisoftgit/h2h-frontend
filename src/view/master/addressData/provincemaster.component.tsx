import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IProvinceMaster,
  IProvinceMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";

interface IFormData {
  dbdProvinceCode: string;
  dbdProvinceName: string;
}

export const ProvinceMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdProvinceCode: "",
    dbdProvinceName: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IProvinceMaster>({
    provinceId: 0,
    dbdProvinceCode: "",
    dbdProvinceName: "",
    districtMaster: [],
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [provinceMasterData, setProvinceMasterData] = useState<
    IProvinceMaster[]
  >([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getProvinceMaster()
      .then((res) => {
        console.log(res);
        setProvinceMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IProvinceMasterPayload = {
      provinceId: 0,
      dbdProvinceCode: "",
      dbdProvinceName: "",
      isActive: false,
      districtMaster: [],
    };

    if (mode === "add") {
      payload.dbdProvinceCode = formData.dbdProvinceCode;
      payload.dbdProvinceName = formData.dbdProvinceName;

      MasterService.postProvinceMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.provinceId = editTarget.provinceId;
      payload.isActive = editTarget.isActive;
      payload.dbdProvinceCode = formData.dbdProvinceCode;
      payload.dbdProvinceName = formData.dbdProvinceName;

      MasterService.putProvinceMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteProvinceMasterById(id)
      .then(() => {handleGetData();})
      .catch(() => {})
      .finally(() => {});
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
        <BaseForm label="จังหวัด">
          <div className="w-[305px]">
            <InputText
              placeholder="ระบุชื่อจังหวัด"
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
        header="เพิ่มข้อมูลจังหวัด"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-[761px]">
          <div className="flex  gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสจังหวัด">
                <InputText
                  placeholder="ระบุรหัสจังหวัด"
                  value={formData.dbdProvinceCode}
                  maxLength={2}
                  onChange={(val: string) => {
                    handleChange("dbdProvinceCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อจังหวัด">
                <InputText
                  placeholder="ระบุชื่อจังหวัด"
                  value={formData.dbdProvinceName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdProvinceName", val);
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
                  handleChange("dbdProvinceCode", "");
                  handleChange("dbdProvinceName", "");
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
        header="รายการจังหวัด"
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
        editFunction={(data: IProvinceMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            dbdProvinceCode: data.dbdProvinceCode,
            dbdProvinceName: data.dbdProvinceName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IProvinceMaster, index) => {
          handleDelete(data.provinceId);
        }}
        data={provinceMasterData}
        columns={[
          {
            header: "รหัสจังหวัด",
            key: "dbdProvinceCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อจังหวัด",
            key: "dbdProvinceName",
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
