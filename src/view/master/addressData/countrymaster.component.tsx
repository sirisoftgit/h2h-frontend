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

interface IFormData {
  countryCode: string;
  countryEn: string;
  countryTh: string;
  nationalityEn: string;
  nationalityTh: string;
}
interface ISearchData {
  countryEn?: string;
  countryTh?: string;
}

export const CountryMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    countryCode: "",
    countryEn: "",
    countryTh: "",
    nationalityEn: "",
    nationalityTh: "",
  });
  const [search, setSearch] = useState<ISearchData>({})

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

  const [countryMasterData, setCountryMasterData] = useState<ICountryMaster[]>(
    []
  );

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
    MasterService.postGetSomeCountryMaster(pagging).then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setCountryMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearchClear = () => {
    setSearch({
      countryEn: undefined,
      countryTh: undefined,
    })
  }

  const { success, error } = useToast();

  const handleSave = () => {
    setSubmited(true);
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

          handleGetData(pagging);
          hideLoading();
          success({ title: "บันทึกสำเร็จ" });
          handleSearch(pagging);
        })
        .catch((err) => {
          hideLoading();
        })
        .finally(() => {});
    } else {
      payload.countryId = editTarget.countryId;
      payload.isActive = editTarget.isActive;
      payload.countryCode = formData.countryCode;
      payload.countryEn = formData.countryEn;
      payload.countryTh = formData.countryTh;
      payload.nationalityEn = formData.nationalityEn;
      payload.nationalityTh = formData.nationalityTh;

      MasterService.putCountryMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();

          handleGetData(pagging);
          hideLoading();
          success({ title: "แก้ไขสำเร็จ" });
        })
        .catch((err) => {
          hideLoading();

          handleSearch(pagging);
        })
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    showLoading();
    MasterService.deleteCountryMasterById(id)
      .then((res) => {
        handleGetData(pagging);
        hideLoading();
        success({ title: "ลบสำเร็จ" });
        handleSearch(pagging);
      })
      .catch((err) => {
        error({ title: err.error });
        hideLoading();
      })
      .finally(() => {});
  };

  const handleSearchChange = (key: keyof ISearchData, value: any) => {
    setSearch((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearch = (p: IPaggingSearch) => {
    const payload = {
      page: p.page,
      size: p.size,
    };
    setPagging(pagging);
    handleGetData({ ...pagging, filter: search });
    showLoading();
    MasterService.postGetSomeCountryMaster(payload)
      .then((res) => {
        setCountryMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        hideLoading();
        error({ title: err.error });
      });
  };
  return (
    <>
      <div className="flex   ">
        <div className="w-full">
          <BaseForm label="ชื่อประเทศภาษาไทย">
            <Dropdown
              data={countryMasterData}
              value={search.countryTh}
              onChange={(val, country) => {
                if (country) { handleSearchChange("countryTh", country.countryTh) }
                else { handleSearchChange("countryTh", undefined) }
              }
              }
              labelKey="countryTh"
              valueKey="countryId"
              placeholder="จังหวัด"
              onClear={() => { 
                  handleSearchChange("countryTh", undefined) 
                }
              }
            />
          </BaseForm>
        </div>

        <div className="w-full">
          <BaseForm label="ชื่อประเทศภาษาอังกฤษ">
            <Dropdown
              data={countryMasterData}
              value={search.countryEn}
              onChange={(val, country) => {
                if (country) { handleSearchChange("countryEn", country.countryEn) }
                else { handleSearchChange("countryEn", undefined) }
              }}
              labelKey="countryEn"
              valueKey="countryId"
              placeholder="จังหวัด"
              onClear={() => { 
                  handleSearchChange("countryEn", undefined) 
                }
              }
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
              onClick={handleSearchClear}
            />
          </div>

          <div className="w-[120px] h-[45px]">
            <Button text="ค้นหา" onClick={() => {
                const p = pagging;
                p.page = 1;
                p.sortBy = undefined;
                p.order = undefined
                handleSearch(p)
            }} />
          </div>
        </div>
      </BaseForm>

      <PopupDialog header="เพิ่มประเทศ" ref={popupRef} onClose={() => {}}>
        <div className="w-full">
          <div className="flex flex-wrap gap-4 mx-8">
            {/* BaseForm แรก */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสประเทศ/สัญชาติ" required={true}>
                <InputText
                  placeholder="ระบุรหัสประเทศ"
                  value={formData.countryCode ?? undefined}
                  maxLength={3}
                  onChange={(val: string) => handleChange("countryCode", val)}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            {/* BaseForm ที่สอง */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่อประเทศภาษาอังกฤษ" required={true}>
                <InputText
                  placeholder="ระบุชื่อประเทศภาษาอังกฤษ"
                  value={formData.countryEn}
                  maxLength={11}
                  onChange={(val: string) => handleChange("countryEn", val)}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            {/* BaseForm ที่สาม */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่อประเทศภาษาไทย" required={true}>
                <InputText
                  placeholder="ระบุชื่อประเทศภาษาไทย"
                  value={formData.countryTh}
                  maxLength={11}
                  onChange={(val: string) => handleChange("countryTh", val)}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            {/* BaseForm ที่สี่ */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="สัญชาติภาษาไทย">
                <InputText
                  placeholder="สัญชาติภาษาไทย"
                  value={formData.nationalityTh ?? undefined}
                  maxLength={3}
                  onChange={(val: string) => handleChange("nationalityTh", val)}
                />
              </BaseForm>
            </div>

            {/* BaseForm ที่ห้า */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="สัญชาติภาษาอังกฤษ">
                <InputText
                  placeholder="สัญชาติภาษาอังกฤษ"
                  value={formData.nationalityEn ?? undefined}
                  maxLength={3}
                  onChange={(val: string) => handleChange("nationalityEn", val)}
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
                className="p-[12px] text-[16px]"
                onClick={() => handleSave()}
              />
            </div>
          </div>
        </div>
      </PopupDialog>

      <DataTable
        header="รายการประเทศและสัญชาติ"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        showEdit
        showDelete
        addMode="function"
        addFunction={() => {
          setSubmited(false);
          setMode("add");
          popupRef.current?.openPopup();
        }}
        editMode="function"
        editFunction={(data: ICountryMaster, index) => {
          setSubmited(false);
          setMode("edit");
          setEditTarget(data);
          setFormData({
            countryCode: data.countryCode,
            countryEn: data.countryEn,
            countryTh: data.countryTh,
            nationalityEn: data.nationalityEn,
            nationalityTh: data.nationalityTh,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: ICountryMaster, index) => {
          handleDelete(data.countryId);
        }}
        data={countryMasterData}
        columns={[
          {
            header: "รหัสประเทศ",
            key: "countryCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อประเทศภาษาอังกฤษ",
            key: "countryEn",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อประเทศภาษาไทย",
            key: "countryTh",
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

          handleSearch(p);
        }}
        onSort={(sortKey, sortMode) => {
          setPagging({
            ...pagging,
            sortBy: sortMode ? sortKey : undefined,
            order: sortMode,
          });
          handleSearch({
            ...pagging,
            sortBy: sortMode ? sortKey : undefined,
            order: sortMode,
          });
        }}
        totalItem={totalItem}
        page={pagging.page}
        itemsPerPage={pagging.size}
        totalPage={totalPage}
      />
    </>
  );
};
