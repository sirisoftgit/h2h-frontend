import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IAssetTypeMaster,
  IAssetTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";

interface IFormData {
  cbsAssetCode: string;
  cbsAssetName: string;
  displayText: string;
}

export const AssetTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsAssetCode: "",
    cbsAssetName: "",
    displayText: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IAssetTypeMaster>({
    assetTypeId: 0,
    cbsAssetCode: "",
    cbsAssetName: "",
    displayText: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [assetTypeMasterrData, setAssetTypeMasterData] = useState<
    IAssetTypeMaster[]
  >([]);

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();

  useEffect(() => {
    handleGetData(pagging);
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading()
    MasterService.getAssetTypeMaster(pagging)
      .then((res) => {
        console.log(res)
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setAssetTypeMasterData(res.data);
        hideLoading()
      })
      .catch((err) => {
        error({title:err.error})
        hideLoading()
       })
      .finally(() => { });
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IAssetTypeMasterPayload = {
      assetTypeId: 0,
      cbsAssetCode: "",
      cbsAssetName: "",
      displayText: "",
      isActive: false,
    };

    if (mode === "add") {
      payload.cbsAssetCode = formData.cbsAssetCode;
      payload.cbsAssetName = formData.cbsAssetName;

      MasterService.postAssetTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
        })
        .catch(() => {
          //alert
        })
        .finally(() => { });
    } else {
      payload.assetTypeId = editTarget.assetTypeId;
      payload.isActive = editTarget.isActive;
      payload.cbsAssetCode = formData.cbsAssetCode;
      payload.cbsAssetName = formData.cbsAssetName;

      MasterService.putAssetTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
        })
        .catch(() => { })
        .finally(() => { });
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteRentalAssetTypeMasterById(id)
      .then(() => {
        handleGetData(pagging);
      })
      .catch(() => { })
      .finally(() => { });
  };

  const handleActiveToggle = (data: IAssetTypeMaster, checked: boolean) => {
    const payload: IAssetTypeMasterPayload = {
      assetTypeId: 0,
      cbsAssetCode: "",
      cbsAssetName: "",
      displayText: "",
      isActive: false,
    };
    payload.assetTypeId = data.assetTypeId;
    payload.isActive = checked;
    payload.cbsAssetCode = formData.cbsAssetCode;
    payload.cbsAssetName = formData.cbsAssetName;
    payload.displayText = formData.displayText;

    MasterService.putAssetTypeMaster(payload)
      .then(() => {
        handleGetData(pagging);
      })
      .catch(() => {
        handleGetData(pagging);
      })
      .finally(() => { });
  };

  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const handleSearch = (pagging: IPaggingSearch) => {
    setPagging(pagging)
    handleGetData({...pagging,filter:{}})
  };
  return (
    <>
      <DataTable
        header="รายการประเภทหลักประกัน"
        showAction
        showToggle
        toggleKey="isActive"
        toggleFunction={(data, index, checked) => {
          console.log("ID:", data.assetTypeId);
          console.log("New Active:", checked);
          handleActiveToggle(data, checked);
        }}
        data={assetTypeMasterrData}
        columns={[
          {
            header: "ประเภทหลักประกัน",
            key: "cbsAssetName",
            class: "whitespace-nowrap",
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
          setPagging({
            ...pagging,
            sortBy: sortMode ? sortKey : undefined,
            order: sortMode
          })
          handleSearch({
            ...pagging,
            sortBy: sortMode ? sortKey : undefined,
            order: sortMode
          });
        }}
        totalItem={totalItem}
        totalPage={totalPage}
      />
    </>
  );
};
