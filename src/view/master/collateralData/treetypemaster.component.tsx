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
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  cbsTreeTypeCode: string;
  cbsTreeTypeName: string;
  dbdTreeTypeCode: string;
  dbdTreeTypeName: string;
}

interface IErrorMessage {
  cbsTreeTypeCode?: string;
  cbsTreeTypeName?: string;
  dbdTreeTypeCode?: string;
  dbdTreeTypeName?: string;
}

export const TreeTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsTreeTypeCode: "",
    cbsTreeTypeName: "",
    dbdTreeTypeCode: "",
    dbdTreeTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [searchText, setSearchText] = useState<{ dbdTreeTypeName?: string }>({});
  const [currentSearchText, setCurrentSearchText] = useState<{ dbdTreeTypeName?: string }>({});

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

  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);

  useEffect(() => {
    handleGetData(pagging);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    if(errorMessage[key]){
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSave = () => {
    setSubmited(true);
    if (!formData.dbdTreeTypeCode || !formData.dbdTreeTypeName) {
      return
    }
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
          success({ title: "บันทึกสำเร็จ" })
          hideLoading();
          popupRef.current?.closePopup();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
        })
        .catch(err => {
          error({ title: err.error })
          setErrorMessage({...err.message})
          hideLoading()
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
          success({ title: "แก้ไขข้อมูลสำเร็จ" })
          popupRef.current?.closePopup();
          hideLoading();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
        })
        .catch(err => {
          error({ title: err.error })
          setErrorMessage({...err.message})
          hideLoading()
        })
        .finally(() => { });
    }
  };

  const handleAdd = () => {
    setSubmited(false)
    setFormData({
      cbsTreeTypeCode: "",
      cbsTreeTypeName: "",
      dbdTreeTypeCode: "",
      dbdTreeTypeName: "",

    })
    setErrorMessage({})
    setMode("add");
    //getDropdown
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: ITreeTypeMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      cbsTreeTypeCode: data.cbsTreeTypeCode,
      cbsTreeTypeName: data.cbsTreeTypeName,
      dbdTreeTypeCode: data.dbdTreeTypeCode,
      dbdTreeTypeName: data.dbdTreeTypeName,

    })
    setErrorMessage({})
    setMode("edit");

    popupRef.current?.openPopup();
  }

  const handleDelete = (id: any) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteTreeTypeMasterById(id)
          .then(() => {
            success({ title: "ลบข้อมูลสำเร็จ" })
            handleGetData(pagging);
            hideLoading();
          })

          .catch(err => {
            error({ title: err.error })
            hideLoading()
          })
          .finally(() => { });
      },
      onClose: () => { },
    })
  }

  const handleSearch = (paging: IPaggingSearch, search?: { dbdTreeTypeName?: string }) => {
    if (search) {
      setCurrentSearchText(search)
    }

    setPagging({ ...pagging });

    showLoading();
    MasterService.postGetSomeTreeTypeMaster({
      ...paging,
      filter: search ? search : currentSearchText,
    })
      .then((res) => {
        setTreeTypeMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error });
        hideLoading();
      });

  };

  const handleReset = () => {
    setSearchText({});
  };

  return (
    <>
      <div className="flex   ">
        <div className="w-full">
          <BaseForm label="ประเภทพันธุ์ไม้">
            <InputText
              placeholder="ประเภทพันธุ์ไม้"
              value={searchText.dbdTreeTypeName}
              maxLength={50}
              onChange={(val: string) => {
                setSearchText({ dbdTreeTypeName: val });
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
              onClick={() => {
                setSearchText({ dbdTreeTypeName: "" })
                 const p = { ...pagging, page: 1 };
                  setPagging(p);
                  handleGetData(p);
              }}
              iconSize={13}
            />
          </div>

          <div className="w-[120px] h-[40px]">
            <Button
              text="ค้นหา"
              onClick={() => {
                handleSearch({ ...pagging }, searchText);
              }}
            />
          </div>
        </div>
      </BaseForm>

      <PopupDialog
        header={
          mode === "add" ? "เพิ่มประเภทพันธุ์ไม้" : "แก้ไขประเภทพันธุ์ไม้"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex  gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสชนิดพันธุ์ไม้" required>
                <InputText
                  placeholder="รหัสชนิดพันธุ์ไม้"
                  value={formData.dbdTreeTypeCode}
                  maxLength={4}
                  onChange={(val: string) => {
                    handleChange("dbdTreeTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdTreeTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชนิดพันธุ์ไม้" required>
                <InputText
                  placeholder="ชนิดพันธุ์ไม้"
                  value={formData.dbdTreeTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdTreeTypeName", val);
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
        header="รายการประเภทพันธุ์ไม้"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        showEdit
        showDelete
        addMode="function"
        addFunction={handleAdd}
        editMode="function"
        scrollOffset={-300}
        editFunction={handleEdit}
        deleteMode="function"
        deleteFunction={(data: ITreeTypeMaster, index) => {
          handleDelete(data.treeTypeId);
        }}
        data={treeTypeMasterData}
        columns={[
          {
            header: "รหัสชนิดพันธุ์ไม้",
            key: "dbdTreeTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชนิดพันธุ์ไม้",
            key: "dbdTreeTypeName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "14rem",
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
