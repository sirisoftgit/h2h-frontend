import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IHolidayMaster,
  IHolidayMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import DatePickerComponent from "../../../component/ui/datepicker.component";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";

interface IFormData {
  holidayName: string;
  holidayDate: string;
}

export const HolidayMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    holidayName: "",
    holidayDate: "",
  });
  const [searchHolidayDate, setSearchHolidayDate] = useState("");

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IHolidayMaster>({
    holidayId: 0,
    holidayName: "",
    holidayDate: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [holidayMasterData, setHolidayMasterData] = useState<IHolidayMaster[]>(
    []
  );

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getHolidayMaster()
      .then((res) => {
        console.log(res);
        setHolidayMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IHolidayMasterPayload = {
      holidayDate: "",
      holidayId: 0,
      holidayName: "",
      isActive: false,
    };

    if (mode === "add") {
      payload.holidayDate = formData.holidayDate;
      payload.holidayName = formData.holidayName;

      MasterService.postHolidayMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.holidayId = editTarget.holidayId;
      payload.isActive = editTarget.isActive;
      payload.holidayName = formData.holidayName;
      payload.holidayDate = formData.holidayDate;

      MasterService.putHolidayMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteHolidayMaster(id)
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
          <BaseForm label="วันที่">
            <DatePickerComponent
              placeholder="เลือกวันที่"
              value={searchHolidayDate}
              onChange={(date) => {
                setSearchHolidayDate(date.toISOString());
              }}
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
        header="เพิ่มข้อมูลประเภทหลักประกัน"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="วันหยุด">
                <DatePickerComponent
                  placeholder="เลือกวันที่"
                  value={formData.holidayDate}
                  onChange={(date) => {
                    setFormData({
                      ...formData,
                      holidayDate: date.toISOString(),
                    });
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อวันหยุดประจำปี">
                <InputText
                  placeholder="ระบุชื่อวันหยุดประจำปี"
                  value={formData.holidayName}
                  maxLength={50}
                  onChange={(e) => handleChange("holidayName", e)}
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
                  handleChange("holidayName", "");
                  handleChange("holidayDate", "");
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
        header="รายการวันหยุดประจำปี"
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
        editFunction={(data: IHolidayMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            holidayName: data.holidayName,
            holidayDate: data.holidayDate,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IHolidayMaster, index) => {
          handleDelete(data.holidayId);
        }}
        data={holidayMasterData}
        columns={[
          {
            header: "วันที่",
            key: "holidayDate",
            class: "whitespace-nowrap",
            type: "date",
          },
          {
            header: "ชื่อวันหยุดประจำปี",
            key: "holidayName",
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
