import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IClaimSpecificDebtorMaster,
  IClaimSpecificDebtorMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  dbdClaimSpecificDebtorCode: string;
  dbdClaimSpecificDebtorName: string;
}

interface IErrorMessage {
  dbdClaimSpecificDebtorCode?: string;
  dbdClaimSpecificDebtorName?: string;
}

interface ISearchData {
  dbdClaimSpecificDebtorName?: string;
}

export const ClaimSpecificDebtorMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbdClaimSpecificDebtorCode: "",
    dbdClaimSpecificDebtorName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [searchText, setSearchText] = useState<ISearchData>({});

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IClaimSpecificDebtorMaster>({
    createBy: 0,
    createDate: "",
    isActive: false,
    isDelete: false,
    claimSpecificDebtorId: 0,
    updateBy: 0,
    dbdClaimSpecificDebtorCode: "",
    dbdClaimSpecificDebtorName: "",
    updateDate: "",
  });

  const [claimSpecificDebtorMasterData, setClaimSpecificDebtorMasterData] =
    useState<IClaimSpecificDebtorMaster[]>([]);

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
    MasterService.postGetSomeClaimSpecificDebtorMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setClaimSpecificDebtorMasterData(res.data);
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
      dbdClaimSpecificDebtorCode: "",
      dbdClaimSpecificDebtorName: "",
    });
    popupRef.current?.openPopup();
  };

  const handleEdit = (data: IClaimSpecificDebtorMaster) => {
    setSubmited(false);
    setErrorMessage({})
    setMode("edit");
    setEditTarget(data);
    setFormData({
      dbdClaimSpecificDebtorCode: data.dbdClaimSpecificDebtorCode,
      dbdClaimSpecificDebtorName: data.dbdClaimSpecificDebtorName,
    });
    popupRef.current?.openPopup();
  };

  const handleDelete = (data: IClaimSpecificDebtorMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteClaimSpecificDebtorMasterById(
          data.claimSpecificDebtorId
        )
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

    if (!formData.dbdClaimSpecificDebtorCode || !formData.dbdClaimSpecificDebtorName) {
      return;
    }

    const payload: IClaimSpecificDebtorMasterPayload = {
      claimSpecificDebtorId: 0,
      dbdClaimSpecificDebtorCode: "",
      dbdClaimSpecificDebtorName: "",
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdClaimSpecificDebtorCode = formData.dbdClaimSpecificDebtorCode;
      payload.dbdClaimSpecificDebtorName = formData.dbdClaimSpecificDebtorName;

      MasterService.postClaimSpecificDebtorMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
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
      payload.claimSpecificDebtorId = editTarget.claimSpecificDebtorId;
      payload.isActive = editTarget.isActive;
      payload.dbdClaimSpecificDebtorCode = formData.dbdClaimSpecificDebtorCode;
      payload.dbdClaimSpecificDebtorName = formData.dbdClaimSpecificDebtorName;

      MasterService.putClaimSpecificDebtorMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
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
      dbdClaimSpecificDebtorName: undefined,
    });
  };

  const handleSearch = (pagging: IPaggingSearch) => {
    setPagging(pagging);
    handleGetData({ ...pagging, filter: searchText });
  };

  return (
    <>
      {/* {false && <>
        <div className="flex   ">
          <div className="w-full">
            <BaseForm label="เอกสารสิทธิเรียกร้อง">
              <InputText
                placeholder="เอกสารสิทธิเรียกร้อง"
                value={searchText.dbdClaimSpecificDebtorName}
                maxLength={50}
                onChange={(val: string) => {
                  setSearchText({ dbdClaimSpecificDebtorName: val });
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
                  handleSearch(pagging);
                }}
              />
            </div>
          </div>
        </BaseForm>
      </>} */}

      <PopupDialog
        header={
          mode === "add" ? "เพิ่มเอกสารสิทธิเรียกร้อง" : "แก้ไขเอกสารสิทธิเรียกร้อง"
        }
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทเอกสารสิทธิเรียกร้อง" required>
                <InputText
                  placeholder="รหัสประเภทเอกสารสิทธิเรียกร้อง"
                  value={formData.dbdClaimSpecificDebtorCode}
                  maxLength={1}
                  onChange={(val: string) => {
                    handleChange("dbdClaimSpecificDebtorCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdClaimSpecificDebtorCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ประเภทเอกสารสิทธิเรียกร้อง" required>
                <InputText
                  placeholder="ประเภทเอกสารสิทธิเรียกร้อง"
                  value={formData.dbdClaimSpecificDebtorName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdClaimSpecificDebtorName", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdClaimSpecificDebtorName}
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
                  handleChange("dbdClaimSpecificDebtorCode", "");
                  handleChange("dbdClaimSpecificDebtorName", "");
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
        header="รายการประเภทเอกสารสิทธิเรียกร้อง"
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
        deleteFunction={handleDelete}
        data={claimSpecificDebtorMasterData}
        columns={[
          {
            header: "รหัสประเภทเอกสารสิทธิเรียกร้อง",
            key: "dbdClaimSpecificDebtorCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทเอกสารสิทธิเรียกร้อง",
            key: "dbdClaimSpecificDebtorName",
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
