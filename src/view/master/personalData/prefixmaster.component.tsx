import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IPrefixMaster,
  IPrefixMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import Dropdown from "../../../component/ui/dropdown.component";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  cbsPrefixNameTh: string;
  cbsPrefixNameEn: string;
  dbdPrefixCode: string;
  dbdPrefixFullNameEn: string;
  dbdPrefixFullNameTh: string;
  dbdPrefixNameEn: string;
  dbdPrefixNameTh: string;
}

interface IErrorMessage {
  cbsPrefixNameTh?: string;
  cbsPrefixNameEn?: string;
  dbdPrefixCode?: string;
  dbdPrefixFullNameEn?: string;
  dbdPrefixFullNameTh?: string;
  dbdPrefixNameEn?: string;
  dbdPrefixNameTh?: string;
}

interface ISearchData {
  dbdPrefixNameTh?: string;
  dbdPrefixFullNameTh?: string;
}

interface ISearchDataById {
  prefixId?: number
}

export const PrefixMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsPrefixNameTh: "",
    cbsPrefixNameEn: "",
    dbdPrefixCode: "",
    dbdPrefixFullNameEn: "",
    dbdPrefixFullNameTh: "",
    dbdPrefixNameEn: "",
    dbdPrefixNameTh: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IPrefixMaster>({
    prefixId: 0,
    cbsPrefixNameTh: "",
    cbsPrefixNameEn: "",
    dbdPrefixCode: "",
    dbdPrefixFullNameEn: "",
    dbdPrefixFullNameTh: "",
    dbdPrefixNameEn: "",
    dbdPrefixNameTh: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [prefixMasterData, setPrefixMasterData] = useState<IPrefixMaster[]>([]);
  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();

  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);

  const [prefixDropdown, setPrefixDropdown] = useState<IPrefixMaster[]>([]);
  useEffect(() => {
    showLoading();
    MasterService.getPrefixMaster()
      .then((res) => {
        setPrefixDropdown(res);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error })
        hideLoading();
      });
    handleGetData(pagging);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    MasterService.postGetSomePrefixMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setPrefixMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        hideLoading();
        error({ title: err.error });
      });
  };

  const handleAdd = () => {
    setSubmited(false);
    setMode("add");
    setFormData({
      cbsPrefixNameTh: "",
      cbsPrefixNameEn: "",
      dbdPrefixCode: "",
      dbdPrefixFullNameEn: "",
      dbdPrefixFullNameTh: "",
      dbdPrefixNameEn: "",
      dbdPrefixNameTh: "",
    });
    setErrorMessage({})
    popupRef.current?.openPopup();
  };

  const handleEdit = (data: IPrefixMaster) => {
    setSubmited(false);
    setMode("edit");
    setEditTarget(data);
    setFormData({
      cbsPrefixNameEn: data.cbsPrefixNameEn,
      cbsPrefixNameTh: data.cbsPrefixNameTh,
      dbdPrefixCode: data.dbdPrefixCode,
      dbdPrefixFullNameEn: data.dbdPrefixFullNameEn,
      dbdPrefixFullNameTh: data.dbdPrefixFullNameTh,
      dbdPrefixNameEn: data.dbdPrefixNameEn,
      dbdPrefixNameTh: data.dbdPrefixNameTh,
    });
    setErrorMessage({})
    popupRef.current?.openPopup();
  };

  const handleDelete = (data: IPrefixMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deletePrefixMasterById(data.prefixId)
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
    if (!formData.dbdPrefixFullNameTh || !formData.dbdPrefixNameTh || !formData.dbdPrefixCode) {
      return
    }
    const payload: IPrefixMasterPayload = {
      cbsPrefixNameEn: "",
      cbsPrefixNameTh: "",
      dbdPrefixCode: "",
      dbdPrefixFullNameEn: "",
      dbdPrefixFullNameTh: "",
      dbdPrefixNameEn: "",
      dbdPrefixNameTh: "",
      isActive: false,
      prefixId: 0,
    };

    showLoading();
    if (mode === "add") {
      payload.cbsPrefixNameEn = formData.cbsPrefixNameEn;
      payload.cbsPrefixNameTh = formData.cbsPrefixNameTh;
      payload.dbdPrefixCode = formData.dbdPrefixCode;
      payload.dbdPrefixFullNameEn = formData.dbdPrefixFullNameEn;
      payload.dbdPrefixFullNameTh = formData.dbdPrefixFullNameTh;
      payload.dbdPrefixNameEn = formData.dbdPrefixNameEn;
      payload.dbdPrefixNameTh = formData.dbdPrefixNameTh;

      MasterService.postPrefixMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" });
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
      payload.prefixId = editTarget.prefixId;
      payload.isActive = editTarget.isActive;
      payload.cbsPrefixNameEn = formData.cbsPrefixNameEn;
      payload.cbsPrefixNameTh = formData.cbsPrefixNameTh;
      payload.dbdPrefixCode = formData.dbdPrefixCode;
      payload.dbdPrefixFullNameEn = formData.dbdPrefixFullNameEn;
      payload.dbdPrefixFullNameTh = formData.dbdPrefixFullNameTh;
      payload.dbdPrefixNameEn = formData.dbdPrefixNameEn;
      payload.dbdPrefixNameTh = formData.dbdPrefixNameTh;

      MasterService.putPrefixMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" });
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

  const [, setSearch] = useState<ISearchData>({});
  const [searchByID, setSearchByID] = useState<ISearchDataById>({});
  const [currentSearchByID, setCurrentSearchByID] = useState<ISearchDataById>({});

  const handleSearchClear = () => {
    setSearch({
      dbdPrefixNameTh: undefined,
      dbdPrefixFullNameTh: undefined,
    });
    setCurrentSearchByID({})
    setSearchByID({})
    const p = { ...pagging, page: 1 };
    setPagging(p);
    handleGetData(p);
  };

  const handleSearchChange = (key: keyof ISearchData, value: any) => {
    setSearch((prev) => ({ ...prev, [key]: value }));
  };
  const handleSearchByIdChange = (key: keyof ISearchDataById, value: any) => {
    setSearchByID((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearch = (pagging: IPaggingSearch, search?: ISearchDataById) => {
    if (search) {
      setCurrentSearchByID(search)
    }
    setPagging(pagging);
    handleGetData({ ...pagging, filter: search ? search : currentSearchByID });
  };

  const handleReset = () => {
    setSearch({});
  }

  return (
    <>
      <div className="flex">
        <div className="w-full flex gap-4">
          <BaseForm label="คำนำหน้า (ตัวย่อ)">
            <Dropdown
              data={prefixDropdown}
              value={searchByID.prefixId}
              onChange={(val, search) => {
                if (search) {
                  handleSearchChange("dbdPrefixNameTh", search.dbdPrefixNameTh);
                  handleSearchByIdChange("prefixId", search.prefixId);
                } else {
                  handleSearchChange("dbdPrefixNameTh", undefined);
                  handleSearchByIdChange("prefixId", undefined);
                }
              }}
              labelKey="dbdPrefixNameTh"
              valueKey="prefixId"
              placeholder="คำนำหน้า (ตัวย่อ)"
              onClear={() => {
                handleSearchChange("dbdPrefixNameTh", undefined)
                handleSearchByIdChange("prefixId", undefined)
              }
              }
              onOpen={() => {
                MasterService.getPrefixMaster()
                  .then((res) => {
                    setPrefixDropdown(res);
                  })
                  .catch((err) => {
                    error({ title: err.error })
                  });
              }}
            />
          </BaseForm>

          <BaseForm label="คำนำหน้า (เต็ม)">
            <Dropdown
              data={prefixDropdown}
              value={searchByID.prefixId}
              onChange={(val, search) => {
                if (search) {
                  handleSearchChange(
                    "dbdPrefixFullNameTh",
                    search.dbdPrefixFullNameTh
                  );
                  handleSearchByIdChange("prefixId", search.prefixId);
                } else {
                  handleSearchChange("dbdPrefixFullNameTh", undefined);
                  handleSearchByIdChange("prefixId", undefined);
                }
              }}
              labelKey="dbdPrefixFullNameTh"
              valueKey="prefixId"
              placeholder="คำนำหน้า (เต็ม)"
              onClear={() => {
                handleSearchChange("dbdPrefixFullNameTh", undefined);
                handleSearchByIdChange("prefixId", undefined);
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
                handleSearch(pagging, searchByID);
              }}
            />
          </div>
        </div>
      </BaseForm>

      <PopupDialog header={
        mode === "add" ? "เพิ่มคำนำหน้าชื่อ" : "แก้ไขคำนำหน้าชื่อ"
      } ref={popupRef} onClose={() => { }}>
        <div className="w-full">
          <div className="flex flex-wrap gap-4 mx-8">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสคำนำหน้า" required={true}>
                <InputText
                  placeholder="รหัสคำนำหน้า"
                  value={formData.dbdPrefixCode}
                  maxLength={3}
                  onChange={(val: string) => {
                    handleChange("dbdPrefixCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdPrefixCode}
                />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="คำนำหน้า (ตัวย่อ)" required={true}>
                <InputText
                  placeholder="คำนำหน้า (ตัวย่อ)"
                  value={formData.dbdPrefixNameTh}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdPrefixNameTh", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="คำนำหน้า (เต็ม)" required={true}>
                <InputText
                  placeholder="คำนำหน้า (เต็ม)"
                  value={formData.dbdPrefixFullNameTh}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdPrefixFullNameTh", val);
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
                className="p-[12px] text-[16px]"
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="white"
                onClick={() => {
                  popupRef.current?.closePopup();
                  handleChange("cbsPrefixNameEn", "");
                  handleChange("cbsPrefixNameTh", "");
                  handleChange("dbdPrefixCode", "");
                  handleChange("dbdPrefixFullNameEn", "");
                  handleChange("dbdPrefixFullNameTh", "");
                  handleChange("dbdPrefixNameEn", "");
                  handleChange("dbdPrefixNameTh", "");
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
        header="รายการคำนำหน้าชื่อ"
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
        data={prefixMasterData}
        scrollOffset={-300}
        columns={[
          {
            header: "รหัสคำนำหน้า",
            key: "dbdPrefixCode",
            sort: true,
            class: "whitespace-nowrap",
          },
          {
            header: "คำนำหน้า (ตัวย่อ)",
            key: "dbdPrefixNameTh",
            class: "whitespace-nowrap",
            truncate: true,
            width: "12rem",
          },
          {
            header: "คำนำหน้า (เต็ม)",
            key: "dbdPrefixFullNameTh",
            sort: true,
            class: "whitespace-nowrap",
            truncate: true,
            width: "12rem",
          },
          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "9rem",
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
            truncate: true,
            width: "9rem",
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
