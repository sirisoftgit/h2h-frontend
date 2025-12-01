import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IDepositAccountType,
  IDepositAccountTypePayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { COLORS } from "../../../const/color.const";

interface IFormData {
  dbdDepositAccountTypeCode: string;
  dbdDepositAccountTypeName: string;
  cbsAccountType: string;
}

export const DepositAccountType: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdDepositAccountTypeCode: "",
    dbdDepositAccountTypeName: "",
    cbsAccountType: "",
  });

  const [searchText, setSearchText] = useState<string>("");

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IDepositAccountType>({
    dbdDepositAccountTypeCode: "",
    dbdDepositAccountTypeName: "",
    depositAccountTypeId: 0,
    cbsAccountType: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [depositAccountTypeData, setDepositAccountTypeData] = useState<
    IDepositAccountType[]
  >([]);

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
    MasterService.postGetSomeDepositAccountType(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setDepositAccountTypeData(res.data);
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
    const payload: IDepositAccountTypePayload = {
      cbsAccountType: "",
      dbdDepositAccountTypeCode: "",
      dbdDepositAccountTypeName: "",
      depositAccountTypeId: 0,
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.cbsAccountType = formData.cbsAccountType;
      payload.dbdDepositAccountTypeCode = formData.dbdDepositAccountTypeCode;
      payload.dbdDepositAccountTypeName = formData.dbdDepositAccountTypeName;

      MasterService.postDepositAccountType(payload)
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
      payload.depositAccountTypeId = editTarget.depositAccountTypeId;
      payload.isActive = editTarget.isActive;
      payload.cbsAccountType = formData.cbsAccountType;
      payload.dbdDepositAccountTypeCode = formData.dbdDepositAccountTypeCode;
      payload.dbdDepositAccountTypeName = formData.dbdDepositAccountTypeName;

      MasterService.putDepositAccountType(payload)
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
    MasterService.deleteDepositAccountTypeById(id)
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
        dbdDepositAccountTypeName: searchText || undefined,
      },
    };
    setPagging(payload);
    handleGetData(payload);
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
        <BaseForm label="ประเภทบัญชีเงินฝาก">
          <div className="w-[305px]">
            <InputText
              placeholder="ระบุชื่อประเภทบัญชีเงินฝาก"
              value={searchText}
              maxLength={50}
              onChange={(val: string) => {
                setSearchText(val);
              }}
            />
          </div>
        </BaseForm>

        <BaseForm>
          <div className="w-[120px] h-[40px] flex gap-2">
            <Button
              text="ล้าง"
              outline
              onClick={() => {
                setSearchText("");
                const p = { ...pagging, page: 1 };
                setPagging(p);
                handleGetData(p);
              }}
            />
            <Button
              text="ค้นหา"
              onClick={() => {
                handleSearch(pagging);
              }}
            />
          </div>
        </BaseForm>
      </div>

      <PopupDialog
        header="เพิ่มข้อมูลประเภทบัญชีเงินฝาก"
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-[761px]">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทบัญชีเงินฝาก">
                <InputText
                  placeholder="ระบุรหัสประเภทบัญชีเงินฝาก"
                  value={formData.dbdDepositAccountTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdDepositAccountTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทบัญชีเงินฝาก">
                <InputText
                  placeholder="ระบุประเภทบัญชีเงินฝาก"
                  value={formData.cbsAccountType}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsAccountType", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อบัญชีเงินฝาก">
                <InputText
                  placeholder="ระบุชื่อบัญชีเงินฝาก"
                  value={formData.dbdDepositAccountTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdDepositAccountTypeName", val);
                  }}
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
                  handleChange("dbdDepositAccountTypeCode", "");
                  handleChange("cbsAccountType", "");
                  handleChange("dbdDepositAccountTypeName", "");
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
        header="รายการประเภทบัญชีเงินฝาก"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        showEdit
        showDelete
        addMode="function"
        addFunction={() => {
          setMode("add");
          setFormData({
            dbdDepositAccountTypeCode: "",
            dbdDepositAccountTypeName: "",
            cbsAccountType: "",
          });
          popupRef.current?.openPopup();
        }}
        editMode="function"
        editFunction={(data: IDepositAccountType, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            cbsAccountType: data.cbsAccountType,
            dbdDepositAccountTypeCode: data.dbdDepositAccountTypeCode,
            dbdDepositAccountTypeName: data.dbdDepositAccountTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IDepositAccountType, index) => {
          handleDelete(data.depositAccountTypeId);
        }}
        data={depositAccountTypeData}
        columns={[
          {
            header: "ประเภทบัญชีเงินฝาก",
            key: "cbsAccountType",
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
      />
    </>
  );
};
