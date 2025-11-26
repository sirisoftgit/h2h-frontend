import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  ITreeTypeMaster,
  ITreeTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";

interface IFormData {
  cbsTreeTypeCode: string;
  cbsTreeTypeName: string;
  dbdTreeTypeCode: string;
  dbdTreeTypeName: string;
}

export const TreeTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsTreeTypeCode: "",
    cbsTreeTypeName: "",
    dbdTreeTypeCode: "",
    dbdTreeTypeName: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<ITreeTypeMaster>({
    cbsTreeTypeCode: "",
    cbsTreeTypeName: "",
    createBy: 0,
    createDate: "",
    dbdTreeTypeCode: "",
    dbdTreeTypeName: "",
    isActive: false,
    isDelete: false,
    treeTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [treeTypeMasterData, setTreeTypeMasterData] = useState<
    ITreeTypeMaster[]
  >([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getTreeTypeMaster()
      .then((res) => {
        console.log(res);
        setTreeTypeMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: ITreeTypeMasterPayload = {
      cbsTreeTypeCode: "",
      cbsTreeTypeName: "",
      dbdTreeTypeCode: "",
      dbdTreeTypeName: "",
      isActive: false,
      treeTypeId: 0,
    };

    if (mode === "add") {
      payload.cbsTreeTypeCode = formData.cbsTreeTypeCode;
      payload.cbsTreeTypeName = formData.cbsTreeTypeName;
      payload.dbdTreeTypeCode = formData.dbdTreeTypeCode;
      payload.dbdTreeTypeName = formData.dbdTreeTypeName;

      MasterService.postTreeTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.treeTypeId = editTarget.treeTypeId;
      payload.isActive = editTarget.isActive;
      payload.cbsTreeTypeCode = formData.cbsTreeTypeCode;
      payload.cbsTreeTypeName = formData.cbsTreeTypeName;
      payload.dbdTreeTypeCode = formData.dbdTreeTypeCode;
      payload.dbdTreeTypeName = formData.dbdTreeTypeName;

      MasterService.putTreeTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteTreeTypeMasterById(id)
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
                  value={formData.cbsTreeTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsTreeTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อประเภทเอกสารอ้างอิงเครื่องจักร">
                <InputText
                  placeholder="ระบุชื่อประเภทเอกสารอ้างอิงเครื่องจักร"
                  value={formData.cbsTreeTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsTreeTypeName", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อประเภทเอกสารอ้างอิงเครื่องจักร">
                <InputText
                  placeholder="ระบุชื่อประเภทเอกสารอ้างอิงเครื่องจักร"
                  value={formData.dbdTreeTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdTreeTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อประเภทเอกสารอ้างอิงเครื่องจักร">
                <InputText
                  placeholder="ระบุชื่อประเภทเอกสารอ้างอิงเครื่องจักร"
                  value={formData.dbdTreeTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdTreeTypeName", val);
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
                  handleChange("cbsTreeTypeCode", "");
                  handleChange("cbsTreeTypeName", "");
                  handleChange("dbdTreeTypeCode", "");
                  handleChange("dbdTreeTypeName", "");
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
        editFunction={(data: ITreeTypeMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            cbsTreeTypeCode: data.cbsTreeTypeCode,
            cbsTreeTypeName: data.cbsTreeTypeName,
            dbdTreeTypeCode: data.dbdTreeTypeCode,
            dbdTreeTypeName: data.dbdTreeTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: ITreeTypeMaster, index) => {
          handleDelete(data.treeTypeId);
        }}
        data={treeTypeMasterData}
        columns={[
          {
            header: "รหัสTree-cbs",
            key: "cbsTreeTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อTree-cbs",
            key: "cbsTreeTypeName",
            class: "whitespace-nowrap",
          },
          {
            header: "รหัสTree-dbd",
            key: "dbdTreeTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อTree-dbd",
            key: "dbdTreeTypeName",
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
