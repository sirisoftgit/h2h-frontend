import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IContractTypeMaster,
  IContractTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

interface IFormData {
  dbdContractTypeName: string;
  dbdContractTypeCode: string;
}

export const ContractTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdContractTypeCode: "",
    dbdContractTypeName: "",
  });

  const [searchText, setSearchText] = useState<string>("");

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IContractTypeMaster>({
    createBy: 0,
    createDate: "",
    isActive: false,
    isDelete: false,
    contractTypeId: 0,
    updateBy: 0,
    dbdContractTypeCode: "",
    dbdContractTypeName: "",
    updateDate: "",
  });

  const [contractTypeMasterData, setContractTypeMasterData] = useState<
    IContractTypeMaster[]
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
    MasterService.postGetSomeContractTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setContractTypeMasterData(res.data);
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
    const payload: IContractTypeMasterPayload = {
      contractTypeId: 0,
      dbdContractTypeCode: "",
      dbdContractTypeName: "",
      isActive: false,
      isDelete: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdContractTypeCode = formData.dbdContractTypeCode;
      payload.dbdContractTypeName = formData.dbdContractTypeName;

      MasterService.postContractTypeMaster(payload)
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
      payload.contractTypeId = editTarget.contractTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdContractTypeCode = formData.dbdContractTypeCode;
      payload.dbdContractTypeName = formData.dbdContractTypeName;

      MasterService.putContractTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
          hideLoading();
        })
        .catch(() => {
          hideLoading();
        })
        .finally(() => { });
    }
  };

  const handleDelete = (id: any) => {
    showLoading();
    MasterService.deleteContractTypeMasterById(id)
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
        dbdContractTypeName: searchText || undefined,
      },
    };
    setPagging(payload);
    handleGetData(payload);
  };

  return (
    <>
      <div className="flex   ">
        <div className="w-full">
          <BaseForm label="เอกสารสิทธิ์เรียกร้อง">
            <InputText
              placeholder="ระบุชื่อเอกสารสิทธิ์เรียกร้อง"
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
        header="เพิ่มข้อมูลเอกสารสิทธิ์เรียกร้อง"
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสเอกสารสิทธิ์เรียกร้อง" required>
                <InputText
                  placeholder="ระบุรหัสเอกสารสิทธิ์เรียกร้อง"
                  value={formData.dbdContractTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdContractTypeCode", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อเอกสารสิทธิ์เรียกร้อง" required>
                <InputText
                  placeholder="ระบุชื่อเอกสารสิทธิ์เรียกร้อง"
                  value={formData.dbdContractTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdContractTypeName", val);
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
                  handleChange("dbdContractTypeCode", "");
                  handleChange("dbdContractTypeName", "");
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
        header="รายการเอกสารสิทธิ์เรียกร้อง"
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
            dbdContractTypeCode: "",
            dbdContractTypeName: "",
          });
          popupRef.current?.openPopup();
        }}
        editMode="function"
        editFunction={(data: IContractTypeMaster, index) => {
          setSubmited(false);
          setMode("edit");
          setEditTarget(data);
          setFormData({
            dbdContractTypeCode: data.dbdContractTypeCode,
            dbdContractTypeName: data.dbdContractTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IContractTypeMaster, index) => {
          handleDelete(data.contractTypeId);
        }}
        data={contractTypeMasterData}
        columns={[
          {
            header: "รหัสเอกสารสิทธิ์เรียกร้อง",
            key: "dbdContractTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อเอกสารสิทธิ์เรียกร้อง",
            key: "dbdContractTypeName",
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
