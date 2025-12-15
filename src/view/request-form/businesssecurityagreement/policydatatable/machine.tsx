import { useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { MachineregistrationformUI } from "../dataform/allmachineform/machineregistrationform";
import { IAssetItemMachine } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import { IMachineProps } from "../../../../model/request-form/insuranceregistration/insuranceregistration";

const mockData = [
  {
    id: 1,
    guaranteeType: "เครื่องจักร",
    accountNo: "669201236254",
    policyHolderName: "นาย สมชาย ใจดี",
    policyValue: "1,000,000.00",
    usedAsCollateral: "1,000,000.00",
  },
];



export const Machine: React.FC<IMachineProps> = ({ value }) => {
  const popupRef = useRef<IPopupRef>(null);
  const columns = [
    { header: "ประเภทของเครื่องจักร", key: "guaranteeType" },
    { header: "เลขที่เครื่องจักร", key: "accountNo" },
    { header: "ชื่อผู้ถือเครื่องจักร", key: "policyHolderName" },
    { header: "มูลค่าหลักประกัน (บาท)", key: "policyValue" },
    { header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)", key: "usedAsCollateral" },
    {
      header: "สถานะการกรอกข้อมูล",
      key: "status",
      render: () => <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>,
    },
  ];

  const [selectedMachine, setSelectedMachine] = useState<IAssetItemMachine | null>(null);
  const handleEdit = (row: any, index: number) => {
    setSelectedMachine(value?.[index] ?? null);
    popupRef.current?.openPopup();
  };
  console.log("Machine: ", value);
  return (
    <>
      <div className="w-full mt-4">
        <DataTable
          header="หลักทรัพย์ประเภทเครื่องจักร"
          data={mockData}
          columns={columns}
          showNo
          showAction
          showEdit
          editFunction={handleEdit}
          showPagging={false}
        />
      </div>

      <PopupDialog ref={popupRef} header="สิทธิเรียกร้อง">
          <MachineregistrationformUI value={selectedMachine} />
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
