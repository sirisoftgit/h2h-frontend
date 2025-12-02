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
import { useLoading } from "../../../component/ui/loading.component";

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

  const [searchText, setSearchText] = useState<string>("");

  const [submited, setSubmited] = useState<boolean>(false);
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
    MasterService.postGetSomeBeastOfBurdenTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setBeastOfBurdenTypeMasterData(res.data);
        hideLoading();
      })
      .catch((err) => { })
      .finally(() => { });
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    setSubmited(true);
    const payload: IBeastOfBurdenTypeMasterPayload = {
      beastOfBurdenTypeId: 0,
      dbdBeastOfBurdenTypeCode: "",
      dbdBeastOfBurdenTypeName: "",
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdBeastOfBurdenTypeCode = formData.dbdBeastOfBurdenTypeCode;
      payload.dbdBeastOfBurdenTypeName = formData.dbdBeastOfBurdenTypeName;

      MasterService.postBeastOfBurdenTypeMaster(payload)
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
      payload.beastOfBurdenTypeId = editTarget.beastOfBurdenTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdBeastOfBurdenTypeCode = formData.dbdBeastOfBurdenTypeCode;
      payload.dbdBeastOfBurdenTypeName = formData.dbdBeastOfBurdenTypeName;

      MasterService.putBeastOfBurdenTypeMaster(payload)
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
    MasterService.deleteBeastOfBurdenTypeMasterById(id)
      .then(() => {
        handleGetData(pagging);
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
        dbdBeastOfBurdenTypeName: searchText || undefined,
      },
    };
    setPagging(payload);
    handleGetData(payload);
  };

  return (
    <>
      <div className="flex   ">
        <div className="w-full">
          <BaseForm label="ประเภทสัตว์พาหนะ">
            <InputText
              placeholder="ระบุชื่อประเภทสัตว์พาหนะ"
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
              iconSize={13}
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
        header={
          mode === "add" ? "เพิ่มข้อมูลประเภทสัตว์พาหนะ" : "แก้ไขข้อมูลประเภทสัตว์พาหนะ"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทสัตว์พาหนะ" required>
                <InputText
                  placeholder="ระบุรหัสประเภทสัตว์พาหนะ"
                  value={formData.dbdBeastOfBurdenTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdBeastOfBurdenTypeCode", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อสัตว์พาหนะ" required>
                <InputText
                  placeholder="ระบุชื่อสัตว์พาหนะ"
                  value={formData.dbdBeastOfBurdenTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdBeastOfBurdenTypeName", val);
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
                  handleChange("dbdBeastOfBurdenTypeCode", "");
                  handleChange("dbdBeastOfBurdenTypeName", "");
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
        header="รายการประเภทสัตว์พาหนะ"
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
            dbdBeastOfBurdenTypeCode: "",
            dbdBeastOfBurdenTypeName: "",
          });
          popupRef.current?.openPopup();
        }}
        editMode="function"
        editFunction={(data: IBeastOfBurdenTypeMaster, index) => {
          setSubmited(false);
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
