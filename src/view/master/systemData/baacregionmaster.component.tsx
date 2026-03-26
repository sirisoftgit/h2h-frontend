import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IBaacRegionMaster,
  IBaacRegionMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  regionName: string;
  org48RegionCode: string;
  regionCode: string;
  regionShortName: string;
}

interface IErrorMessage {
  regionName?: string;
  org48RegionCode?: string;
  regionCode?: string;
  regionShortName?: string;
}

export const BaacRegionMaster: React.FC = () => {
  //form
  const [submited, setSubmited] = useState<boolean>(false)
  const [formData, setFormData] = useState<IFormData>({
    regionName: "",
    org48RegionCode: "",
    regionCode: "",
    regionShortName: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IBaacRegionMaster>({
    baacProvinceOfficeMaster: [],
    baacRegionId: 0,
    regionCode: "",
    regionShortName: "",
    org48RegionCode: "",
    regionName: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [baacRegionMasterData, setBaacRegionMasterData] = useState<
    IBaacRegionMaster[]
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

  //popup control ref
  const popupRef = useRef<IPopupRef>(null);

  useEffect(() => {
    handleGetData(pagging);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    MasterService.postGetSomeBaacRegionMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setBaacRegionMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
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

  const handleSave = () => {
    setSubmited(true)

    if (!formData.org48RegionCode) {
      return;
    }

    if (!formData.regionCode) {
      return;
    }

    if (!formData.regionName) {
      return;
    }

    if (!formData.regionShortName) {
      return;
    }

    const payload: IBaacRegionMasterPayload = {
      baacRegionId: 0,
      org48RegionCode: "",
      regionCode: "",
      regionName: "",
      regionShortName: "",
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.regionCode = formData.regionCode;
      payload.regionName = formData.regionName;
      payload.regionShortName = formData.regionShortName;
      payload.org48RegionCode = formData.org48RegionCode;

      MasterService.postBaacRegionMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          popupRef.current?.closePopup();
          handleGetData({ ...pagging, page: 1 });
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
      payload.baacRegionId = editTarget.baacRegionId;
      payload.regionCode = formData.regionCode;
      payload.regionName = formData.regionName;
      payload.org48RegionCode = formData.org48RegionCode;
      payload.regionShortName = formData.regionShortName;

      MasterService.putBaacRegionMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          popupRef.current?.closePopup();
          handleGetData({ ...pagging, page: 1 });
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
    }

  };

  const handleAdd = () => {
    setSubmited(false)
    setFormData({
      regionName: "",
      org48RegionCode: "",
      regionCode: "",
      regionShortName: "",
    })
    setErrorMessage({})
    setMode("add");
    //getDropdown
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: IBaacRegionMaster) => {
    setSubmited(false)
    setEditTarget(data)
    setFormData({
      regionCode: data.regionCode,
      regionName: data.regionName,
      org48RegionCode: data.org48RegionCode,
      regionShortName: data.regionShortName,
    })
    setErrorMessage({})
    setMode("edit");

    popupRef.current?.openPopup();
  }

  const handleDelete = (id: any) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteBaacRegionMasterById(id)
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
    });
  };

  const handleSearch = (p: IPaggingSearch) => {
    const payload = {
      page: p.page,
      size: p.size,
    };

    showLoading();
    MasterService.postGetSomeBaacRegionMaster(payload)
      .then((res) => {
        setBaacRegionMasterData(res.data);
        hideLoading();
      })
      .catch((err) => console.error(err));
  };

  return (
    <>
      <PopupDialog header={
        mode === "add" ? "เพิ่ม ฝสข." : "แก้ไข ฝสข."
      } ref={popupRef} onClose={() => {
        handleChange("regionCode", "");
        handleChange("regionName", "");
        handleChange("org48RegionCode", "");
        handleChange("regionShortName", "");
      }}>
        <div className="w-full">
          <div className="flex gap-4 mx-8 flex-wrap">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสองค์กร" required={true}>
                <InputText
                  placeholder="รหัสองค์กร"
                  value={formData.org48RegionCode ?? undefined}
                  maxLength={9}
                  onChange={(val: string) => {
                    handleChange("org48RegionCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.org48RegionCode}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่อ ฝสข." required={true}>
                <InputText
                  placeholder="ชื่อ ฝสข."
                  value={formData.regionName ?? undefined}
                  maxLength={100}
                  onChange={(val: string) => {
                    handleChange("regionName", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่อย่อ ฝสข." required={true}>
                <InputText
                  placeholder="ชื่อย่อ ฝสข."
                  value={formData.regionShortName ?? undefined}
                  maxLength={20}
                  onChange={(val: string) => {
                    handleChange("regionShortName", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัส ฝสข." required={true}>
                <InputText
                  placeholder="รหัส ฝสข."
                  value={formData.regionCode ?? undefined}
                  maxLength={4}
                  onChange={(val: string) => {
                    handleChange("regionCode", val);
                  }}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.regionCode}
                />
              </BaseForm>
            </div>
          </div>
          <div className="flex mt-6 space-x-4 mx-8 mb-4">
            <div className="ml-auto flex space-x-4">
              <Button
                text="ยกเลิก"
                className="p-[12px] w-[70px] text-[16px]"
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="white"
                onClick={() => {
                  popupRef.current?.closePopup();
                  handleChange("regionCode", "");
                  handleChange("regionName", "");
                  handleChange("org48RegionCode", "");
                  handleChange("regionShortName", "");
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
        header="รายการ ฝสข."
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
        deleteFunction={(data: IBaacRegionMaster, index) => {
          handleDelete(data.baacRegionId);
        }}
        data={baacRegionMasterData}
        columns={[
          {
            header: "รหัสองค์กร",
            key: "org48RegionCode",
            class: "whitespace-nowrap",
            truncate: true,
          },
          {
            header: "ชื่อ ฝสข.",
            key: "regionName",
            class: "whitespace-nowrap",
            width: "8rem",
            truncate: true,
          },
          {
            header: "ชื่อย่อ ฝสข.",
            key: "regionShortName",
            class: "whitespace-nowrap",
            truncate: true,
          },
          {
            header: "รหัส ฝสข.",
            key: "regionCode",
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
        totalPage={totalPage}
        page={pagging.page}
        itemsPerPage={pagging.size}
      />
    </>
  );
};
