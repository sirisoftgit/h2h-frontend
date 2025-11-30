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

interface IFormData {
  regionName: string;
  orgRegionCode: string;
  regionCode: string;
}

export const BaacRegionMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    regionName: "",
    orgRegionCode: "",
    regionCode: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IBaacRegionMaster>({
    baacProvinceOfficeMaster: [],
    baacRegionId: 0,
    regionCode: "",
    orgRegionCode: "",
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
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IBaacRegionMasterPayload = {
      baacRegionId: 0,
      orgRegionCode: "",
      regionCode: "",
      regionName: "",
      isActive: false,
    };

    showLoading()
    if (mode === "add") {
      payload.regionCode = formData.regionCode;
      payload.regionName = formData.regionName;
      payload.orgRegionCode = formData.orgRegionCode;

      MasterService.postBaacRegionMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
          hideLoading();
        })
        .catch(() => {
         hideLoading();
        })
        .finally(() => {});
    } else {
      payload.baacRegionId = editTarget.baacRegionId;
      payload.regionCode = formData.regionCode;
      payload.regionName = formData.regionName;
      payload.orgRegionCode = formData.orgRegionCode;

      MasterService.putBaacRegionMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
          hideLoading();
        })
        .catch(() => {hideLoading();})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    showLoading()
    MasterService.deleteBaacRegionMasterById(id)
      .then(() => {
        handleGetData(pagging);
        hideLoading();
      })
      .catch(() => {hideLoading();})
      .finally(() => {});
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
      <PopupDialog header="เพิ่ม ฝสข." ref={popupRef} onClose={() => {}}>
        <div className="w-full">
          <div className="flex gap-4 mx-8 flex-wrap">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสองค์กร">
                <InputText
                  placeholder="รหัสองค์กร"
                  value={formData.orgRegionCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("orgRegionCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่อ ฝสข.">
                <InputText
                  placeholder="ชื่อ ฝสข."
                  value={formData.regionName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("regionName", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัส ฝสข.">
                <InputText
                  placeholder="รหัส ฝสข."
                  value={formData.regionCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("regionCode", val);
                  }}
                />
              </BaseForm>
            </div>
          </div>
          <div className="flex mt-6 space-x-4 mx-8 mb-4">
            <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
              <Button
                text="ยกเลิก"
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="white"
                onClick={() => {
                  popupRef.current?.closePopup();
                  handleChange("regionCode", "");
                  handleChange("regionName", "");
                  handleChange("orgRegionCode", "");
                }}
              />
              <Button
                text="บันทึก"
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
        addFunction={() => {
          setMode("add");
          popupRef.current?.openPopup();
        }}
        editMode="function"
        editFunction={(data: IBaacRegionMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            regionCode: data.regionCode,
            regionName: data.regionName,
            orgRegionCode: data.orgRegionCode,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IBaacRegionMaster, index) => {
          handleDelete(data.baacRegionId);
        }}
        data={baacRegionMasterData}
        columns={[
          {
            header: "รหัสองค์กร",
            key: "orgRegionCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อ ฝสข.",
            key: "regionName",
            class: "whitespace-nowrap",
          },
          {
            header: "รหัส ฝสช.",
            key: "regionCode",
            class: "whitespace-nowrap",
          },
          {
            header: "สร้างโดย",
            key: "createBy",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่สร้าง",
            key: "createDate",
            class: "whitespace-nowrap",
          },
          {
            header: "แก้ไขโดย",
            key: "updateBy",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่แก้ไข",
            key: "updateDate",
            class: "whitespace-nowrap",
          },
        ]}
        onPageChange={(newPage) => {
          console.log(newPage);
          const p = pagging;
          p.page = newPage;
          setPagging({ ...pagging, page: newPage });
          handleSearch(p);
        }}
        onSizeChange={(newSize) => {
          console.log(newSize);
          const p = pagging;
          p.page = 1;
          p.size = newSize;
          setPagging({ ...pagging, page: 1, size: newSize });
          handleGetData(p);
        }}
        totalItem={totalItem}
        totalPage={totalPage}
      />
    </>
  );
};
