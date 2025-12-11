import BaseForm from "../../component/ui/baseform.component";
import DataTable from "../../component/ui/datatable.component";
import Checkbox from "../../component/ui/checkbox.component";
import PopupDialog, {
  IPopupRef,
} from "../../component/ui/popupdialog.component";
import { useRef } from "react";
import { DepositForm } from "./depositform";

const mockData = [
  {
    id: 1,
    guaranteeType: "บุคคลธรรมดา",
    accountNo: "669201236254",
    policyHolderName: "นาย สมชาย ใจดี",
    policyValue: "1,000,000.00",
    usedAsCollateral: "1,000,000.00",
  },
];

export const Policydetailsform: React.FC = () => {
  const columns = [
    { header: "ประเภทของผู้ให้หลักประกัน", key: "guaranteeType" },
    { header: "เลขที่บัญชีผู้ให้หลักประกัน", key: "accountNo" },
    { header: "ชื่อผู้ถือประกัน", key: "policyHolderName" },
    { header: "มูลค่าหลักประกัน (บาท)", key: "policyValue" },
    { header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)", key: "usedAsCollateral" },
    {
      header: "สถานะการกรอกข้อมูล",
      key: "status",
      render: () => <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>,
    },
  ];

  const popupRef = useRef<IPopupRef>(null);

  const handleEdit = () => {
    popupRef.current?.openPopup();
  };
  return (
    <>
      <div className=" lg:grid-cols-2 gap-6 mt-3 mx-3">
        {/* เช็คบ็อกซ์ด้านซ้าย */}
        <BaseForm required label="ประเภทหลักประกัน">
          <div className="border rounded-lg p-4 bg-[#F9FAFB]">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <Checkbox label="เงินฝาก" />
              <Checkbox label="เครื่องจักร" />
              <Checkbox label="ไม้ยืนต้น" />
              <Checkbox label="สินค้าคงคลัง" />
              <Checkbox label="สิทธิเรียกร้อง" />
              <Checkbox label="กิจการ" />
              <Checkbox label="รถยนต์" />
              <Checkbox label="เรือ" />
              <Checkbox label="ทรัพย์สินทางปัญญา" />
              <Checkbox label="เครื่องบิน" />
              <Checkbox label="สัตว์พาหนะ" />
              <Checkbox label="ทรัพย์สินอื่น" />
            </div>
          </div>
        </BaseForm>

        {/* ตารางข้อมูลด้านขวา */}
        <div className="w-full mt-4">
          <DataTable
            header="หลักทรัพย์ประเภทเงินฝาก"
            data={mockData}
            columns={columns}
            showNo
            showAction
            showEdit
            editFunction={handleEdit}
            showPagging={false}
          />
        </div>
        {/* <div className="flex justify-between items-center mt-3 mx-3 gap-3"> 
           <BaseForm  label="มูลค่าหลักประกันรวม (บาท)">
          <div className="w-full ">
            <InputText
              placeholder="เลขที่คำขอ"
              value={""}
              maxLength={11}
              disabled={true}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>  
         <BaseForm label="มูลค่าหลักประกันทีรวม (ตัวอักษร)">
          <div className="w-full ">
            <InputText
              placeholder="เลขที่คำขอ"
              value={""}
              maxLength={11}
              disabled={true}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>

        </div> */}
      </div>
      <PopupDialog ref={popupRef} header="บัญชีเงินฝาก">
        <DepositForm />
      </PopupDialog>
    </>
  );
};
