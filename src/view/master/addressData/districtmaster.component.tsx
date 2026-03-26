import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IDistrictMaster,
  IDistrictMasterPayload,
  IProvinceMaster,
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
  districtId: number;
  dbdDistrictCode: string;
  dbdDistrictName: string;
  provinceId: number;
}
interface IErrorMessage {
  districtId?: string;
  dbdDistrictCode?: string;
  dbdDistrictName?: string;
  provinceId?: string;
}
interface ISearchData {
  provinceId?: number;
  districtId?: number;
}

export const DistrictMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    districtId: 0,
    dbdDistrictCode: "",
    dbdDistrictName: "",
    provinceId: 0,
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})
  const [search, setSearch] = useState<ISearchData>({})
  const [currentSearch, setCurrentSearch] = useState<ISearchData>({})

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IDistrictMaster>({
    districtId: 0,
    provinceId: 0,
    dbdDistrictCode: "",
    dbdDistrictName: "",
    provinceMaster: {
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
    },
    subDistrictMaster: [],
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [districtMasterData, setDistrictMasterData] = useState<
    IDistrictMaster[]
  >([]);

  const [provinceList, setProvinceList] = useState<IProvinceMaster[]>([]);

  const [provinceSearchDropdown, setProvinceSearchDropdown] = useState<
    IProvinceMaster[]
  >([]);
  const [districtSearchDropdown, setDistrictSearchDropdown] = useState<
    IDistrictMaster[]
  >([]);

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

    handleGetProvince();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    MasterService.postGetSomeDistrictMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setDistrictMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error })
        hideLoading();
      })
      .finally(() => { });
  };

  const handleGetProvince = () => {
    MasterService.getProvinceMaster()
      .then((res) => {
        setProvinceList(res);
      })
      .catch(() => { });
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
      districtId: undefined,
    })

    setCurrentSearch({
      provinceId: undefined,
      districtId: undefined,
    })
    const p = { ...pagging, page: 1 };
    setPagging(p);
    handleGetData(p);

  }

  const handleSave = () => {
    setSubmited(true);

    //validate start

    if (!formData.dbdDistrictCode || !formData.dbdDistrictName || !formData.provinceId) {
      return;
    }

    //validate end

    const payload: IDistrictMasterPayload = {
      dbdDistrictCode: "",
      dbdDistrictName: "",
      districtId: 0,
      provinceId: 0,
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbdDistrictCode = formData.dbdDistrictCode;
      payload.dbdDistrictName = formData.dbdDistrictName;
      payload.provinceId = formData.provinceId;

      MasterService.postDistrictMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          success({ title: "บันทึกข้อมูลสำเร็จ" })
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
      payload.districtId = editTarget.districtId;
      payload.provinceId = formData.provinceId;
      payload.dbdDistrictCode = formData.dbdDistrictCode;
      payload.dbdDistrictName = formData.dbdDistrictName;

      MasterService.putDistrictMaster(payload)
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
    }
  };

  const handleAdd = () => {
    setSubmited(false)
    setFormData({
      districtId: 0,
      dbdDistrictCode: "",
      dbdDistrictName: "",
      provinceId: 0
    })
    setErrorMessage({})
    setMode("add");
    //getDropdown
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: IDistrictMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      districtId: 0,
      dbdDistrictCode: data.dbdDistrictCode,
      dbdDistrictName: data.dbdDistrictName,
      provinceId: data.provinceId
    })
    setErrorMessage({})
    setMode("edit");

    popupRef.current?.openPopup();
  }

  const handleDelete = (data: IDistrictMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteDistrictMasterById(data.districtId)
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

  const handleSearchChange = (key: keyof ISearchData, value: any) => {
    setSearch((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearch = (p: IPaggingSearch, search?: ISearchData) => {
    if (search) {
      setCurrentSearch(search)
    }
    setPagging(p);
    handleGetData({ ...p, filter: search ? search : currentSearch });
  };

  const handleReset = () => {
    setSearch({})
  }

  return (
    <>
      <div className="flex">
        <div className="w-full flex gap-4">
          <BaseForm label="จังหวัด">
            <Dropdown
              data={provinceSearchDropdown}
              value={search.provinceId ?? undefined}
              onChange={(val, data) => {
                if (data) {
                  handleSearchChange("provinceId", data.provinceId);
                  if (data.provinceId !== search.provinceId) handleSearchChange("districtId", undefined)
                } else {
                  handleSearchChange("provinceId", undefined);
                  handleSearchChange("districtId", undefined)
                }
              }}
              labelKey="dbdProvinceName"
              valueKey="provinceId"
              placeholder="จังหวัด"
              onClear={() => {
                handleSearchChange("provinceId", undefined)
                handleSearchChange("districtId", undefined)
              }}
              onOpen={() => {
                AddressService.getProvinceMaster().then(res => {
                  setProvinceSearchDropdown(res)
                }).catch(err => {
                  error({ title: err.error })
                })
              }}
            />
          </BaseForm>

          <BaseForm label="อำเภอ/เขต">
            <Dropdown
              data={districtSearchDropdown}
              value={search.districtId ?? undefined}
              onChange={(val, data) => {
                if (data) {
                  handleSearchChange("districtId", data.districtId);
                } else {
                  handleSearchChange("districtId", undefined);
                }
              }}
              labelKey="dbdDistrictName"
              valueKey="districtId"
              placeholder="อำเภอ/เขต"
              onClear={() => handleSearchChange("districtId", undefined)}
              onOpen={() => {
                if (!search.provinceId) { setDistrictSearchDropdown([]) }
                else {
                  AddressService.getDistrictMasterByProvinceId(search.provinceId).then((res) => {
                    setDistrictSearchDropdown(res.district)
                  }).catch((err) => {
                    error({ title: err.error })
                  })
                }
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
          mode === "add" ? "เพิ่มอำเภอ/เขต" : "แก้ไขอำเภอ/เขต"
        }
        ref={popupRef}
        onClose={() => {
          handleChange("dbdDistrictCode", "");
          handleChange("dbdDistrictName", "");
        }}
      >
        <div className="w-full">
          <div className="flex flex-wrap  gap-4 mx-8">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จังหวัด" required={true}>
                <Dropdown
                  data={provinceList}
                  value={formData.provinceId ?? undefined}
                  onChange={(val, data) => {
                    if (data) {
                      handleChange("provinceId", data.provinceId);
                    } else {
                      handleChange("provinceId", undefined);
                    }
                  }}
                  labelKey="dbdProvinceName"
                  valueKey="provinceId"
                  placeholder="จังหวัด"
                  onClear={() => handleChange("provinceId", undefined)}
                  required
                  submited={submited}
                  onOpen={() => {
                    MasterService.getProvinceMaster()
                      .then((res) => {
                        setProvinceList(res);
                      })
                      .catch(() => { });
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="อำเภอ/เขต" required={true}>
                <InputText
                  placeholder="อำเภอ/เขต"
                  value={formData.dbdDistrictName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbdDistrictName", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสอำเภอ/เขตบน DBD" required={true}>
                <InputText
                  placeholder="รหัสอำเภอ/เขตบน DBD"
                  value={formData.dbdDistrictCode}
                  maxLength={2}
                  onChange={(val: string) => {
                    handleChange("dbdDistrictCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdDistrictCode}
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
                  handleChange("dbdDistrictCode", "");
                  handleChange("dbdDistrictName", "");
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
        header="รายการอำเภอ/เขต"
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
        data={districtMasterData}
        columns={[
          {
            header: "จังหวัด",
            key: "provinceName",
            class: "whitespace-nowrap",
            render: (data) => {
              return <p className="px-3">{data.provinceMaster.dbdProvinceName}</p>
            }
          },
          {
            header: "อำเภอ/เขต",
            key: "dbdDistrictName",
            sort: true,
            class: "whitespace-nowrap",
            truncate: true,
            width: "10rem",
          },
          {
            header: "รหัสอำเภอ/เขตบน DBD",
            key: "dbdDistrictCode",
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
