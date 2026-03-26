import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  ICarDocumentTypeMaster,
  ICarDocumentTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  cbsCarDocumentTypeCode: string;
  cbsCarDocumentTypeName: string;
  dbdCarDocumentTypeCode: string;
  dbdCarDocumentTypeName: string;
}

interface IErrorMessage {
  cbsCarDocumentTypeCode?: string;
  cbsCarDocumentTypeName?: string;
  dbdCarDocumentTypeCode?: string;
  dbdCarDocumentTypeName?: string;
}

export const CarDocumentTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsCarDocumentTypeCode: "",
    cbsCarDocumentTypeName: "",
    dbdCarDocumentTypeCode: "",
    dbdCarDocumentTypeName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [searchText, setSearchText] = useState<string>("");



  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<ICarDocumentTypeMaster>({
    createBy: 0,
    createDate: "",
    cbsCarDocumentTypeCode: "",
    cbsCarDocumentTypeName: "",
    dbdCarDocumentTypeCode: "",
    dbdCarDocumentTypeName: "",
    isActive: false,
    isDelete: false,
    carDocumentTypeId: 0,
    updateBy: 0,
    updateDate: "",
  });

  const [carDocumentTypeMasterData, setCarDocumentTypeMasterData] = useState<
    ICarDocumentTypeMaster[]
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
    MasterService.postGetSomeCarDocumentTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setCarDocumentTypeMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        hideLoading();
      })
      .finally(() => { });
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSave = () => {
    setSubmited(true);
    if (!formData.dbdCarDocumentTypeCode || !formData.dbdCarDocumentTypeName) {
      return
    }
    const payload: ICarDocumentTypeMasterPayload = {
      carDocumentTypeId: 0,
      cbsCarDocumentTypeCode: "",
      cbsCarDocumentTypeName: "",
      dbdCarDocumentTypeCode: "",
      dbdCarDocumentTypeName: "",
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.cbsCarDocumentTypeName = formData.cbsCarDocumentTypeName;
      payload.cbsCarDocumentTypeCode = formData.cbsCarDocumentTypeCode;
      payload.dbdCarDocumentTypeName = formData.dbdCarDocumentTypeName;
      payload.dbdCarDocumentTypeCode = formData.dbdCarDocumentTypeCode;

      MasterService.postCarDocumentTypeMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          hideLoading();
          popupRef.current?.closePopup();
          handleGetData(pagging);
        })
        .catch(err => {
          if (err.status !== 409) {
            error({ title: err.error })
          }
          setErrorMessage({ ...err.message })
          hideLoading()
        })
        .finally(() => { });
    } else {
      payload.carDocumentTypeId = editTarget.carDocumentTypeId;
      payload.isActive = editTarget.isActive;
      payload.cbsCarDocumentTypeName = formData.cbsCarDocumentTypeName;
      payload.cbsCarDocumentTypeCode = formData.cbsCarDocumentTypeCode;
      payload.dbdCarDocumentTypeName = formData.dbdCarDocumentTypeName;
      payload.dbdCarDocumentTypeCode = formData.dbdCarDocumentTypeCode;

      MasterService.putCarDocumentTypeMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          popupRef.current?.closePopup();
          hideLoading();
          handleGetData(pagging);

        })
        .catch(err => {
          if (err.status !== 409) {
            error({ title: err.error })
          }
          setErrorMessage({ ...err.message })
          hideLoading()
        })
        .finally(() => { });
    }
  };

  const handleAdd = () => {
    setSubmited(false)
    setFormData({
      cbsCarDocumentTypeCode: "",
      cbsCarDocumentTypeName: "",
      dbdCarDocumentTypeCode: "",
      dbdCarDocumentTypeName: "",

    })
    setErrorMessage({})
    setMode("add");
    //getDropdown
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: ICarDocumentTypeMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      cbsCarDocumentTypeCode: data.cbsCarDocumentTypeCode,
      cbsCarDocumentTypeName: data.cbsCarDocumentTypeName,
      dbdCarDocumentTypeCode: data.dbdCarDocumentTypeCode,
      dbdCarDocumentTypeName: data.dbdCarDocumentTypeName,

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
        MasterService.deleteCarDocumentTypeMasterById(id)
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

  const handleSearch = (p: IPaggingSearch) => {
    const payload: IPaggingSearch = {
      ...p,
      filter: {
        dbdCarDocumentTypeName: searchText || undefined,
      },
    };
    setPagging(payload);
    handleGetData(payload);
  };

  return (
    <>
      {/* {false && <>
      <div className="flex   ">
        <div className="w-full">
          <BaseForm label="เอกสารประเภทรถยนต์">
            <InputText
              placeholder="เอกสารประเภทรถยนต์"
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
          <div className="w-[140px] h-[40px]">
            <Button
              text="ล้างการค้นหา"
              outline
              iconSrc={"/icons/cross.svg"}
              onClick={() => {
                setSearchText("");

              }}
              iconSize={13}
            />
          </div>

          <div className="w-[120px] h-[40px]">
            <Button
              text="ค้นหา"
              onClick={() => {
                handleSearch({ ...pagging, page: 1, sortBy: undefined, order: undefined });
              }}
            />
          </div>
        </div>
      </BaseForm>
      </>} */}

      <PopupDialog
        header={
          mode === "add" ? "เพิ่มประเภทเอกสารอ้างอิงรถยนต์" : "แก้ไขประเภทเอกสารอ้างอิงรถยนต์ "
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทเอกสารอ้างอิงรถยนต์" required>
                <InputText
                  placeholder="รหัสประเภทเอกสารอ้างอิงรถยนต์"
                  value={formData.dbdCarDocumentTypeCode}
                  maxLength={1}
                  onChange={(val: string) => {
                    handleChange("dbdCarDocumentTypeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdCarDocumentTypeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทเอกสารอ้างอิงรถยนต์" required>
                <InputText
                  placeholder="ประเภทเอกสารอ้างอิงรถยนต์ "
                  value={formData.dbdCarDocumentTypeName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdCarDocumentTypeName", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>
          </div>
          <div className="flex mt-6 space-x-4 mx-8 mb-4">
            <div className="ml-auto flex space-x-4 ">
              <Button
                text="ยกเลิก"
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="white"
                className="p-[12px] text-[16px]"
                onClick={() => {
                  popupRef.current?.closePopup();

                  handleChange("dbdCarDocumentTypeCode", "");
                  handleChange("dbdCarDocumentTypeName", "");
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
        header="รายการประเภทเอกสารอ้างอิงรถยนต์"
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
        deleteFunction={(data: ICarDocumentTypeMaster, index) => {
          handleDelete(data.carDocumentTypeId);
        }}
        data={carDocumentTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทเอกสารอ้างอิงรถยนต์",
            key: "dbdCarDocumentTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทเอกสารอ้างอิงรถยนต์",
            key: "dbdCarDocumentTypeName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "16rem",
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
