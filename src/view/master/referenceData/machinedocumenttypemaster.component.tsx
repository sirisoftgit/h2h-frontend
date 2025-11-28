import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IMachineDocumentTypeId,
  IMachineDocumentTypeIdPayload,
} from "../../../model/master/masterdata.model";
import MachineDocumentTypeService from "../../../service/machinedocumenttype.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";

interface IFormData {
  dbdMachineDocumentTypeCode: string;
  dbdMachineDocumentTypeName: string;
}

export const MachineDocumentTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdMachineDocumentTypeCode: "",
    dbdMachineDocumentTypeName: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IMachineDocumentTypeId>({
    createBy: 0,
    createDate: "",
    dbdMachineDocumentTypeCode: "",
    dbdMachineDocumentTypeName: "",
    isActive: false,
    isDelete: false,
    machineDocumentTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [machineDocumentTypeData, setMachineDocumentTypeData] = useState<
    IMachineDocumentTypeId[]
  >([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MachineDocumentTypeService.getMachineDocumentTypeServiceList("")
      .then((res) => {
        console.log(res);
        setMachineDocumentTypeData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IMachineDocumentTypeIdPayload = {
      dbdMachineDocumentTypeCode: "",
      dbdMachineDocumentTypeName: "",
      machineDocumentTypeId: 0,
      isActive: true,
    };

    if (mode === "add") {
      payload.dbdMachineDocumentTypeCode = formData.dbdMachineDocumentTypeCode;
      payload.dbdMachineDocumentTypeName = formData.dbdMachineDocumentTypeName;

      MachineDocumentTypeService.postMachineDocumentType(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.machineDocumentTypeId = editTarget.machineDocumentTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdMachineDocumentTypeCode = formData.dbdMachineDocumentTypeCode;
      payload.dbdMachineDocumentTypeName = formData.dbdMachineDocumentTypeName;

      MachineDocumentTypeService.putMachineDocumentType(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MachineDocumentTypeService.deleteMachineDocumentType(id)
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
          <BaseForm label="ประเภทเอกสารอ้างอิงเครื่องจักร">
            <InputText
              placeholder="ระบุชื่อประเภทเอกสารอ้างอิงเครื่องจักร"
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
        header="เพิ่มข้อมูลประเภทเอกสารอ้างอิงเครื่องจักร"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทเอกสารอ้างอิงเครื่องจักร">
                <InputText
                  placeholder="ระบุรหัสประเภทเอกสารอ้างอิงเครื่องจักร"
                  value={formData.dbdMachineDocumentTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdMachineDocumentTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อประเภทเอกสารอ้างอิงเครื่องจักร">
                <InputText
                  placeholder="ระบุชื่อประเภทเอกสารอ้างอิงเครื่องจักร"
                  value={formData.dbdMachineDocumentTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdMachineDocumentTypeName", val);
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
                  handleChange("dbdMachineDocumentTypeCode", "");
                  handleChange("dbdMachineDocumentTypeName", "");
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
        editFunction={(data: IMachineDocumentTypeId, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            dbdMachineDocumentTypeCode: data.dbdMachineDocumentTypeCode,
            dbdMachineDocumentTypeName: data.dbdMachineDocumentTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IMachineDocumentTypeId, index) => {
          handleDelete(data.machineDocumentTypeId);
        }}
        data={machineDocumentTypeData}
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
