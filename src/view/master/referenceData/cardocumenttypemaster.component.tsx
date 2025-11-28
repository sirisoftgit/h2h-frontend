import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  ICarDocumentTypeMaster,
  ICarDocumentTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";

interface IFormData {
  cbsCarDocumentTypeCode: string;
  cbsCarDocumentTypeName: string;
  dbdCarDocumentTypeCode: string;
  dbdCarDocumentTypeName: string;
}

export const CarDocumentTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsCarDocumentTypeCode: "",
    cbsCarDocumentTypeName: "",
    dbdCarDocumentTypeCode: "",
    dbdCarDocumentTypeName: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<ICarDocumentTypeMaster>({
    createBy: 0,
    createDate: "",
    cbsCarDocumentTypeCode: "",
    cbsCarDocumentTypeName: "",
    dbdCarDocumentTypeCode: "",
    dbdCarDocumentTypeName: "",
    isActive: false,
    isDelete: false,
    carDocumentTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [carDocumentTypeMasterData, setCarDocumentTypeMasterData] = useState<
    ICarDocumentTypeMaster[]
  >([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getCarDocumentTypeMaster()
      .then((res) => {
        console.log(res);
        setCarDocumentTypeMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: ICarDocumentTypeMasterPayload = {
      carDocumentTypeId: 0,
      cbsCarDocumentTypeCode: "",
      cbsCarDocumentTypeName: "",
      dbdCarDocumentTypeCode: "",
      dbdCarDocumentTypeName: "",
      isActive: false,
    };

    if (mode === "add") {
      payload.cbsCarDocumentTypeName = formData.cbsCarDocumentTypeName;
      payload.cbsCarDocumentTypeCode = formData.cbsCarDocumentTypeCode;
      payload.dbdCarDocumentTypeName = formData.dbdCarDocumentTypeName;
      payload.dbdCarDocumentTypeCode = formData.dbdCarDocumentTypeCode;

      MasterService.postCarDocumentTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.carDocumentTypeId = editTarget.carDocumentTypeId;
      payload.isActive = editTarget.isActive;
      payload.cbsCarDocumentTypeName = formData.cbsCarDocumentTypeName;
      payload.cbsCarDocumentTypeCode = formData.cbsCarDocumentTypeCode;
      payload.dbdCarDocumentTypeName = formData.dbdCarDocumentTypeName;
      payload.dbdCarDocumentTypeCode = formData.dbdCarDocumentTypeCode;

      MasterService.putCarDocumentTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteCarDocumentTypeMasterById(id)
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
          <BaseForm label="เอกสาประเภทรถยนต์">
            <InputText
              placeholder="ระบุชื่อเอกสารประเภทรถยนต์"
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
        header="เพิ่มข้อมูลเอกสารประเภทรถยนต์"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสเอกสารประเภทรถยนต์">
                <InputText
                  placeholder="ระบุรหัสเอกสารประเภทรถยนต์"
                  value={formData.dbdCarDocumentTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdCarDocumentTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อเอกสารประเภทรถยนต์">
                <InputText
                  placeholder="ระบุรหัสเอกสารประเภทรถยนต์"
                  value={formData.dbdCarDocumentTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdCarDocumentTypeName", val);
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

                  handleChange("dbdCarDocumentTypeCode", "");
                  handleChange("dbdCarDocumentTypeName", "");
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
        header="รายการเอกสารประเภทรถยนตร์"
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
        editFunction={(data: ICarDocumentTypeMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            cbsCarDocumentTypeCode: data.cbsCarDocumentTypeCode,
            cbsCarDocumentTypeName: data.cbsCarDocumentTypeName,
            dbdCarDocumentTypeCode: data.dbdCarDocumentTypeCode,
            dbdCarDocumentTypeName: data.dbdCarDocumentTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: ICarDocumentTypeMaster, index) => {
          handleDelete(data.carDocumentTypeId);
        }}
        data={carDocumentTypeMasterData}
        columns={[
          {
            header: "รหัส",
            key: "dbdCarDocumentTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "เอกสารประเภทรถยนตร์",
            key: "dbdCarDocumentTypeName",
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
