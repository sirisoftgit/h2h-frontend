import { useEffect, useState } from "react";
import DataTable from "../../../component/ui/datatable.component";
import {
  IAssetTypeMaster,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { Button } from "../../../component/ui/button.component";

export const AssetTypeMaster: React.FC = () => {
  const [assetTypeMasterData, setAssetTypeMasterData] = useState<
    IAssetTypeMaster[]
  >([]);
  const [originalData, setOriginalData] = useState<IAssetTypeMaster[]>([]);

  const { showLoading, hideLoading } = useLoading();

  const { success, error } = useToast();

  useEffect(() => {
    handleGetData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = () => {
    showLoading();

    MasterService.getAssetTypeMaster()
      .then((res) => {
        const data = Array.isArray(res) ? res : [];
        console.log("handleGetData fetched:", data);
        setAssetTypeMasterData(data);
        setOriginalData(JSON.parse(JSON.stringify(data)));
        hideLoading();
      })
      .catch((err) => {
        console.log("test", err);
        error({ title: err.error });
        hideLoading();
      })
      .finally(() => { });
  };

  const handleActiveToggle = (data: IAssetTypeMaster,index:number, checked: boolean) => {
    setAssetTypeMasterData((prev) =>
    {
      const buffer = [...prev]
      buffer[index].isActive = checked
      return(buffer)
    }
    );
  };

  const handleCancel = () => {
   MasterService.getAssetTypeMaster()
      .then((res) => {
        const data = Array.isArray(res) ? res : [];
        console.log("handleGetData fetched:", data);
        setAssetTypeMasterData(data);
        hideLoading();
      })
      .catch((err) => {
        console.log("test", err);
        error({ title: err.error });
        hideLoading();
      })
  }

  const handleSave = () => {
    showLoading();
    console.log("handleSave - current:", assetTypeMasterData);
    console.log("handleSave - original:", originalData);

    // const promises = assetTypeMasterData.map((item, index) => {
    //   const originalItem = originalData.find(od => od.assetTypeId === item.assetTypeId);
    //   if (originalItem && originalItem.isActive !== item.isActive) {
    //     const payload: IAssetTypeMasterPayload = {
    //       assetTypeId: item.assetTypeId,
    //       cbsAssetCode: item.cbsAssetCode,
    //       cbsAssetName: item.cbsAssetName,
    //       displayText: item.displayText,
    //       isActive: item.isActive,
    //     };
    //   }
    //   return null;
    // }).filter(p => p !== null);
    showLoading()
    MasterService.putAssetTypeMaster(assetTypeMasterData).then((res) => {
        const data = Array.isArray(res) ? res : [];
        console.log("handleGetData fetched:", data);
        setAssetTypeMasterData(data);
        setOriginalData(JSON.parse(JSON.stringify(data)));
        success({ title: "บันทึกข้อมูลสำเร็จ" });
        hideLoading();
      })
      .catch((err) => {
        console.log("test", err);
        error({ title: err.error });
        hideLoading();
      })
      .finally(() => { 
      });

    // Promise.all(promises)
    //   .then(() => {
    //     success({ title: "บันทึกข้อมูลสำเร็จ" });
    //     handleGetData();
    //   })
    //   .catch((err) => {
    //     error({ title: "เกิดข้อผิดพลาดในการบันทึกข้อมูล" });
    //     handleGetData();
    //     hideLoading();
    //   });
  };

  console.log("test", assetTypeMasterData);

  return (
    <>
      <DataTable
        header="รายการประเภทหลักประกัน"
        showAction
        showToggle
        toggleKey="isActive"
        toggleFunction={(data, index, checked) => {
          handleActiveToggle(data,index, checked);
        }}
        data={assetTypeMasterData}
        columns={[
          {
            header: "ประเภทหลักประกัน",
            key: "cbsAssetName",
            class: "whitespace-nowrap",
          },
        ]}
        showPagging={false}
      />
      <div className="ml-auto flex space-x-4 w-[200px] h-[40px] mt-5 mb-5">
        <Button
          text="ยกเลิก"
          bgColor="#6C757E"
          textColor="white"
          className="p-[12px] w-[70px] text-[16px]"
          onClick={() => {
            handleCancel();
          }}
        />
        <Button
          text="บันทึก"
          className="p-[12px] w-[100px] text-[16px]  min-w-[100px]"
          onClick={() => {
            handleSave();
          }}
        />
      </div>
    </>
  );
};
