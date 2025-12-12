import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import Checkbox from "../../../component/ui/checkbox.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { useEffect, useRef, useState } from "react";
import { DepositForm } from "./depositform";
import { COLORS } from "../../../const/color.const";
import { Button } from "../../../component/ui/button.component";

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

interface IFormData {
  AssetTypeName: string;
}
interface Props {
  onChange?: (data: any) => void;
}
export const Policydetailsform: React.FC<Props> = ({ onChange }) => {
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

  const [formData, setFormData] = useState<IFormData>({
    AssetTypeName: "กิจการ",
  });

  useEffect(() => {
    onChange?.(formData);
  }, [formData]);

  const popupRef = useRef<IPopupRef>(null);

  const handleEdit = () => {
    popupRef.current?.openPopup();
  };

  const items = [
    "เงินฝาก",
    "เครื่องจักร",
    "ไม้ยืนต้น",
    "สินค้าคงคลัง",
    "สิทธิเรียกร้อง",
    "กิจการ",
    "รถยนต์",
    "เรือ",
    "ทรัพย์สินทางปัญญา",
    "เครื่องบิน",
    "สัตว์พาหนะ",
    "ทรัพย์สินอื่น",
  ];

  const handleChange = (label: string) => {
    setFormData((prev) => ({
      ...prev,
      AssetTypeName: prev.AssetTypeName === label ? "" : label,
    }));
  };

  return (
    <>
      <div className=" lg:grid-cols-2 gap-6 mt-3 mx-3">
        {/* เช็คบ็อกซ์ด้านซ้าย */}
        <BaseForm required label="ประเภทหลักประกัน">
          <div className="border rounded-lg p-4 bg-[#F9FAFB]">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {items.map((label) => (
                <Checkbox
                  key={label}
                  label={label}
                  checked={formData.AssetTypeName === label}
                  disabled={formData.AssetTypeName !== ""}
                  bgColor={`${COLORS.GREEN[600]}`}
                  bgColorDisabled={
                    formData.AssetTypeName === label
                      ? `${COLORS.GREEN[600]}`
                      : undefined
                  }
                  onChange={() => handleChange(label)}
                />
              ))}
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
      </div>
      <PopupDialog ref={popupRef} header="บัญชีเงินฝาก">
        <DepositForm />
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
