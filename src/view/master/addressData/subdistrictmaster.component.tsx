import { useEffect, useRef, useState } from "react";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import {
  IDistrictMaster,
  IProvinceMaster,
  ISubDistrictMaster,
  ISubDistrictMasterPayload,
} from "../../../model/master/masterdata.model";
import { useLoading } from "../../../component/ui/loading.component";
import { IPaggingSearch } from "../../../model/common.model";
import MasterService from "../../../service/master.service";
import { useToast } from "../../../component/ui/toastnotify.component";
import DataTable from "../../../component/ui/datatable.component";
import { Button } from "../../../component/ui/button.component";
import { COLORS } from "../../../const/color.const";
import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import Dropdown from "../../../component/ui/dropdown.component";
import { useDialog } from "../../../component/ui/dialog.component";
import AddressService from "../../../service/address.service";

interface IFormData {
  dbdSubDistrictCode: string;
  dbdSubDistrictName: string;
  postalCode: string;
  districtId?: number;
  provinceId?: number;
}

interface IErrorMessage {
  dbdSubDistrictCode?: string;
  dbdSubDistrictName?: string;
  postalCode?: string;
  districtId?: string;
  provinceId?: string;
}

interface ISearchData {
  districtId?: number;
  subDistrictId?: number;
  provinceId?: number;
}

export const SubDistrictMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);

  const [formData, setFormData] = useState<IFormData>({
    dbdSubDistrictCode: "",
    dbdSubDistrictName: "",
    postalCode: "",
    districtId: undefined,
    provinceId: undefined,
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<ISubDistrictMaster>({
    subDistrictId: 0,
    districtId: 0,
    dbdSubDistrictCode: "",
    dbdSubDistrictName: "",
    postalCode: "",
    provinceName: "",
    districtName: "",
    districtMaster: {
      districtId: 0,
      provinceId: 0,
      dbdDistrictCode: "",
      dbdDistrictName: "",
      isActive: false,
      isDelete: false,
      createBy: 0,
      createDate: "",
      updateBy: 0,
      updateDate: "",
      provinceMaster: {
        createBy: 0,
        createDate: "",
        dbdProvinceCode: "",
        dbdProvinceName: "",
        districtMaster: [],
        isActive: false,
        isDelete: false,
        provinceId: 0,
        updateBy: 0,
        updateDate: ""
      },
      subDistrictMaster: []
    },
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [subdistrictMasterData, setSubdistrictMasterData] = useState<
    ISubDistrictMaster[]
  >([]);

  const [search, setSearch] = useState<ISearchData>({});
  const [currnetSearch, setCurrentSearch] = useState<ISearchData>({});

  const { success, error } = useToast();
  const { showLoading, hideLoading } = useLoading();
  const { openConfirmDialog } = useDialog();
  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);
  const [provinceDropDown, setProvinceDropDown] = useState<IProvinceMaster[]>(
    []
  );

  const [districtDropDownCreate, setDistrictDropDownCreateDropDown] = useState<
    IDistrictMaster[]
  >([]);

  const [districtDropDown, setDistrictDropDown] = useState<IDistrictMaster[]>(
    []
  );

  const [subDistrictDropDown, setSubDistrictDropDown] = useState<
    ISubDistrictMaster[]
  >([]);
  useEffect(() => {
    handleGetData(pagging);
    if (!districtDropDownCreate || districtDropDownCreate.length === 0) {
      handleChange("districtId", undefined);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [districtDropDownCreate]);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();

    MasterService.postGetSomeSubDistrictMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setSubdistrictMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error })
        hideLoading();
      })
    MasterService.getProvinceMaster()
      .then((res) => {
        setProvinceDropDown(res);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error })
        hideLoading();
      })

  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleAdd = () => {
    setSubmited(false);
    setFormData({
      dbdSubDistrictCode: "",
      dbdSubDistrictName: "",
      postalCode: "",
      districtId: undefined,
      provinceId: undefined,
    });
    setErrorMessage({})
    setMode("add");
    setDistrictDropDownCreateDropDown([])
    //getDropdown
    popupRef.current?.openPopup();
  };

  const handleEdit = (data: ISubDistrictMaster) => {
    setSubmited(false);
    setEditTarget(data);
    setFormData({
      dbdSubDistrictCode: data.dbdSubDistrictCode,
      dbdSubDistrictName: data.dbdSubDistrictName,
      postalCode: data.postalCode,
      districtId: data.districtId,
      provinceId: data.districtMaster.provinceMaster.provinceId,
    });
    setErrorMessage({})
    setMode("edit");
    showLoading();
    MasterService.getSubDistrictMasterEditDropdown(data.subDistrictId)
      .then((res) => {
        setDistrictDropDownCreateDropDown(res.districts);
        hideLoading();
      })
      .catch((err) => {
        hideLoading();
        error({ title: err.error });
      });
    popupRef.current?.openPopup();
  };

  const handleDelete = (data: ISubDistrictMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteSubDistrictMasterById(data.subDistrictId)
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
  const handleSave = () => {
    setSubmited(true);
    if (!formData.provinceId || !formData.districtId || !formData.dbdSubDistrictCode || !formData.dbdSubDistrictName || !formData.postalCode) {
      return;
    }

    const payload: ISubDistrictMasterPayload = {
      subDistrictId: 0,
      districtId: 0,
      dbdSubDistrictCode: "",
      dbdSubDistrictName: "",
      postalCode: "",
      isActive: false,
      districtMaster: null,
      provinceName: "",
      districtName: "",
    };

    showLoading();
    if (mode === "add") {
      payload.dbdSubDistrictCode = formData.dbdSubDistrictCode;
      payload.dbdSubDistrictName = formData.dbdSubDistrictName;
      payload.postalCode = formData.postalCode;
      payload.districtId = formData.districtId;
      payload.provinceName = "";

      MasterService.postSubDistrictMaster(payload)
        .then((res) => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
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
    } else {
      payload.subDistrictId = editTarget.subDistrictId;
      payload.isActive = editTarget.isActive;
      payload.dbdSubDistrictCode = formData.dbdSubDistrictCode;
      payload.dbdSubDistrictName = formData.dbdSubDistrictName;
      payload.postalCode = formData.postalCode;
      payload.districtId = formData.districtId;

      MasterService.putSubDistrictMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
          hideLoading();
          success({ title: "บันทึกข้อมูลสำเร็จ" });
        })
        .catch((err) => {
          hideLoading();
          if (err.status !== 409) {
            error({ title: err.error })
          }
          setErrorMessage({ ...err.message })
        })
        .finally(() => { });
    }
  };

  const handleSearch = (pagging: IPaggingSearch, search?: ISearchData) => {
    if (search) {
      setCurrentSearch(search)
    }
    setPagging({ ...pagging });
    handleGetData({ ...pagging, filter: search ? search : currnetSearch });
  };

  const handleSearchChange = (key: keyof ISearchData, value: any) => {
    setSearch((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearchClear = () => {
    setSearch({
      subDistrictId: undefined,
      districtId: undefined,
      provinceId: undefined,
    });
    setCurrentSearch({
      subDistrictId: undefined,
      districtId: undefined,
      provinceId: undefined,
    })
    const p = { ...pagging, page: 1 };
    setPagging(p);
    handleGetData(p);
  };


  const handleReset = () => {
    setSearch({});
  };

  return (
    <>
      <div className="flex">
        <div className="w-full grid grid-cols-2 gap-4">
          <BaseForm label="จังหวัด">
            <Dropdown
              data={provinceDropDown}
              value={search.provinceId ?? undefined}
              onChange={(val, data) => {
                if (data) {
                  handleSearchChange("provinceId", data.provinceId);
                  if (data.provinceId !== search.provinceId) {
                    handleSearchChange("districtId", undefined)
                    handleSearchChange("subDistrictId", undefined)
                  }
                } else {
                  handleSearchChange("provinceId", undefined);
                  handleSearchChange("districtId", undefined)
                  handleSearchChange("subDistrictId", undefined)
                }
              }}
              labelKey="dbdProvinceName"
              valueKey="provinceId"
              placeholder="จังหวัด"
              onClear={() => {
                handleSearchChange("provinceId", undefined)
                handleSearchChange("districtId", undefined)
                handleSearchChange("subDistrictId", undefined)
              }}
              onOpen={() => {
                AddressService.getProvinceMaster().then(res => {
                  setProvinceDropDown(res)
                }).catch(err => {
                  error({ title: err.error })
                })
              }}
            />
          </BaseForm>

          <BaseForm label="อำเภอ/เขต">
            <Dropdown
              data={districtDropDown}
              value={search.districtId ?? undefined}
              onChange={(val, data) => {
                if (data) {
                  handleSearchChange("districtId", data.districtId);
                  if (data.districtId !== search.districtId) {
                    handleSearchChange("subDistrictId", undefined)
                  }
                } else {
                  handleSearchChange("districtId", undefined);
                  handleSearchChange("subDistrictId", undefined)
                }
              }}
              labelKey="dbdDistrictName"
              valueKey="districtId"
              placeholder="อำเภอ/เขต"
              onClear={() => {
                handleSearchChange("districtId", undefined)
                handleSearchChange("subDistrictId", undefined)
              }}
              onOpen={() => {
                if (!search.provinceId) { setDistrictDropDown([]) }
                else {
                  AddressService.getDistrictMasterByProvinceId(search.provinceId).then((res) => {
                    setDistrictDropDown(res.district)
                  }).catch((err) => {
                    error({ title: err.error })
                  })
                }
              }}
            />
          </BaseForm>

          <BaseForm label="ตำบล/แขวง">
            <Dropdown
              data={subDistrictDropDown}
              value={search.subDistrictId ?? undefined}
              onChange={(val, data) => {
                if (data) {
                  handleSearchChange("subDistrictId", data.subDistrictId);
                } else {
                  handleSearchChange("subDistrictId", undefined);
                }
              }}
              labelKey="dbdSubDistrictName"
              valueKey="subDistrictId"
              placeholder="ตำบล/แขวง"
              onClear={() => handleSearchChange("subDistrictId", undefined)}
              onOpen={() => {
                if (!search.districtId) { setSubDistrictDropDown([]) }
                else {
                  AddressService.getSubDistrictByDistrictId(search.districtId).then((res) => {
                    setSubDistrictDropDown(res.subDistricts)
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
          mode === "add" ? "เพิ่มตำบล/แขวงและรหัสไปรษณีย์" : "แก้ไขตำบล/แขวงและรหัสไปรษณีย์"
        }
        ref={popupRef}
        onClose={() => {
          handleChange("dbdSubDistrictCode", null);
          handleChange("dbdSubDistrictName", "");

        }}
      >
        <div className="w-full">
          <div className="flex flex-wrap gap-4 mx-8">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จังหวัด" required>
                <Dropdown
                  data={provinceDropDown}
                  value={formData.provinceId ?? undefined}
                  onChange={(val, data) => {
                    if (data) {
                      handleChange("provinceId", data.provinceId);
                      if (data.provinceId !== formData.provinceId) {
                        handleChange("districtId", undefined)
                        setDistrictDropDownCreateDropDown([])
                      }
                    } else {
                      handleChange("provinceId", undefined);
                      handleChange("districtId", undefined)
                      setDistrictDropDownCreateDropDown([])
                    }
                  }}
                  labelKey="dbdProvinceName"
                  valueKey="provinceId"
                  placeholder="จังหวัด"
                  onClear={() => {
                    handleChange("provinceId", undefined);
                    handleChange("districtId", undefined)
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="อำเภอ/เขต" required>
                <Dropdown
                  data={districtDropDownCreate}
                  value={formData.districtId ?? undefined}
                  onChange={(val, data) => {
                    if (data) {
                      handleChange("districtId", data.districtId);
                    } else {
                      handleChange("districtId", undefined);
                    }
                  }}
                  labelKey="dbdDistrictName"
                  valueKey="districtId"
                  placeholder="อำเภอ/เขต"
                  onClear={() => handleChange("districtId", undefined)}
                  required
                  submited={submited}
                  onOpen={
                    () => {
                      if (!formData.provinceId) { setDistrictDropDownCreateDropDown([]) }
                      else {
                        AddressService.getDistrictMasterByProvinceId(formData.provinceId).then((res) => {
                          setDistrictDropDownCreateDropDown(res.district)
                        }).catch((err) => {
                          error({ title: err.error })
                        })
                      }
                    }
                  }
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ตำบล/แขวง" required>
                <InputText
                  placeholder="ตำบล/แขวง"
                  value={formData.dbdSubDistrictName ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("dbdSubDistrictName", e)}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสตำบล/แขวงบน DBD" required>
                <InputText
                  placeholder="รหัสตำบล/แขวงบน DBD"
                  value={formData.dbdSubDistrictCode ?? undefined}
                  maxLength={2}
                  onChange={(e) => handleChange("dbdSubDistrictCode", e)}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.dbdSubDistrictCode}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสไปรษณีย์" required>
                <InputText
                  placeholder="รหัสไปรษณีย์"
                  value={formData.postalCode ?? undefined}
                  maxLength={5}
                  onChange={(e) => handleChange("postalCode", e)}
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
                  handleChange("dbdSubDistrictCode", null);
                  handleChange("dbdSubDistrictName", "");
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
        header="รายการตำบล/แขวงและรหัสไปรษณีย์"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        showEdit
        showDelete
        scrollOffset={-390}
        addMode="function"
        addFunction={handleAdd}
        editMode="function"
        editFunction={handleEdit}
        deleteMode="function"
        deleteFunction={handleDelete}
        data={subdistrictMasterData}
        columns={[
          {
            header: "จังหวัด",
            key: "provinceName",
            class: "whitespace-nowrap",
            truncate: true,
            sort: true,
            width: "5rem",
          },
          {
            header: "อำเภอ/เขต",
            key: "districtName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "6rem",
          },
          {
            header: "ตำบล/แขวง",
            key: "dbdSubDistrictName",
            class: "whitespace-nowrap",
            sort: true,
            truncate: true,
          },
          {
            header: "รหัสไปรษณีย์",
            key: "postalCode",
            class: "whitespace-nowrap",
          },
          {
            header: "รหัสตำบล/แขวงบน DBD",
            key: "dbdSubDistrictCode",
            class: "whitespace-nowrap",
          },
          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "6rem",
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
            width: "6rem",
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
          handleSearch(p);
        }}
        onSizeChange={(newSize) => {
          const p = pagging;
          p.page = 1;
          p.size = newSize;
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
