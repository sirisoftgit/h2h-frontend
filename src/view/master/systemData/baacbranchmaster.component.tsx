import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IBaacBranchMaster,
  IBaacBranchMasterPayload,
  IBaacProvinceOfficeMaster,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import Dropdown from "../../../component/ui/dropdown.component";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  org48BranchCode: string;
  branchName: string;
  branchCode: string;
  baacProvinceOfficeId: number;
  baacBranchId: number;
}

interface IErrorMessage {
  org48BranchCode?: string;
  branchName?: string;
  branchCode?: string;
  baacProvinceOfficeId?: string;
  baacBranchId?: string;
}

export const BaacBranchMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    org48BranchCode: "",
    branchName: "",
    branchCode: "",
    baacProvinceOfficeId: 0,
    baacBranchId: 0,
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IBaacBranchMaster>({
    org48BranchCode: "",
    branchName: "",
    branchCode: "",
    baacBranchId: 0,
    baacProvinceOfficeId: 0,
    baacProvinceOfficeMaster: {},
    createBy: 0,
    createDate: "",
    isActive: false,
    isDelete: false,
    updateBy: 0,
    updateDate: "",
  });

  const [baacBranchMasterData, setBaacBranchMasterData] = useState<
    IBaacBranchMaster[]
  >([]);
  const [provinceOfficeList, setProvinceOfficeList] = useState<
    IBaacProvinceOfficeMaster[]
  >([]);

  const { showLoading, hideLoading } = useLoading();
  const [searchText, setSearchText] = useState<{ branchName?: string }>({});
  const [currentSearchText, setCurrentSearchText] = useState<{ branchName?: string }>({});

  const { openConfirmDialog } = useDialog();
  const { success, error } = useToast();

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
    MasterService.postGetSomeBaacBranchMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setBaacBranchMasterData(res.data);

        hideLoading();
      })
      .catch((err) => {
        hideLoading();
        error({ title: err.error });
      })
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleReset = () => {
    setSearchText({})
    setCurrentSearchText({})
    const p = { ...pagging, page: 1 };
    setPagging(p);
    handleGetData(p);
  };

  const handleSave = () => {
    setSubmited(true)

    if (!formData.org48BranchCode || !formData.branchCode || !formData.branchName || !formData.baacProvinceOfficeId) {
      return
    }

    showLoading();
    const payload: IBaacBranchMasterPayload = {
      baacBranchId: 0,
      org48BranchCode: "",
      branchCode: "",
      branchName: "",
      baacProvinceOfficeId: 0,
    };

    if (mode === "add") {
      payload.org48BranchCode = formData.org48BranchCode;
      payload.branchCode = formData.branchCode;
      payload.branchName = formData.branchName;
      payload.baacProvinceOfficeId = formData.baacProvinceOfficeId;

      MasterService.postBaacBranchMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          hideLoading();
          popupRef.current?.closePopup();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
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
      payload.baacBranchId = editTarget.baacBranchId;
      payload.baacProvinceOfficeId = editTarget.baacProvinceOfficeId;
      payload.org48BranchCode = formData.org48BranchCode;
      payload.branchCode = formData.branchCode;
      payload.branchName = formData.branchName;

      MasterService.putBaacBranchMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          hideLoading();
          popupRef.current?.closePopup();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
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
      org48BranchCode: "",
      branchName: "",
      branchCode: "",
      baacProvinceOfficeId: 0,
      baacBranchId: 0,
    })
    setErrorMessage({})
    setMode("add");
    //getDropdown
    showLoading();
    MasterService.getBaacProvinceMaster()
      .then((res) => {
        setProvinceOfficeList(res);
        hideLoading();
        popupRef.current?.openPopup();
      })
      .catch((err) => {
        error({ title: err.error })
        hideLoading();
      })
  }

  const handleEdit = (data: IBaacBranchMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      baacBranchId: data.baacBranchId,
      org48BranchCode: data.org48BranchCode,
      branchName: data.branchName,
      branchCode: data.branchCode,
      baacProvinceOfficeId: data.baacProvinceOfficeId,
    })
    setErrorMessage({})
    setMode("edit");
    MasterService.getBaacProvinceMaster()
      .then((res) => {
        setProvinceOfficeList(res);
        hideLoading();
        popupRef.current?.openPopup();
      })
      .catch((err) => {
        error({ title: err.error })
        hideLoading();
      })
  }

  const handleDelete = (id: any) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteBaacBranchMasterById(id)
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

  const handleSearch = (p: IPaggingSearch, search?: { branchName?: string }) => {
    if (search) {
      setCurrentSearchText(search)
    }
    setPagging({ ...p })

    // showLoading();

    handleGetData({ ...p, filter: search ? search : currentSearchText })
    // MasterService.postGetSomeBaacBranchMaster()
    //   .then((res) => {
    //     setBaacBranchMasterData(res.data);
    //     hideLoading();
    //   })
    //   .catch((err) => {
    //     error({ title: err.error })
    //     hideLoading()
    //   });
  };

  return (
    <>
      <div className="flex">
        <div className="w-full ml-4">
          <BaseForm label="ชื่อสาขา">
            <InputText
              placeholder="ชื่อสาขา"
              value={searchText.branchName}
              maxLength={50}
              onChange={(val) => {
                setSearchText({ branchName: val });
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
                handleReset();
              }}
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
                handleSearch({ ...p }, searchText);
              }}
            />
          </div>
        </div>
      </BaseForm>

      <PopupDialog header={
        mode === "add" ? "เพิ่มสาขา" : "แก้ไขสาขา"
      }
        ref={popupRef}
        onClose={() => {
          // handleChange("org48BranchCode", "");
          // handleChange("branchName", "");
          // handleChange("branchCode", "");
          // handleChange("baacProvinceOfficeId", 0);
        }}>
        <div className="w-full">
          <div className="flex flex-row- gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสองค์กรระดับสาขา" required={true}>
                <InputText
                  placeholder="รหัสองค์กรค์ระดับสาขา"
                  value={formData.org48BranchCode}
                  maxLength={9}
                  onChange={(val: string) => {
                    handleChange("org48BranchCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.org48BranchCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อสาขา" required={true}>
                <InputText
                  placeholder="ชื่อสาขา"
                  value={formData.branchName}
                  maxLength={100}
                  onChange={(val: string) => {
                    handleChange("branchName", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>
          </div>

          <div className="flex flex-row- gap-4 mx-8 mt-6">
            <div className="w-full">
              <BaseForm label="รหัสสาขา" required={true}>
                <InputText
                  placeholder="รหัสสาขา"
                  value={formData.branchCode}
                  maxLength={4}
                  onChange={(val: string) => {
                    handleChange("branchCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.branchCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="สนจ." required={true}>
                <Dropdown
                  placeholder="สนจ."
                  data={provinceOfficeList}
                  value={formData.baacProvinceOfficeId}
                  labelKey="provinceOfficeName"
                  valueKey="baacProvinceOfficeId"
                  onChange={(val) => {
                    handleChange("baacProvinceOfficeId", val);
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
                  handleChange("org48BranchCode", "");
                  handleChange("branchName", "");
                  handleChange("branchCode", "");
                  handleChange("baacProvinceOfficeId", 0);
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

      <DataTable<IBaacBranchMaster>
        header="รายการ สาขา"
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
        scrollOffset={-270}
        deleteFunction={(data: IBaacBranchMasterPayload, index) => {
          handleDelete(data.baacBranchId);
        }}
        data={baacBranchMasterData}
        columns={[
          {
            header: "รหัสองค์กรระดับสาขา",
            key: "org48BranchCode",
            class: "whitespace-nowrap",
            width: "15rem",
            truncate: true,
          },
          {
            header: "ชื่อสาขา",
            key: "branchName",
            class: "whitespace-nowrap",
            width: "10rem",
            truncate: true,
          },
          {
            header: "รหัสสาขา",
            key: "branchCode",
            class: "whitespace-nowrap",
            truncate: true,
          },
          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
            width: "8rem",
            truncate: true,
          },
          {
            header: "วันที่สร้าง",
            key: "createDate",
            type: "datetime",
            class: "whitespace-nowrap",
            width: "12rem",
            truncate: false,
          },
          {
            header: "แก้ไขโดย",
            key: "updateByName",
            class: "whitespace-nowrap",
            width: "8rem",
            truncate: true,
          },
          {
            header: "วันที่แก้ไข",
            key: "updateDate",
            type: "datetime",
            class: "whitespace-nowrap",
            width: "12rem",
            truncate: false,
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
        onSort={(sortKey, sortMode) => {
          handleSearch({
            ...pagging,
            sortBy: sortMode ? sortKey : undefined,
            order: sortMode,
          });
        }}
        totalItem={totalItem}
        totalPage={totalPage}
        page={pagging.page}
        itemsPerPage={pagging.size}
      />
    </>
  );
};
