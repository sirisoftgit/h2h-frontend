import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IInventoryGoodsTypeMaster,
  IInventoryGoodsTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  dbdInventoryGoodsTypeCode: string;
  dbdInventoryGoodsTypeName: string;
}

interface IErrorMessage {
  dbdInventoryGoodsTypeCode?: string;
  dbdInventoryGoodsTypeName?: string;
}

interface ISearchData {
  dbdInventoryGoodsTypeName?: string;
}

export const InventoryGoodsTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdInventoryGoodsTypeCode: "",
    dbdInventoryGoodsTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [searchText, setSearchText] = useState<ISearchData>({});
  const [currentSearchText, setCurrentSearchText] = useState<ISearchData>({});

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IInventoryGoodsTypeMaster>({
    createBy: 0,
    createDate: "",
    dbdInventoryGoodsTypeCode: "",
    dbdInventoryGoodsTypeName: "",
    inventoryGoodsTypeId: 0,
    isActive: false,
    isDelete: false,
    updateBy: 0,
    updateDate: "",
  });

  const [inventoryGoodsTypeMasterData, setInventoryGoodsTypeMasterData] =
    useState<IInventoryGoodsTypeMaster[]>([]);

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();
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
    MasterService.postGetSomeInventoryGoodsTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setInventoryGoodsTypeMasterData(res.data);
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
      dbdInventoryGoodsTypeCode: "",
      dbdInventoryGoodsTypeName: "",
    });
    popupRef.current?.openPopup();
  };

  const handleEdit = (data: IInventoryGoodsTypeMaster) => {
    setSubmited(false);
    setErrorMessage({})
    setMode("edit");
    setEditTarget(data);
    setFormData({
      dbdInventoryGoodsTypeCode: data.dbdInventoryGoodsTypeCode,
      dbdInventoryGoodsTypeName: data.dbdInventoryGoodsTypeName,
    });
    popupRef.current?.openPopup();
  };

  const handleDelete = (data: IInventoryGoodsTypeMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteInventoryGoodsTypeMaster(data.inventoryGoodsTypeId)
          .then(() => {
            handleSearch(pagging);
            success({ title: "ลบข้อมูลสำเร็จ" });
            hideLoading();
          })
          .catch((err) => {
            error({ title: err.error });
            hideLoading();
          });
      },
      onClose: () => { },
    });
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSave = () => {
    setSubmited(true);

    if (!formData.dbdInventoryGoodsTypeCode || !formData.dbdInventoryGoodsTypeName) {
      return;
    }

    const payload: IInventoryGoodsTypeMasterPayload = {
      dbdInventoryGoodsTypeCode: "",
      dbdInventoryGoodsTypeName: "",
      inventoryGoodsTypeId: 0,
      isActive: false,
    };

    showLoading();

    if (mode === "add") {
      payload.dbdInventoryGoodsTypeCode = formData.dbdInventoryGoodsTypeCode;
      payload.dbdInventoryGoodsTypeName = formData.dbdInventoryGoodsTypeName;

      MasterService.postInventoryGoodsTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
          success({ title: "บันทึกข้อมูลสำเร็จ" });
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
      payload.inventoryGoodsTypeId = editTarget.inventoryGoodsTypeId;
      payload.isActive = editTarget.isActive;
      payload.dbdInventoryGoodsTypeCode = formData.dbdInventoryGoodsTypeCode;
      payload.dbdInventoryGoodsTypeName = formData.dbdInventoryGoodsTypeName;

      MasterService.putInventoryGoodsTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
          success({ title: "บันทึกข้อมูลสำเร็จ" });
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

  const handleSearchClear = () => {
    setSearchText({
      dbdInventoryGoodsTypeName: undefined,
    });
    setCurrentSearchText({
      dbdInventoryGoodsTypeName: undefined,
    });
    const p = { ...pagging, page: 1 };
    setPagging(p);
    handleGetData(p);
  };

  const handleSearch = (pagging: IPaggingSearch, searchText?: ISearchData) => {
    setPagging(pagging);
    if (searchText) setCurrentSearchText(searchText);
    handleGetData({ ...pagging, filter: searchText ? searchText : currentSearchText });
  };

  const handleReset = () => {
    setSearchText({});
  };

  return (
    <>
      <div className="flex   ">
        <div className="w-full">
          <BaseForm label="ประเภทสินค้าคงคลัง">
            <InputText
              placeholder="ประเภทสินค้าคงคลัง"
              value={searchText.dbdInventoryGoodsTypeName}
              maxLength={50}
              onChange={(val: string) => {
                setSearchText({ dbdInventoryGoodsTypeName: val });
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
          mode === "add" ? "เพิ่มประเภทสินค้าคงคลัง" : "แก้ไขประเภทสินค้าคงคลัง"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทสินค้าคงคลัง" required={true}>
                <InputText
                  placeholder="รหัสประเภทสินค้าคงคลัง"
                  value={formData.dbdInventoryGoodsTypeCode}
                  maxLength={3}
                  onChange={(val: string) => {
                    handleChange("dbdInventoryGoodsTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdInventoryGoodsTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทสินค้าคงคลัง" required>
                <InputText
                  placeholder="ประเภทสินค้าคงคลัง"
                  value={formData.dbdInventoryGoodsTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdInventoryGoodsTypeName", val);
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
                  handleChange("dbdInventoryGoodsTypeCode", "");
                  handleChange("dbdInventoryGoodsTypeName", "");
                }}
              />
              <Button
                text="บันทึก"
                className="p-[12px] text-[16px]  min-w-[100px]"
                onClick={() => {
                  handleSave();
                }}
              />
            </div>
          </div>
        </div>
      </PopupDialog>

      <DataTable
        header="รายการประเภทสินค้าคงคลัง"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        showEdit
        showDelete
        addMode="function"
        addFunction={handleAdd}
        scrollOffset={-300}
        editMode="function"
        editFunction={handleEdit}
        deleteMode="function"
        deleteFunction={handleDelete}
        data={inventoryGoodsTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทสินค้าคงคลัง",
            key: "dbdInventoryGoodsTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทสินค้าคงคลัง",
            key: "dbdInventoryGoodsTypeName",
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
