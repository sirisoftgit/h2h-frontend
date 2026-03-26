import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IInventoryGoodsUnitMaster,
  IInventoryGoodsUnitMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  dbdInventoryGoodsUnitCode: string;
  dbdInventoryGoodsUnitName: string;
}

interface IErrorMessage {
  dbdInventoryGoodsUnitCode?: string;
  dbdInventoryGoodsUnitName?: string;
}

interface ISearchData {
  dbdInventoryGoodsUnitName?: string;
}

export const InventoryGoodsUnitMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdInventoryGoodsUnitCode: "",
    dbdInventoryGoodsUnitName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [searchText, setSearchText] = useState<ISearchData>({});
  const [currentSearchText, setCurrentSearchText] = useState<ISearchData>({});
  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IInventoryGoodsUnitMaster>({
    createBy: 0,
    createDate: "",
    dbdInventoryGoodsUnitCode: "",
    dbdInventoryGoodsUnitName: "",
    inventoryGoodsUnitId: 0,
    isActive: false,
    isDelete: false,
    updateBy: 0,
    updateDate: "",
  });

  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();

  const [inventoryGoodsUnitMasterData, setInventoryGoodsUnitMasterData] =
    useState<IInventoryGoodsUnitMaster[]>([]);

  const { showLoading, hideLoading } = useLoading();
  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);

  useEffect(() => {
    handleGetData(pagging);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    MasterService.postGetSomeInventoryGoodsUnitMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setInventoryGoodsUnitMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        hideLoading();
      })
      .finally(() => { });
  };

  const handleAdd = () => {
    setSubmited(false);
    setErrorMessage({})
    setMode("add");
    setFormData({
      dbdInventoryGoodsUnitCode: "",
      dbdInventoryGoodsUnitName: "",
    });
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: IInventoryGoodsUnitMaster) => {
    setSubmited(false);
    setErrorMessage({})
    setMode("edit");
    setEditTarget(data);
    setFormData({
      dbdInventoryGoodsUnitCode: data.dbdInventoryGoodsUnitCode,
      dbdInventoryGoodsUnitName: data.dbdInventoryGoodsUnitName,
    });
    popupRef.current?.openPopup();
  }

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSave = () => {
    setSubmited(true);

    if (!formData?.dbdInventoryGoodsUnitCode || !formData?.dbdInventoryGoodsUnitName
    ) {
      return
    }

    const payload: IInventoryGoodsUnitMasterPayload = {
      inventoryGoodsUnitId: 0,
      dbdInventoryGoodsUnitCode: "",
      dbdInventoryGoodsUnitName: "",
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdInventoryGoodsUnitCode = formData.dbdInventoryGoodsUnitCode;
      payload.dbdInventoryGoodsUnitName = formData.dbdInventoryGoodsUnitName;

      MasterService.postInventoryGoodsUnitMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" });
          popupRef.current?.closePopup();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
          hideLoading();
        })
        .catch((err) => {
          if (err.status !== 409) {
            error({ title: err.error })
          }
          setErrorMessage({ ...err.message })
          hideLoading();
        })
        .finally(() => { });
    } else {
      payload.inventoryGoodsUnitId = editTarget.inventoryGoodsUnitId;
      payload.isActive = editTarget.isActive;
      payload.dbdInventoryGoodsUnitCode = formData.dbdInventoryGoodsUnitCode;
      payload.dbdInventoryGoodsUnitName = formData.dbdInventoryGoodsUnitName;

      MasterService.putInventoryGoodsUnitMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" });
          popupRef.current?.closePopup();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
          hideLoading();
        })
        .catch((err) => {
          if (err.status !== 409) {
            error({ title: err.error })
          }
          setErrorMessage({ ...err.message })
          hideLoading();
        })
        .finally(() => { });
    }
  };

  const handleDelete = (data: IInventoryGoodsUnitMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteInventoryGoodsUnitMaster(data.inventoryGoodsUnitId)
          .then(() => {
            success({ title: "ลบข้อมูลสำเร็จ" });
            handleGetData(pagging);
            hideLoading();
          })
          .catch((err) => {
            error({ title: err.error });
            hideLoading();
          })
          .finally(() => { }
          );
      },
      onClose: () => { },
    })
  };

  const handleSearch = (pagging: IPaggingSearch, searchText?: ISearchData) => {
    setPagging(pagging);
    if (searchText) setCurrentSearchText(searchText);
    handleGetData({ ...pagging, filter: searchText ? searchText : currentSearchText });
  };

  const handleSearchClear = () => {
    setSearchText({
      dbdInventoryGoodsUnitName: undefined,
    });
    setCurrentSearchText({
      dbdInventoryGoodsUnitName: undefined,
    });
    const p = { ...pagging, page: 1 };
    setPagging(p);
    handleGetData(p);
  };

  const handleReset = () => {
    setSearchText({});
  };

  return (
    <>
      <div className="flex">
        <div className="w-full">
          <BaseForm label="หน่วยนับสินค้าคงคลัง">
            <InputText
              placeholder="หน่วยนับสินค้าคงคลัง"
              value={searchText.dbdInventoryGoodsUnitName}
              maxLength={50}
              onChange={(val: string) => {
                setSearchText({ dbdInventoryGoodsUnitName: val });
              }}
            />
          </BaseForm>
        </div>
      </div>

      <BaseForm>
        <div className="flex justify-end gap-4">
          <div className="w-[140px] h-[40px]">
            <Button
              text="ล้างการค้นหา"
              outline
              iconSrc={"/icons/cross.svg"}
              onClick={handleSearchClear}
              iconSize={13}
            />
          </div>

          <div className="w-[120px] h-[40px]">
            <Button
              text="ค้นหา"
              onClick={() => {
                const p = pagging;
                p.page = 1;
                p.sortBy = undefined;
                p.order = undefined;
                handleSearch(pagging, searchText);
              }}
            />
          </div>
        </div>
      </BaseForm>

      <PopupDialog
        header={
          mode === "add" ? "เพิ่มหน่วยนับสินค้าคงคลัง" : "แก้ไขหน่วยนับสินค้าคงคลัง"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสหน่วยนับ" required>
                <InputText
                  placeholder="รหัสหน่วยนับ"
                  value={formData.dbdInventoryGoodsUnitCode}
                  maxLength={3}
                  onChange={(val: string) => {
                    handleChange("dbdInventoryGoodsUnitCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdInventoryGoodsUnitCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทหน่วยนับ" required>
                <InputText
                  placeholder="ประเภทหน่วยนับ"
                  value={formData.dbdInventoryGoodsUnitName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdInventoryGoodsUnitName", val);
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
                className="p-[12px] w-[100px] h-[40px] text-[16px]"
                onClick={() => {
                  popupRef.current?.closePopup();
                  handleChange("dbdInventoryGoodsUnitCode", "");
                  handleChange("dbdInventoryGoodsUnitName", "");
                }}
              />
              <Button
                text="บันทึก"
                className="p-[12px] w-[100px] h-[40px] text-[16px]"
                onClick={() => {
                  handleSave();
                }}
              />
            </div>
          </div>
        </div>
      </PopupDialog>

      <DataTable<IInventoryGoodsUnitMaster>
        header="รายการหน่วยนับสินค้าคงคลัง"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        showEdit
        showDelete
        addMode="function"
        addFunction={handleAdd}
        editMode="function"
        editFunction={handleEdit}
        deleteMode="function"
        scrollOffset={-300}
        deleteFunction={handleDelete}
        data={inventoryGoodsUnitMasterData}
        columns={[
          {
            header: "รหัสหน่วยนับ",
            key: "dbdInventoryGoodsUnitCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทหน่วยนับ",
            key: "dbdInventoryGoodsUnitName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "11rem",
          },
          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่สร้าง",
            key: "createDate",
            type: "datetime",
            class: "whitespace-nowrap",
            truncate: false,
            width: "12rem",
          },
          {
            header: "แก้ไขโดย",
            key: "updateByName",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่แก้ไข",
            key: "updateDate",
            type: "datetime",
            class: "whitespace-nowrap",
            truncate: false,
            width: "12rem",
          },
        ]}
        onPageChange={(newPage) => {
          const p = pagging;
          p.page = newPage;
          setPagging({ ...pagging, page: newPage });
          handleSearch(p);
        }}
        onSizeChange={(newSize) => {
          const p = pagging;
          p.page = 1;
          p.size = newSize;
          setPagging({ ...pagging, page: 1, size: newSize });
          handleSearch(p);
        }}
        totalItem={totalItem}
        totalPage={totalPage}
        page={pagging.page}
        itemsPerPage={pagging.size}
      />
    </>
  );
};
