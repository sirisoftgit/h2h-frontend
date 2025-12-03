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

interface IFormData {
  districtId: number;
  dbaDistrictCode: string;
  dbaDistrictName: string;
  provinceId: number;
}
interface ISearchData {
  districtId?: number;
}

export const DistrictMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    districtId: 0,
    dbaDistrictCode: "",
    dbaDistrictName: "",
    provinceId: 0,
  });
  const [search, setSearch] = useState<ISearchData>({})

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IDistrictMaster>({
    districtId: 0,
    provinceId: 0,
    dbaDistrictCode: "",
    dbaDistrictName: "",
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
        hideLoading();
      })
      .finally(() => { });
  };

  const handleGetProvince = () => {
    MasterService.getProvinceMaster()

      .then((res) => {
        setProvinceList(res);
        hideLoading();
      })
      .catch(() => { });
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearchClear = () => {
    setSearch({
      districtId: undefined,
    })
  }

  const handleSave = () => {
    setSubmited(true);

    //validate start

    if(!formData.dbaDistrictCode || !formData.dbaDistrictName || !formData.provinceId){
      return;
    }

    //validate end

    const payload: IDistrictMasterPayload = {
      dbaDistrictCode: "",
      dbaDistrictName: "",
      districtId: 0,
      provinceId: 0,
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.dbaDistrictCode = formData.dbaDistrictCode;
      payload.dbaDistrictName = formData.dbaDistrictName;
      payload.provinceId = formData.provinceId;

      MasterService.postDistrictMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          success({ title: "เพิ่มข้อมูลสำเร็จ" })
          hideLoading();
          handleSearch(pagging);
        })
        .catch((err) => {
          error({ title: err.error })
          hideLoading();
          handleSearch(pagging);
        })
        .finally(() => { });
    } else {
      payload.districtId = editTarget.districtId;
      payload.provinceId = formData.provinceId;
      payload.dbaDistrictCode = formData.dbaDistrictCode;
      payload.dbaDistrictName = formData.dbaDistrictName;

      MasterService.putDistrictMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          success({ title: "บันทึกสำเร็จ" });
          hideLoading();
          handleSearch(pagging);
        })
        .catch((err) => {
          error({ title: err.error })
          hideLoading();
          handleSearch(pagging);
        });
    }
  };

  const handleAdd = () => {
    setSubmited(false)
    setFormData({
      districtId: 0,
      dbaDistrictCode: "",
      dbaDistrictName: "",
      provinceId: 0
    })
    setMode("add");
    //getDropdown
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: IDistrictMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      districtId: 0,
      dbaDistrictCode: data.dbaDistrictCode,
      dbaDistrictName: data.dbaDistrictName,
      provinceId: data.provinceId
    })
    setMode("edit");

    popupRef.current?.openPopup();
  }

  const handleDelete = (data: IDistrictMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ต้องการลบข้อมูลใช่หรือไม่ ?",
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

  const handleSearch = (p: IPaggingSearch) => {
    setPagging(pagging);
    handleGetData({ ...pagging, filter: search });
  };

  return (
    <>
      <div className="flex   ">
        <div className="w-full">
          <BaseForm label="อำเภอ/เขต">
            <Dropdown
              data={districtMasterData}
              placeholder="ระบุชื่ออำเภอ/เขต"
              value={search.districtId ?? undefined}
              onChange={(val, district) => {
                if (district) { handleSearchChange("districtId", district.districtId) }
                else { handleSearchChange("districtId", undefined) }
              }
              }
              labelKey="dbaDistrictName"
              valueKey="districtId"
              onClear={() => handleSearchChange("districtId", undefined)}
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
                handleSearch(p);
              }}
            />
          </div>
        </div>
      </BaseForm>

      <PopupDialog
        header="เพิ่มข้อมูลอำเภอ/เขต"
        ref={popupRef}
        onClose={() => { }}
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
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสอำเภอ/เขต" required={true}>
                <InputText
                  placeholder="ระบุรหัสอำเภอ/เขต"
                  value={formData.dbaDistrictCode}
                  maxLength={2}
                  onChange={(val: string) => {
                    handleChange("dbaDistrictCode", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่ออำเภอ/เขต" required={true}>
                <InputText
                  placeholder="ระบุชื่ออำเภอ/เขต"
                  value={formData.dbaDistrictName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("dbaDistrictName", val);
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
                  handleChange("dbaDistrictCode", "");
                  handleChange("dbaDistrictName", "");
                }}
              />
              <Button
                text="บันทึก"
                className="p-[12px] text-[16px]"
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
        editMode="function"
        editFunction={handleEdit}
        deleteMode="function"
        deleteFunction={handleDelete}
        data={districtMasterData}
        columns={[
          {
            header: "รหัสอำเภอ/เขต",
            key: "dbaDistrictCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่ออำเภอ/เขต",
            key: "dbaDistrictName",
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
        page={pagging.page}
        itemsPerPage={pagging.size}
        totalItem={totalItem}
        totalPage={totalPage}

      />
    </>
  );
};
