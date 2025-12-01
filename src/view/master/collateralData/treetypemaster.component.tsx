import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  ITreeTypeMaster,
  ITreeTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

interface IFormData {
  cbsTreeTypeCode: string;
  cbsTreeTypeName: string;
  dbdTreeTypeCode: string;
  dbdTreeTypeName: string;
}

export const TreeTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsTreeTypeCode: "",
    cbsTreeTypeName: "",
    dbdTreeTypeCode: "",
    dbdTreeTypeName: "",
  });

  const [searchText, setSearchText] = useState<string>("");

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<ITreeTypeMaster>({
    cbsTreeTypeCode: "",
    cbsTreeTypeName: "",
    createBy: 0,
    createDate: "",
    dbdTreeTypeCode: "",
    dbdTreeTypeName: "",
    isActive: false,
    isDelete: false,
    treeTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [treeTypeMasterData, setTreeTypeMasterData] = useState<
    ITreeTypeMaster[]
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
    MasterService.postGetSomeTreeTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setTreeTypeMasterData(res.data);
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
    const payload: ITreeTypeMasterPayload = {
      cbsTreeTypeCode: "",
      cbsTreeTypeName: "",
      dbdTreeTypeCode: "",
      dbdTreeTypeName: "",
      isActive: false,
      treeTypeId: 0,
    };

    showLoading();
    if (mode === "add") {
      payload.cbsTreeTypeCode = formData.cbsTreeTypeCode;
      payload.cbsTreeTypeName = formData.cbsTreeTypeName;
      payload.dbdTreeTypeCode = formData.dbdTreeTypeCode;
      payload.dbdTreeTypeName = formData.dbdTreeTypeName;

      MasterService.postTreeTypeMaster(payload)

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
      payload.treeTypeId = editTarget.treeTypeId;
      payload.isActive = editTarget.isActive;
      payload.cbsTreeTypeCode = formData.cbsTreeTypeCode;
      payload.cbsTreeTypeName = formData.cbsTreeTypeName;
      payload.dbdTreeTypeCode = formData.dbdTreeTypeCode;
      payload.dbdTreeTypeName = formData.dbdTreeTypeName;

      MasterService.putTreeTypeMaster(payload)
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
    MasterService.deleteTreeTypeMasterById(id)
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
        dbdTreeTypeName: searchText || undefined,
      },
    };
    setPagging(payload);
    handleGetData(payload);
  };
  return (
    <>
      <div className="flex   ">
        <div className="w-full">
          <BaseForm label="ประเภทพันธ์ไม้">
            <InputText
              placeholder="ประเภทพันธ์ไม้"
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
                setSearchText("")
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
        header="เพิ่มข้อมูลประเภทพันธ์ไม้"
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex  gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทพันธ์ไม้" required>
                <InputText
                  placeholder="ระบุรหัสประเภทพันธ์ไม้"
                  value={formData.dbdTreeTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsTreeTypeCode", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทพันธ์ไม้" required>
                <InputText
                  placeholder="ประเภทพันธ์ไม้"
                  value={formData.dbdTreeTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsTreeTypeName", val);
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
                  handleChange("dbdTreeTypeCode", "");
                  handleChange("dbdTreeTypeName", "");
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
        header="รายการประเภทพันธ์ไม้"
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
            cbsTreeTypeCode: "",
            cbsTreeTypeName: "",
            dbdTreeTypeCode: "",
            dbdTreeTypeName: "",
          });
          popupRef.current?.openPopup();
        }}
        editMode="function"
        editFunction={(data: ITreeTypeMaster, index) => {
          setSubmited(false);
          setMode("edit");
          setEditTarget(data);
          setFormData({
            cbsTreeTypeCode: data.cbsTreeTypeCode,
            cbsTreeTypeName: data.cbsTreeTypeName,
            dbdTreeTypeCode: data.dbdTreeTypeCode,
            dbdTreeTypeName: data.dbdTreeTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: ITreeTypeMaster, index) => {
          handleDelete(data.treeTypeId);
        }}
        data={treeTypeMasterData}
        columns={[
          {
            header: "รหัส",
            key: "dbdTreeTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทพันธ์ไม้",
            key: "dbdTreeTypeName",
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
