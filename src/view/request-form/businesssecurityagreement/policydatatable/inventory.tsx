import { useRef } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { InventoryForm } from "../dataform/inventoryform";
import { IAssetItemInventoryGoods } from "../../../../model/request-form/insuranceregistration/assetitem.model";

const mockData = [
  {
    id: 1,
    inventoryName: "สินค้าคงคลัง1",
    inventoryNo: "669201236254",
    policyValue: "1,000,000.00",
    usedAsCollateral: "1,000,000.00",
  },
];


interface IInventoryProps {
  value?: IAssetItemInventoryGoods[];
  onChange?: (data: IAssetItemInventoryGoods[]) => void;
}

export const Inventory: React.FC<IInventoryProps> = ({ value, onChange }) => {
  const popupRef = useRef<IPopupRef>(null);
  const columns = [
    { header: "ชื่อสินค้าคงคลัง", key: "inventoryName" },
    { header: "เลขทะเบียนสินค้าคงคลัง", key: "inventoryNo" },
    { header: "มูลค่าหลักประกัน (บาท)", key: "policyValue" },
    { header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)", key: "usedAsCollateral" },
    {
      header: "สถานะการกรอกข้อมูล",
      key: "status",
      render: () => <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>,
    },
  ];
  const handleEdit = () => {
    popupRef.current?.openPopup();
  };
  return (
    <>
      <div className="w-full mt-4">
        <DataTable
          header="หลักทรัพย์ประเภทสินค้าคงคลัง"
          data={mockData}
          columns={columns}
          showNo
          showAction
          showEdit
          editFunction={handleEdit}
          showPagging={false}
        />
      </div>

      <PopupDialog ref={popupRef} header="สินค้าคงคลัง">
        <InventoryForm />
        {/* ปุ่มด้านล่าง */}
        <div className="flex mt-6 space-x-4 mx-8 mb-4">
          <div className="ml-auto flex space-x-4">
            <Button
              text="ยกเลิก"
              bgColor={`${COLORS.BLACK[500]}`}
              textColor="white"
              className="p-[12px] text-[16px]"
              onClick={() => {
                popupRef.current?.closePopup();
              }}
            />
            <Button
              text="บันทึก"
              className="p-[12px] text-[16px]  min-w-[100px]"
              onClick={() => {}}
            />
          </div>
        </div>
      </PopupDialog>
    </>
  );
};
