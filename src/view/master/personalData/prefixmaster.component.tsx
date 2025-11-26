import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IPrefixMaster,
  IPrefixMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";

interface IFormData {
  cbsPrefixNameTh: string;
  cbsPrefixNameEn: string;
  dbdPrefixCode: string;
  dbdPrefixFullNameEn: string;
  dbdPrefixFullNameTh: string;
  dbdPrefixNameEn: string;
  dbdPrefixNameTh: string;
}

export const PrefixMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsPrefixNameTh: "",
    cbsPrefixNameEn: "",
    dbdPrefixCode: "",
    dbdPrefixFullNameEn: "",
    dbdPrefixFullNameTh: "",
    dbdPrefixNameEn: "",
    dbdPrefixNameTh: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IPrefixMaster>({
    prefixId: 0,
    cbsPrefixNameTh: "",
    cbsPrefixNameEn: "",
    dbdPrefixCode: "",
    dbdPrefixFullNameEn: "",
    dbdPrefixFullNameTh: "",
    dbdPrefixNameEn: "",
    dbdPrefixNameTh: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [prefixMasterData, setPrefixMasterData] = useState<IPrefixMaster[]>([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getPrefixMaster()
      .then((res) => {
        console.log(res);
        setPrefixMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IPrefixMasterPayload = {
      cbsPrefixNameEn: "",
      cbsPrefixNameTh: "",
      dbdPrefixCode: "",
      dbdPrefixFullNameEn: "",
      dbdPrefixFullNameTh: "",
      dbdPrefixNameEn: "",
      dbdPrefixNameTh: "",
      isActive: false,
      prefixId: 0,
    };

    if (mode === "add") {
      payload.cbsPrefixNameEn = formData.cbsPrefixNameEn;
      payload.cbsPrefixNameTh = formData.cbsPrefixNameTh;
      payload.dbdPrefixCode = formData.dbdPrefixCode;
      payload.dbdPrefixFullNameEn = formData.dbdPrefixFullNameEn;
      payload.dbdPrefixFullNameTh = formData.dbdPrefixFullNameTh;
      payload.dbdPrefixNameEn = formData.dbdPrefixNameEn;
      payload.dbdPrefixNameTh = formData.dbdPrefixNameTh;

      MasterService.postPrefixMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.prefixId = editTarget.prefixId;
      payload.isActive = editTarget.isActive;
      payload.cbsPrefixNameEn = formData.cbsPrefixNameEn;
      payload.cbsPrefixNameTh = formData.cbsPrefixNameTh;
      payload.dbdPrefixCode = formData.dbdPrefixCode;
      payload.dbdPrefixFullNameEn = formData.dbdPrefixFullNameEn;
      payload.dbdPrefixFullNameTh = formData.dbdPrefixFullNameTh;
      payload.dbdPrefixNameEn = formData.dbdPrefixNameEn;
      payload.dbdPrefixNameTh = formData.dbdPrefixNameTh;

      MasterService.putPrefixMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deletePrefixMasterById(id)
      .then(() => {handleGetData();})
      .catch(() => {})
      .finally(() => {});
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
        <BaseForm label="ประเภทคำนำหน้าชื่อ">
          <div className="w-[305px]">
            <InputText
              placeholder="ระบุชื่อประเภทคำนำหน้าชื่อ"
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
        header="เพิ่มข้อมูลประเภทคำนำหน้าชื่อ"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-[761px]">
          <div className="flex flex-wrap gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทคำนำหน้าชื่อ">
                <InputText
                  placeholder="ระบุรหัสประเภทคำนำหน้าชื่อ"
                  value={formData.dbdPrefixCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdPrefixCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทคำนำหน้าชื่อภาษาอังกฤษ(CBS)">
                <InputText
                  placeholder="ระบุประเภทคำนำหน้าชื่อภาษาอังกฤษ(CBS)"
                  value={formData.cbsPrefixNameEn}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("cbsPrefixNameEn", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทคำนำหน้าชื่อภาษาไทย(CBS)">
                <InputText
                  placeholder="ระบุประเภทคำนำหน้าชื่อภาษาไทย(CBS)"
                  value={formData.cbsPrefixNameTh}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("cbsPrefixNameTh", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทคำนำหน้าชื่อเต็มภาษาอังกฤษ(DBD)">
                <InputText
                  placeholder="ระบุประเภทคำนำหน้าชื่อเต็มภาษาอังกฤษ(DBD)"
                  value={formData.dbdPrefixFullNameEn}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdPrefixFullNameEn", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทคำนำหน้าชื่อเต็มภาษาไทย(DBD)">
                <InputText
                  placeholder="ระบุประเภทคำนำหน้าชื่อเต็มภาษาไทย(DBD)"
                  value={formData.dbdPrefixFullNameTh}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdPrefixFullNameTh", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทคำนำหน้าชื่อภาษาอังกฤษ(DBD)">
                <InputText
                  placeholder="ระบุประเภทคำนำหน้าชื่อภาษาอังกฤษ(DBD)"
                  value={formData.dbdPrefixNameEn}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdPrefixNameEn", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทคำนำหน้าชื่อภาษาไทย(DBD)">
                <InputText
                  placeholder="ระบุประเภทคำนำหน้าชื่อภาษาไทย(DBD)"
                  value={formData.dbdPrefixNameTh}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdPrefixNameTh", val);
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
                  handleChange("cbsPrefixNameEn", "");
                  handleChange("cbsPrefixNameTh", "");
                  handleChange("dbdPrefixCode", "");
                  handleChange("dbdPrefixFullNameEn", "");
                  handleChange("dbdPrefixFullNameTh", "");
                  handleChange("dbdPrefixNameEn", "");
                  handleChange("dbdPrefixNameTh", "");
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
        header="รายการประเภทคำนำหน้าชื่อ"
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
        editFunction={(data: IPrefixMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            cbsPrefixNameEn: data.cbsPrefixNameEn,
            cbsPrefixNameTh: data.cbsPrefixNameTh,
            dbdPrefixCode: data.dbdPrefixCode,
            dbdPrefixFullNameEn: data.dbdPrefixFullNameEn,
            dbdPrefixFullNameTh: data.dbdPrefixFullNameTh,
            dbdPrefixNameEn: data.dbdPrefixNameEn,
            dbdPrefixNameTh: data.dbdPrefixNameTh,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IPrefixMaster, index) => {
          handleDelete(data.prefixId);
        }}
        data={prefixMasterData}
        columns={[
          {
            header: "รหัสประเภทคำนำหน้าชื่อ",
            key: "dbdPrefixCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทคำนำหน้าชื่อภาษาไทย(DBD)",
            key: "dbdPrefixNameTh",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทคำนำหน้าชื่อเต็มภาษาไทย(DBD)",
            key: "dbdPrefixFullNameTh",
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
