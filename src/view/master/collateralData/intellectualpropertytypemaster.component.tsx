import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IIntellectualPropertyTypeMaster,
  IIntellectualPropertyTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

interface IFormData {
  dbdIntellectualPropertyTypeCode: string;
  dbdIntellectualPropertyTypeName: string;
}

export const IntellectualPropertyTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdIntellectualPropertyTypeCode: "",
    dbdIntellectualPropertyTypeName: "",
  });

  const [searchText, setSearchText] = useState<string>("");


  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IIntellectualPropertyTypeMaster>(
    {
      dbdIntellectualPropertyTypeCode: "",
      dbdIntellectualPropertyTypeName: "",
      intellectualPropertyTypeId: 0,
      isActive: false,
      isDelete: false,
      createBy: 0,
      createDate: "",
      updateBy: 0,
      updateDate: "",
    }
  );

  const [
    intellectualPropertyTypeMasterData,
    setIntellectualPropertyTypeMasterData,
  ] = useState<IIntellectualPropertyTypeMaster[]>([]);

  const { showLoading, hideLoading } = useLoading();
  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);
  useEffect(() => {
    handleGetData(pagging);
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    MasterService.postGetSomeIntellectualPropertyTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setIntellectualPropertyTypeMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        hideLoading();
      })
      .finally(() => { });
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    setSubmited(true);
    const payload: IIntellectualPropertyTypeMasterPayload = {
      dbdIntellectualPropertyTypeCode: "",
      dbdIntellectualPropertyTypeName: "",
      intellectualPropertyTypeId: 0,
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdIntellectualPropertyTypeCode =
        formData.dbdIntellectualPropertyTypeCode;
      payload.dbdIntellectualPropertyTypeName =
        formData.dbdIntellectualPropertyTypeName;

      MasterService.postIntellectualPropertyTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
          hideLoading();
        })
        .catch(() => {
          hideLoading();
        })
        .finally(() => { });
    } else {
      payload.intellectualPropertyTypeId =
        editTarget.intellectualPropertyTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdIntellectualPropertyTypeCode =
        formData.dbdIntellectualPropertyTypeCode;
      payload.dbdIntellectualPropertyTypeName =
        formData.dbdIntellectualPropertyTypeName;

      MasterService.putIntellectualPropertyTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
        })
        .catch(() => { })
        .finally(() => { });
    }
  };

  const handleDelete = (id: any) => {
    showLoading();
    MasterService.deleteIntellectualPropertyTypeMasterById(id)
      .then(() => {
        handleGetData(pagging);
        hideLoading();
      })
      .catch(() => {
        hideLoading();
      })
      .finally(() => { });
  };
  const handleSearch = (p: IPaggingSearch) => {
    const payload: IPaggingSearch = {
      ...p,
      filter: {
        dbdIntellectualPropertyTypeName: searchText || undefined,
      },
    };
    setPagging(payload);
    handleGetData(payload);
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
        <div className="w-full">
          <BaseForm label="ประเภททรัพย์สินทางปัญญา">
            <InputText
              placeholder="ระบุชื่อประเภททรัพย์สินทางปัญญา"
              value={searchText}
              maxLength={50}
              onChange={(val: string) => {
                setSearchText(val);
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
              onClick={() => {
                setSearchText("");
                const p = { ...pagging, page: 1 };
                setPagging(p);
                handleGetData(p);
              }}
            />
          </div>

          <div className="w-[120px] h-[45px]">
            <Button
              text="ค้นหา"
              onClick={() => {
                handleSearch(pagging);
              }}
            />
          </div>
        </div>
      </BaseForm>

      <PopupDialog
        header="เพิ่มข้อมูลประเภททรัพย์สินทางปัญญา"
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภททรัพย์สินทางปัญญา" required>
                <InputText
                  placeholder="ระบุรหัสประเภททรัพย์สินทางปัญญา"
                  value={formData.dbdIntellectualPropertyTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdIntellectualPropertyTypeCode", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อทรัพย์สินทางปัญญา" required>
                <InputText
                  placeholder="ระบุชื่อทรัพย์สินทางปัญญา"
                  value={formData.dbdIntellectualPropertyTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdIntellectualPropertyTypeName", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>
          </div>
          <div className="flex mt-6 space-x-4 mx-8 mb-4">
            <div className="ml-auto flex space-x-4">
              <Button
                text="ยกเลิก"
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="white"
                className="p-[12px] text-[16px]"
                onClick={() => {
                  popupRef.current?.closePopup();
                  handleChange("dbdIntellectualPropertyTypeCode", "");
                  handleChange("dbdIntellectualPropertyTypeName", "");
                }}
              />
              <Button
                text="บันทึก"
                className="p-[12px] text-[16px]"
                onClick={() => {
                  handleSave();
                }}
              />
            </div>
          </div>
        </div>
      </PopupDialog>

      <DataTable
        header="รายการประเภททรัพย์สินทางปัญญา"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        showEdit
        showDelete
        addMode="function"
        addFunction={() => {
          setSubmited(false);
          setMode("add");
          setFormData({
            dbdIntellectualPropertyTypeCode: "",
            dbdIntellectualPropertyTypeName: "",
          });
          popupRef.current?.openPopup();
        }}
        editMode="function"
        editFunction={(data: IIntellectualPropertyTypeMaster, index) => {
          setSubmited(false);
          setMode("edit");
          setEditTarget(data);
          setFormData({
            dbdIntellectualPropertyTypeCode:
              data.dbdIntellectualPropertyTypeCode,
            dbdIntellectualPropertyTypeName:
              data.dbdIntellectualPropertyTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IIntellectualPropertyTypeMaster, index) => {
          handleDelete(data.intellectualPropertyTypeId);
        }}
        data={intellectualPropertyTypeMasterData}
        columns={[
          {
            header: "รหัสประเภททรัพย์สินทางปัญญา",
            key: "dbdIntellectualPropertyTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อทรัพย์สินทางปัญญา",
            key: "dbdIntellectualPropertyTypeName",
            class: "whitespace-nowrap",
          },
          {
            header: "สร้างโดย",
            key: "createByName",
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
            key: "updateByName",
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
        onSizeChange={(newSize) => {
          console.log(newSize);
          const p = pagging;
          p.page = 1;
          p.size = newSize;
          setPagging({ ...pagging, page: 1, size: newSize });
          handleGetData(p);
        }}
        totalItem={totalItem}
        totalPage={totalPage}
        page={pagging.page}
        itemsPerPage={pagging.size}
      />
    </>
  );
};
