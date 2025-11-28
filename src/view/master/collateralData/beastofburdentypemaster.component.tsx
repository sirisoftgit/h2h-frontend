import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IBeastOfBurdenTypeMaster,
  IBeastOfBurdenTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";

interface IFormData {
  dbdBeastOfBurdenTypeCode: string;
  dbdBeastOfBurdenTypeName: string;
}

export const BeastOfBurdenTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdBeastOfBurdenTypeCode: "",
    dbdBeastOfBurdenTypeName: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IBeastOfBurdenTypeMaster>({
    beastOfBurdenTypeId: 0,
    dbdBeastOfBurdenTypeCode: "",
    dbdBeastOfBurdenTypeName: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [beastOfBurdenTypeMasterData, setBeastOfBurdenTypeMasterData] =
    useState<IBeastOfBurdenTypeMaster[]>([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getBeastOfBurdenTypeMaster()
      .then((res) => {
        console.log(res);
        setBeastOfBurdenTypeMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IBeastOfBurdenTypeMasterPayload = {
      beastOfBurdenTypeId: 0,
      dbdBeastOfBurdenTypeCode: "",
      dbdBeastOfBurdenTypeName: "",
      isActive: false,
    };

    if (mode === "add") {
      payload.dbdBeastOfBurdenTypeCode = formData.dbdBeastOfBurdenTypeCode;
      payload.dbdBeastOfBurdenTypeName = formData.dbdBeastOfBurdenTypeName;

      MasterService.postBeastOfBurdenTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.beastOfBurdenTypeId = editTarget.beastOfBurdenTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdBeastOfBurdenTypeCode = formData.dbdBeastOfBurdenTypeCode;
      payload.dbdBeastOfBurdenTypeName = formData.dbdBeastOfBurdenTypeName;

      MasterService.putBeastOfBurdenTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteBeastOfBurdenTypeMasterById(id)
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
          <BaseForm label="ประเภทสัตว์พาหนะ">
            <InputText
              placeholder="ระบุชื่อประเภทสัตว์พาหนะ"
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
        header="เพิ่มข้อมูลประเภทสัตว์พาหนะ"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทสัตว์พาหนะ">
                <InputText
                  placeholder="ระบุรหัสประเภทสัตว์พาหนะ"
                  value={formData.dbdBeastOfBurdenTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdBeastOfBurdenTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อสัตว์พาหนะ">
                <InputText
                  placeholder="ระบุชื่อสัตว์พาหนะ"
                  value={formData.dbdBeastOfBurdenTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdBeastOfBurdenTypeName", val);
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
                  handleChange("dbdBeastOfBurdenTypeCode", "");
                  handleChange("dbdBeastOfBurdenTypeName", "");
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
        header="รายการประเภทสัตว์พาหนะ"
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
        editFunction={(data: IBeastOfBurdenTypeMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            dbdBeastOfBurdenTypeCode: data.dbdBeastOfBurdenTypeCode,
            dbdBeastOfBurdenTypeName: data.dbdBeastOfBurdenTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IBeastOfBurdenTypeMaster, index) => {
          handleDelete(data.beastOfBurdenTypeId);
        }}
        data={beastOfBurdenTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทสัตว์พาหนะ",
            key: "dbdBeastOfBurdenTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อสัตว์พาหนะ",
            key: "dbdBeastOfBurdenTypeName",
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
