import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IProvinceMaster,
  IProvinceMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import Dropdown from "../../../component/ui/dropdown.component";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";
import AddressService from "../../../service/address.service";

interface IFormData {
  provinceId: number;
  dbdProvinceCode: string;
  dbdProvinceName: string;
}

interface IErrorMessage {
  provinceId?: string;
  dbdProvinceCode?: string;
  dbdProvinceName?: string;
}

interface ISearchData {
  provinceId?: number;
}

export const ProvinceMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    provinceId: 0,
    dbdProvinceCode: "",
    dbdProvinceName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [search, setSearch] = useState<ISearchData>({})
  const [currentSearch, setCurrentSearch] = useState<ISearchData>({})

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IProvinceMaster>({
    provinceId: 0,
    dbdProvinceCode: "",
    dbdProvinceName: "",
    districtMaster: [],
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [provinceMasterData, setProvinceMasterData] = useState<
    IProvinceMaster[]
  >([]);
  const [provinceDropdown, setProvinceDropdown] = useState<
    IProvinceMaster[]
  >([]);

  const handleSearchChange = (key: keyof ISearchData, value: any) => {
    setSearch((prev) => ({ ...prev, [key]: value }));
  };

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
    MasterService.postGetSomeProvinceMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setProvinceMasterData(res.data);

        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error })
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

  const handleSearchClear = () => {
    setSearch({
      provinceId: undefined,
    })
    setCurrentSearch({
      provinceId: undefined,
    })
    const p = { ...pagging, page: 1 };
    setPagging(p);
    handleGetData(p);
  }

  const handleAdd = () => {
    setSubmited(false)
    setFormData({
      provinceId: 0,
      dbdProvinceCode: "",
      dbdProvinceName: ""
    })
    setErrorMessage({})
    setMode("add");
    //getDropdown
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: IProvinceMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      provinceId: data.provinceId,
      dbdProvinceCode: data.dbdProvinceCode,
      dbdProvinceName: data.dbdProvinceName
    })
    setErrorMessage({})
    setMode("edit");

    popupRef.current?.openPopup();
  }

  const handleSave = () => {
    setSubmited(true);
    //validate start

    if (!formData.dbdProvinceCode || !formData.dbdProvinceName) {
      return;
    }

    //validate end

    const payload: IProvinceMasterPayload = {
      provinceId: 0,
      dbdProvinceCode: "",
      dbdProvinceName: "",
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdProvinceCode = formData.dbdProvinceCode;
      payload.dbdProvinceName = formData.dbdProvinceName;
      MasterService.postProvinceMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          success({ title: "บันทึกข้อมูลสำเร็จ" });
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
        });
    } else {
      payload.provinceId = editTarget.provinceId;
      payload.dbdProvinceCode = formData.dbdProvinceCode;
      payload.dbdProvinceName = formData.dbdProvinceName;
      MasterService.putProvinceMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          success({ title: "บันทึกข้อมูลสำเร็จ" });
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

  const handleDelete = (data: IProvinceMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteProvinceMasterById(data.provinceId)
          .then(() => {
            handleSearch(pagging)
            success({ title: "ลบข้อมูลสำเร็จ" })
            hideLoading()
          })
          .catch((err) => {
            error({ title: err.error })
            hideLoading();
          })
      },
      onClose: () => { }
    })
  };

  const handleSearch = (p: IPaggingSearch, search?: ISearchData) => {
    if (search) {
      setCurrentSearch(search)
    }
    console.log("search", search)
    setPagging(p);
    handleGetData({ ...p, filter: search ? search : currentSearch });
  };

  const handleReset = () => {
    setSearch({})
  }

  return (
    <>
      <div className="flex">
        <div className="w-full">
          <BaseForm label="จังหวัด">
            <Dropdown
              data={provinceDropdown}
              value={search.provinceId ?? undefined}
              onChange={(val, province) => {
                if (province) { handleSearchChange("provinceId", province.provinceId) }
                else { handleSearchChange("provinceId", undefined) }
              }
              }
              labelKey="dbdProvinceName"
              valueKey="provinceId"
              placeholder="จังหวัด"
              onClear={() => {
                handleSearchChange("provinceId", undefined)
              }
              }
              onOpen={() => {
                AddressService.getProvinceMaster().then(res => {
                  setProvinceDropdown(res)
                }).catch(err => {
                  error({ title: err.error })
                })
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
                handleSearch(p, search);
              }}
            />
          </div>
        </div>
      </BaseForm>

      <PopupDialog
        header={
          mode === "add" ? "เพิ่มจังหวัด" : "แก้ไขจังหวัด"
        }
        ref={popupRef}
        onClose={() => {
          handleChange("dbdProvinceCode", "");
          handleChange("dbdProvinceName", "");
        }}
      >
        <div className="w-full">
          <div className="flex  gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="จังหวัด" required={true}>
                <InputText
                  placeholder="จังหวัด"
                  value={formData.dbdProvinceName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdProvinceName", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>
            <div className="w-full">
              <BaseForm label="รหัสจังหวัดบน DBD" required={true}>
                <InputText
                  placeholder="รหัสจังหวัดบน DBD"
                  value={formData.dbdProvinceCode}
                  maxLength={2}
                  onChange={(val: string) => {
                    handleChange("dbdProvinceCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdProvinceCode}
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
                  handleChange("dbdProvinceCode", "");
                  handleChange("dbdProvinceName", "");
                }}
              />
              <Button
                text="บันทึก"
                className="p-[12px] text-[16px]  min-w-[100px]"
                onClick={handleSave}
              />
            </div>
          </div>
        </div>
      </PopupDialog>

      <DataTable
        header="รายการจังหวัด"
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
        data={provinceMasterData}
        columns={[
          {
            header: "จังหวัด",
            key: "dbdProvinceName",
            sort: true,
            class: "whitespace-nowrap",
          },
          {
            header: "รหัสจังหวัดบน DBD",
            key: "dbdProvinceCode",
            class: "whitespace-nowrap",
          },
          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "8rem",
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
            width: "8rem",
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

          // handleGetData(p);

          handleSearch(p);
        }}
        onSort={(sortKey, sortMode) => {
          handleSearch({
            ...pagging,
            sortBy: sortMode ? sortKey : undefined,
            order: sortMode,
          });
        }}
        page={pagging.page}
        itemsPerPage={pagging.size}
        totalItem={totalItem}
        totalPage={totalPage}
      />
    </>
  );
};
