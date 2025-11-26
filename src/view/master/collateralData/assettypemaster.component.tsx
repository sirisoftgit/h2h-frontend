import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IAssetTypeMaster,
  IAssetTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";

interface IFormData {
  cbsAssetCode: string;
  cbsAssetName: string;
  displayText: string;
}

export const AssetTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsAssetCode: "",
    cbsAssetName: "",
    displayText: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IAssetTypeMaster>({
    assetTypeId: 0,
    cbsAssetCode: "",
    cbsAssetName: "",
    displayText: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [assetTypeMasterrData, setAssetTypeMasterData] = useState<
    IAssetTypeMaster[]
  >([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getAssetTypeMaster()
      .then((res) => {
        console.log(res);
        setAssetTypeMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IAssetTypeMasterPayload = {
      assetTypeId: 0,
      cbsAssetCode: "",
      cbsAssetName: "",
      displayText: "",
      isActive: false,
    };

    if (mode === "add") {
      payload.cbsAssetCode = formData.cbsAssetCode;
      payload.cbsAssetName = formData.cbsAssetName;

      MasterService.postAssetTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.assetTypeId = editTarget.assetTypeId;
      payload.isActive = editTarget.isActive;
      payload.cbsAssetCode = formData.cbsAssetCode;
      payload.cbsAssetName = formData.cbsAssetName;

      MasterService.putAssetTypeMaster(payload)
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
      .then(() => {handleGetData();})
      .catch(() => {})
      .finally(() => {});
  };

  const handleActiveToggle = (data: IAssetTypeMaster, checked: boolean) => {
    const payload: IAssetTypeMasterPayload = {
      assetTypeId: 0,
      cbsAssetCode: "",
      cbsAssetName: "",
      displayText: "",
      isActive: false,
    };
    payload.assetTypeId = data.assetTypeId;
    payload.isActive = checked;
    payload.cbsAssetCode = formData.cbsAssetCode;
    payload.cbsAssetName = formData.cbsAssetName;
    payload.displayText = formData.displayText;

    MasterService.putAssetTypeMaster(payload)
      .then(() => {
        handleGetData();
      })
      .catch(() => {
        handleGetData();
      })
      .finally(() => {});
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
        <BaseForm label="ประเภทหลักประกัน">
          <div className="w-[305px]">
            <InputText
              placeholder="ระบุชื่อประเภทหลักประกัน"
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
        header="เพิ่มข้อมูลประเภทหลักประกัน"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-[761px]">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทหลักประกัน">
                <InputText
                  placeholder="ระบุรหัสประเภทหลักประกัน"
                  value={formData.cbsAssetCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsAssetCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อประเภทหลักประกัน">
                <InputText
                  placeholder="ระบุชื่อประเภทหลักประกัน"
                  value={formData.cbsAssetName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsAssetName", val);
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
                  handleChange("cbsAssetCode", "");
                  handleChange("cbsAssetName", "");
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
        header="รายการประเภทหลักประกัน"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        // showEdit
        // showDelete
        showToggle
        addMode="function"
        addFunction={() => {
          setMode("add");
          popupRef.current?.openPopup();
        }}
        editMode="function"
        editFunction={(data: IAssetTypeMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            cbsAssetCode: data.cbsAssetCode,
            cbsAssetName: data.cbsAssetName,
            displayText: data.displayText,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IAssetTypeMaster, index) => {
          handleDelete(data.assetTypeId);
        }}
        toggleKey="isActive"
        toggleFunction={(data, index, checked) => {
          console.log("ID:", data.assetTypeId);
          console.log("New Active:", checked);
          handleActiveToggle(data, checked);
        }}
        data={assetTypeMasterrData}
        columns={[
          {
            header: "ชื่อประเภทหลักประกัน",
            key: "cbsAssetName",
            class: "whitespace-nowrap",
          },
        ]}
      />
    </>
  );
};
