import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IAircraftDocumentTypeMaster,
  IAircraftDocumentTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";

interface IFormData {
  dbdAircraftDocumentTypeCode: string;
  dbdAircraftDocumentTypeName: string;
}

export const AircraftDocumentTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdAircraftDocumentTypeCode: "",
    dbdAircraftDocumentTypeName: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IAircraftDocumentTypeMaster>({
    createBy: 0,
    createDate: "",
    dbdAircraftDocumentTypeCode: "",
    dbdAircraftDocumentTypeName: "",
    isActive: false,
    isDelete: false,
    aircraftDocumentTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [aircraftDocumentTypeMasterData, setAircraftDocumentTypeMasterData] =
    useState<IAircraftDocumentTypeMaster[]>([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getAircraftDocumentTypeMaster()
      .then((res) => {
        console.log(res);
        setAircraftDocumentTypeMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IAircraftDocumentTypeMasterPayload = {
      aircraftDocumentTypeId: 0,
      dbdAircraftDocumentTypeCode: "",
      dbdAircraftDocumentTypeName: "",
      isActive: false,
    };

    if (mode === "add") {
      payload.dbdAircraftDocumentTypeCode =
        formData.dbdAircraftDocumentTypeCode;
      payload.dbdAircraftDocumentTypeName =
        formData.dbdAircraftDocumentTypeName;

      MasterService.postAircraftDocumentTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.aircraftDocumentTypeId = editTarget.aircraftDocumentTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdAircraftDocumentTypeCode =
        formData.dbdAircraftDocumentTypeCode;
      payload.dbdAircraftDocumentTypeName =
        formData.dbdAircraftDocumentTypeName;

      MasterService.putAircraftDocumentTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteAircraftDocumentTypeMasterById(id)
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
          <BaseForm label="เอกสารประเภทเครื่องบิน">
            <InputText
              placeholder="ระบุชื่อเอกสารประเภทเครื่องบิน"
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
        header="เพิ่มข้อมูลเอกสารประเภทเครื่องบิน"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสเอกสารประเภทเครื่องบิน">
                <InputText
                  placeholder="ระบุรหัสเอกสารประเภทเครื่องบิน"
                  value={formData.dbdAircraftDocumentTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdAircraftDocumentTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อเอกสารประเภทเครื่องบิน">
                <InputText
                  placeholder="ระบุชื่อเอกสารประเภทเครื่องบิน"
                  value={formData.dbdAircraftDocumentTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdAircraftDocumentTypeName", val);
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
                  handleChange("dbdAircraftDocumentTypeCode", "");
                  handleChange("dbdAircraftDocumentTypeName", "");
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
        editFunction={(data: IAircraftDocumentTypeMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            dbdAircraftDocumentTypeCode: data.dbdAircraftDocumentTypeCode,
            dbdAircraftDocumentTypeName: data.dbdAircraftDocumentTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IAircraftDocumentTypeMaster, index) => {
          handleDelete(data.aircraftDocumentTypeId);
        }}
        data={aircraftDocumentTypeMasterData}
        columns={[
          {
            header: "รหัสเอกสารประเภทเครื่องบิน",
            key: "dbdAircraftDocumentTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อเอกสารประเภทเครื่องบิน",
            key: "dbdAircraftDocumentTypeName",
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
