import { useEffect, useRef, useState } from "react";

import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import { Button } from "../../../component/ui/button.component";

import {
  IAssetTypeMaster,
  IAssetTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";

export const AssetTypeMaster: React.FC = () => {
  const [assetTypeMasterrData, setAssetTypeMasterData] = useState<
    IAssetTypeMaster[]
  >([]);

  const [searchText, setSearchText] = useState<string>("");

  const { showLoading, hideLoading } = useLoading();
  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);

  const { success, error } = useToast();

  useEffect(() => {
    handleGetData(pagging);
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();

    MasterService.postGetSomeAssetTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setAssetTypeMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error });
        hideLoading();
      })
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

    showLoading();
    MasterService.putAssetTypeMaster(payload)
      .then(() => {
        handleGetData(pagging);
        hideLoading();
      })
      .catch(() => {
        handleGetData(pagging);
        hideLoading();
      })
      .finally(() => { });
  };

  const handleSearch = (p: IPaggingSearch) => {
    const payload: IPaggingSearch = {
      ...p,
      filter: {
        cbsAssetName: searchText || undefined,
      },
    };
    setPagging(payload);
    handleGetData(payload);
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
          const p = { ...pagging, page: newPage };
          handleSearch(p);
        }}
        onSizeChange={(newSize) => {
          const p = { ...pagging, page: 1, size: newSize };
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
