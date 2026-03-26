import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  ICountryMaster,
  ICountryMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import Dropdown from "../../../component/ui/dropdown.component";
import { IPaggingSearch } from "../../../model/common.model";

import { useToast } from "../../../component/ui/toastnotify.component";

import { useLoading } from "../../../component/ui/loading.component";
import { useDialog } from "../../../component/ui/dialog.component";
import AddressService from "../../../service/address.service";

interface IFormData {
  countryId: number;
  countryCode: string;
  countryEn: string;
  countryTh: string;
  nationalityEn: string;
  nationalityTh: string;
}
interface IErrorMessage {
  countryId?: string;
  countryCode?: string;
  countryEn?: string;
  countryTh?: string;
  nationalityEn?: string;
  nationalityTh?: string;
}

interface ISearchData {
  countryId?: number
}

export const CountryMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    countryId: 0,
    countryCode: "",
    countryEn: "",
    countryTh: "",
    nationalityEn: "",
    nationalityTh: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [search, setSearch] = useState<ISearchData>({})
  const [currnetSearch, setCurrentSearch] = useState<ISearchData>({})

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<ICountryMaster>({
    countryId: 0,
    countryCode: "",
    countryEn: "",
    countryTh: "",
    nationalityEn: "",
    nationalityTh: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  // const isThai = (t: string) => /^[\u0E00-\u0E7F0-9\s]+$/.test(t);

  // const isEnglish = (t: string) => /^[A-Za-z0-9\s]+$/.test(t);


  const [countryMasterData, setCountryMasterData] = useState<ICountryMaster[]>(
    []
  );
  const [countryDropdown, setCountryDropdown] = useState<ICountryMaster[]>([]);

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
    MasterService.postGetSomeCountryMaster(pagging).then((res) => {
      setTotalPage(res.total_pages);
      setTotalItem(res.total);
      setCountryMasterData(res.data);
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
      countryId: undefined
    })
    setCurrentSearch({
      countryId: undefined
    })
    const p = { ...pagging, page: 1 };
    setPagging(p);
    handleGetData(p);
  }

  const handleSave = () => {
    setSubmited(true);
    //validate start

    if (!formData.countryCode || !formData.countryEn || !formData.countryTh || !formData.nationalityEn || !formData.nationalityTh) {
      return;
    }

    //validate end
    const payload: ICountryMasterPayload = {
      countryCode: "",
      countryEn: "",
      countryId: 0,
      countryTh: "",
      nationalityEn: "",
      nationalityTh: "",
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.countryCode = formData.countryCode;
      payload.countryEn = formData.countryEn;
      payload.countryTh = formData.countryTh;
      payload.nationalityEn = formData.nationalityEn;
      payload.nationalityTh = formData.nationalityTh;

      MasterService.postCountryMaster(payload)
        .then((res) => {
          popupRef.current?.closePopup();
          success({ title: "บันทึกข้อมูลสำเร็จ" });
          hideLoading();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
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
      payload.countryId = editTarget.countryId
      payload.countryCode = formData.countryCode;
      payload.countryEn = formData.countryEn;
      payload.countryTh = formData.countryTh;
      payload.nationalityEn = formData.nationalityEn;
      payload.nationalityTh = formData.nationalityTh;

      MasterService.putCountryMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          success({ title: "บันทึกข้อมูลสำเร็จ" });
          hideLoading();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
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

  const handleAdd = () => {
    setSubmited(false)
    setFormData({
      countryId: 0,
      countryCode: "",
      countryEn: "",
      countryTh: "",
      nationalityEn: "",
      nationalityTh: ""
    })
    setErrorMessage({})
    setMode("add");
    //getDropdown
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: ICountryMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      countryId: data.countryId,
      countryCode: data.countryCode,
      countryEn: data.countryEn,
      countryTh: data.countryTh,
      nationalityEn: data.nationalityEn,
      nationalityTh: data.nationalityTh
    })
    setErrorMessage({})
    setMode("edit");

    popupRef.current?.openPopup();
  }

  const handleDelete = (data: ICountryMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteCountryMasterById(data.countryId)
          .then(() => {
            handleSearch(pagging)
            success({ title: "ลบข้อมูลสำเร็จ" })
            hideLoading()
          })
          .catch((err) => {
            error({ title: err.error })
            hideLoading();
          }).finally(() => { })
      },
      onClose: () => { }
    })
  };

  const handleSearchChange = (key: keyof ISearchData, value: any) => {
    setSearch((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearch = (p: IPaggingSearch, search?: ISearchData) => {
    if (search) {
      setCurrentSearch(search)
    }
    setPagging(p);
    handleGetData({ ...p, filter: search ? search : currnetSearch });
  };

  const handleReset = () => {
    setSearch({})
  }

  return (
    <>
      <div className="flex">
        <div className="w-full flex gap-4">
          <BaseForm label="ชื่อประเทศภาษาไทย">
            <Dropdown
              data={countryDropdown}
              value={search.countryId}
              onChange={(val, country) => {
                if (country) { handleSearchChange("countryId", country.countryId) }
                else { handleSearchChange("countryId", undefined) }
              }
              }
              labelKey="countryTh"
              valueKey="countryId"
              placeholder="ชื่อประเทศภาษาไทย"
              onClear={() => {
                handleSearchChange("countryId", undefined)
              }
              }
              onOpen={() => {
                AddressService.getCountryMaster().then((res) => {
                  setCountryDropdown(res)
                }).catch(err => {
                  error({ title: err.error })
                })
              }}
            />
          </BaseForm>

          <BaseForm label="ชื่อประเทศภาษาอังกฤษ">
            <Dropdown
              data={countryDropdown}
              value={search.countryId}
              onChange={(val, country) => {
                if (country) { handleSearchChange("countryId", country.countryId) }
                else { handleSearchChange("countryId", undefined) }
              }}
              labelKey="countryEn"
              valueKey="countryId"
              placeholder="ชื่อประเทศภาษาอังกฤษ"
              onClear={() => {
                handleSearchChange("countryId", undefined)
              }
              }
              onOpen={() => {
                AddressService.getCountryMaster().then((res) => {
                  setCountryDropdown(res)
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
            <Button text="ค้นหา" onClick={() => {
              const p = pagging;
              p.page = 1;
              p.sortBy = undefined;
              p.order = undefined
              handleSearch(p, search)
            }} />
          </div>
        </div>
      </BaseForm>

      <PopupDialog
        header={
          mode === "add" ? "เพิ่มประเทศ" : "แก้ไขประเทศ"
        }
        ref={popupRef} onClose={() => {
          handleChange("countryCode", "");
          handleChange("countryEn", "");
          handleChange("countryTh", "");
          handleChange("nationalityEn", "");
          handleChange("nationalityTh", "");
        }}>
        <div className="w-full">
          <div className="flex flex-wrap gap-4 mx-8">
            {/* BaseForm แรก */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสประเทศ/สัญชาติ" required={true}>
                <InputText
                  placeholder="รหัสประเทศ/สัญชาติ"
                  value={formData.countryCode ?? undefined}
                  maxLength={2}
                  onChange={(val: string) => handleChange("countryCode", val)}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.countryCode}
                />
              </BaseForm>
            </div>

            {/* BaseForm ที่สอง */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่อประเทศภาษาไทย" required={true}>
                <InputText
                  placeholder="ชื่อประเทศภาษาไทย"
                  value={formData.countryTh}
                  maxLength={50}
                  onChange={(val: string) => handleChange("countryTh", val)}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>


            {/* BaseForm ที่สาม */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่อประเทศภาษาอังกฤษ" required={true}>
                <InputText
                  placeholder="ชื่อประเทศภาษาอังกฤษ"
                  value={formData.countryEn}
                  maxLength={50}
                  onChange={(val: string) => handleChange("countryEn", val)}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            {/* BaseForm ที่สี่ */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="สัญชาติภาษาไทย" required={true}>
                <InputText
                  placeholder="สัญชาติภาษาไทย"
                  value={formData.nationalityTh ?? undefined}
                  maxLength={50}
                  onChange={(val: string) => handleChange("nationalityTh", val)}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            {/* BaseForm ที่ห้า */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="สัญชาติภาษาอังกฤษ" required={true}>
                <InputText
                  placeholder="สัญชาติภาษาอังกฤษ"
                  value={formData.nationalityEn ?? undefined}
                  maxLength={50}
                  onChange={(val: string) => handleChange("nationalityEn", val)}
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
                  handleChange("countryCode", "");
                  handleChange("countryEn", "");
                  handleChange("countryTh", "");
                  handleChange("nationalityEn", "");
                  handleChange("nationalityTh", "");
                }}
              />
              <Button
                text="บันทึก"
                className="p-[12px] text-[16px]  min-w-[100px]"
                onClick={() => handleSave()}
              />
            </div>
          </div>
        </div>
      </PopupDialog>

      <DataTable
        header="รายการประเทศ"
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
        deleteFunction={handleDelete}
        data={countryMasterData}
        columns={[
          {
            header: "รหัสประเทศ/สัญชาติ",
            key: "countryCode",
            class: "whitespace-nowrap",
            truncate: true,
            width: "10rem",
          },
          {
            header: "ชื่อประเทศภาษาไทย",
            key: "countryTh",
            class: "whitespace-nowrap",
            truncate: true,
            width: "9rem",
          },
          {
            header: "ชื่อประเทศภาษาอังกฤษ",
            key: "countryEn",
            class: "whitespace-nowrap",
            truncate: true,
            width: "11rem",
          },
          {
            header: "สัญชาติภาษาไทย",
            key: "nationalityTh",
            class: "whitespace-nowrap",
            truncate: true,
            width: "8rem",
          },
          {
            header: "สัญชาติภาษาอังกฤษ",
            key: "nationalityEn",
            class: "whitespace-nowrap",
            truncate: true,
            width: "10rem",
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
