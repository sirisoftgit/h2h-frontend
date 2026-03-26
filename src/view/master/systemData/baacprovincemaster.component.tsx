import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IBaacProvinceOfficeMaster,
  IBaacProvinceOfficeMasterPayload,
  IBaacRegionMaster,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import Dropdown from "../../../component/ui/dropdown.component";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  baacProvinceOfficeId: number;
  org48ProvinceOfficeCode: string;
  provinceOfficeName: string;
  provinceOfficeCode: string;
  baacRegionId: number;
  provinceName: string;
}

interface IErrorMessage {
  baacProvinceOfficeId?: string;
  org48ProvinceOfficeCode?: string;
  provinceOfficeName?: string;
  provinceOfficeCode?: string;
  baacRegionId?: string;
  provinceName?: string;
}

export const BaacProvinceMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    baacProvinceOfficeId: 0,
    org48ProvinceOfficeCode: "",
    provinceOfficeName: "",
    provinceOfficeCode: "",
    baacRegionId: 0,
    provinceName: ""
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IBaacProvinceOfficeMaster>({
    baacBranchMaster: [],
    baacProvinceOfficeId: 0,
    baacRegionId: 0,
    baacRegionMaster: {},
    createBy: 0,
    createDate: "",
    isActive: false,
    isDelete: false,
    org48ProvinceOfficeCode: "",
    provinceOfficeCode: "",
    provinceOfficeName: "",
    updateBy: 0,
    updateDate: "",
    provinceName: "",
  });

  const [baacProvinceMasterData, setBaacProvinceMasterData] = useState<
    IBaacProvinceOfficeMaster[]
  >([]);
  const [regionList, setRegionList] = useState<IBaacRegionMaster[]>([]);

  const [submited, setSubmited] = useState<boolean>(false)

  const [searchText, setSearchText] = useState<{ provinceOfficeName?: string }>({});
  const [currentSearchText, setCurrentSearchText] = useState<{ provinceOfficeName?: string }>({});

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
    MasterService.postGetSomeBaacProvinceMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setBaacProvinceMasterData(res.data);

        hideLoading();
      })
      .catch((err) => {
        hideLoading();
        error({ title: err.error });
      })
      .finally(() => { });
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

    if (!formData.org48ProvinceOfficeCode) {
      return;
    }

    if (!formData.provinceOfficeCode) {
      return;
    }

    if (!formData.provinceOfficeName) {
      return;
    }

    if (!formData.provinceName) {
      return;
    }

    if (!formData.baacRegionId) {
      return;
    }

    const payload: IBaacProvinceOfficeMasterPayload = {
      baacProvinceOfficeId: 0,
      org48ProvinceOfficeCode: "",
      provinceOfficeCode: "",
      provinceOfficeName: "",
      baacRegionId: 0,
      provinceName: "",
    };

    showLoading();
    if (mode === "add") {
      payload.org48ProvinceOfficeCode = formData.org48ProvinceOfficeCode;
      payload.provinceOfficeCode = formData.provinceOfficeCode;
      payload.provinceOfficeName = formData.provinceOfficeName;
      payload.baacRegionId = formData.baacRegionId;
      payload.provinceName = formData.provinceName;

      MasterService.postBaacProvinceMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          popupRef.current?.closePopup();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
          hideLoading();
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
      payload.baacProvinceOfficeId = editTarget.baacProvinceOfficeId;
      payload.org48ProvinceOfficeCode = formData.org48ProvinceOfficeCode;
      payload.provinceOfficeCode = formData.provinceOfficeCode;
      payload.provinceOfficeName = formData.provinceOfficeName;
      payload.baacRegionId = formData.baacRegionId;
      payload.provinceName = formData.provinceName;

      MasterService.putBaacProvinceMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          popupRef.current?.closePopup();
          handleReset()
          handleSearch({ ...pagging, page: 1 }, {})
          hideLoading();
        })
        .catch(err => {
          if (err.status !== 409) {
            error({ title: err.error })
          }
          setErrorMessage({ ...err.message })
          hideLoading()
        })
        .catch(() => { })
        .finally(() => { });
    }
  };

  const handleDelete = (id: any) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();

        MasterService.deleteBaacProvinceMasterById(id)
          .then(() => {
            success({ title: "ลบข้อมูลสำเร็จ" });
            hideLoading();
            handleGetData(pagging);
            hideLoading();
          })

          .catch((err) => {
            hideLoading();
            error({ title: err.error });
          })
          .finally(() => { });
      },
      onClose: () => { },
    });
  }

  const handleSearch = (p: IPaggingSearch, search?: { provinceOfficeName?: string }) => {
    if (search) {
      setCurrentSearchText(search)
    }


    setPagging({ ...p });

    // showLoading();

    handleGetData({
      ...p,
      filter: search ? search : currentSearchText,
    })
    // MasterService.postGetSomeBaacProvinceMaster()
    //   .then((res) => {
    //     setBaacProvinceMasterData(res.data);
    //     hideLoading();
    //   })
    //   .catch((err) => {
    //     error({ title: err.error });
    //     hideLoading();
    //   });
  };

  const handleAdd = () => {
    setSubmited(false)
    setMode("add");
    setFormData({
      baacProvinceOfficeId: 0,
      org48ProvinceOfficeCode: "",
      provinceOfficeName: "",
      provinceOfficeCode: "",
      baacRegionId: 0,
      provinceName: ""
    });
    setErrorMessage({})
    //get dropdown
    showLoading()
    MasterService.getBaacProvinceMasterCreate().then((res) => {
      setRegionList(res.baacRegion)
      hideLoading()
    }).catch(err => {
      error({ title: err.error })
      hideLoading()
    }).finally(() => {
      popupRef.current?.openPopup();
    })

  }

  const handleEdit = (data: IBaacProvinceOfficeMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      baacProvinceOfficeId: data.baacProvinceOfficeId,
      org48ProvinceOfficeCode: data.org48ProvinceOfficeCode,
      provinceOfficeName: data.provinceOfficeName,
      provinceOfficeCode: data.provinceOfficeCode,
      baacRegionId: data.baacRegionId,
      provinceName: data.provinceName
    })
    setErrorMessage({})
    setMode("edit");

    popupRef.current?.openPopup();
  }

  return (
    <>
      <div className="flex  ">
        <div className="w-full ml-4">
          <BaseForm label="ชื่อ สนจ. " >
            <InputText
              placeholder="ชื่อ สนจ. "
              value={searchText.provinceOfficeName}
              maxLength={100}
              onChange={(val) => {
                setSearchText({ provinceOfficeName: val });
              }}
            />
          </BaseForm>
        </div>
      </div>
      <BaseForm >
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
                handleSearch({ ...p, }, searchText);
              }}
            />
          </div>
        </div>
      </BaseForm>

      <PopupDialog header={
        mode === "add" ? "เพิ่ม สนจ." : "แก้ไข สนจ."
      } ref={popupRef} onClose={() => {
        handleChange("org48ProvinceOfficeCode", "");
        handleChange("provinceOfficeName", "");
        handleChange("provinceOfficeCode", "");
        handleChange("baacRegionId", 0);
      }}>
        <div className="w-full">
          <div className="flex flex-row- gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสองค์กรระดับจังหวัด" required={true}>
                <InputText
                  placeholder="รหัสองค์กรระดับจังหวัด"
                  value={formData.org48ProvinceOfficeCode}
                  maxLength={9}
                  onChange={(val: string) => {
                    handleChange("org48ProvinceOfficeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.org48ProvinceOfficeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อ สนจ." required={true}>
                <InputText
                  placeholder="ชื่อ สนจ."
                  value={formData.provinceOfficeName}
                  maxLength={100}
                  onChange={(val: string) => {
                    handleChange("provinceOfficeName", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>
          </div>

          <div className="flex flex-row- gap-4 mx-8 mt-6">
            <div className="w-full">
              <BaseForm label="ชื่อย่อ สนจ." required={true}>
                <InputText
                  placeholder="ชื่อย่อ สนจ."
                  value={formData.provinceName}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("provinceName", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="รหัส สนจ." required={true}>
                <InputText
                  placeholder="รหัส สนจ."
                  value={formData.provinceOfficeCode}
                  maxLength={4}
                  onChange={(val: string) => {
                    handleChange("provinceOfficeCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.provinceOfficeCode}
                />
              </BaseForm>
            </div>
          </div>

          <div className="flex flex-row- gap-4 mx-8 mt-6">
            <div className="w-full">
              <BaseForm label="ฝสข" required={true}>
                <Dropdown
                  placeholder="ฝสข"
                  data={regionList}
                  value={formData.baacRegionId}
                  labelKey="regionName"
                  valueKey="baacRegionId"
                  onChange={(val) => {
                    handleChange("baacRegionId", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>
            <div className="w-full"></div>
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
                  handleChange("org48ProvinceOfficeCode", "");
                  handleChange("provinceOfficeName", "");
                  handleChange("provinceOfficeCode", "");
                  handleChange("baacRegionId", 0);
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

      <DataTable<IBaacProvinceOfficeMaster>
        header="รายการ สนจ."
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
        deleteFunction={(data: IBaacProvinceOfficeMasterPayload, index) => {
          handleDelete(data.baacProvinceOfficeId);
        }}
        data={baacProvinceMasterData}
        columns={[
          {
            header: "รหัสองค์กรระดับจังหวัด",
            key: "org48ProvinceOfficeCode",
            class: "whitespace-nowrap",
            truncate: true,
            width: "13rem",
          },
          {
            header: "ชื่อ สนจ.",
            key: "provinceOfficeName",
            class: "whitespace-nowrap",
            width: "8rem",
            truncate: true,
          },
          {
            header: "ชื่อย่อ สนจ.",
            key: "provinceName",
            class: "whitespace-nowrap",
            truncate: true,
          },
          {
            header: "รหัส สนจ.",
            key: "provinceOfficeCode",
            class: "whitespace-nowrap",
            width: "8rem",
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
