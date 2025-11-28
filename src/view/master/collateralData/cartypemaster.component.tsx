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
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";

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
          <BaseForm label="ประเภทรถ">
            <InputText
              placeholder="ประเภทรถ"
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

      <PopupDialog header="เพิ่มข้อมูลรถ" ref={popupRef} onClose={() => {}}>
        <div className="w-full">
          <div className="flex flex-wrap gap-4 mx-8">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสรถ">
                <InputText
                  placeholder="รหัสรถ"
                  value={formData.cbsCarTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsCarTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ประเภทรถ">
                <InputText
                  placeholder="ประเภทรถ"
                  value={formData.cbsCarTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsCarTypeName", val);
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
        header="รายการประเภทรถ"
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
            header: "รหัสรถ",
            key: "cbsCarTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทรถ",
            key: "cbsCarTypeName",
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
