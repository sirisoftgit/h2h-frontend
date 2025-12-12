import BaseForm from "../../../component/ui/baseform.component";
import Checkbox from "../../../component/ui/checkbox.component";
import  {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { useEffect, useRef, useState } from "react";
import { COLORS } from "../../../const/color.const";
import { Deposits } from "./policydatatable/deposits";
import { Inventory } from "./policydatatable/inventory";
import { Leasehold } from "./policydatatable/leasehold";
import { ClaimRights } from "./policydatatable/claimrights";
import { Machine } from "./policydatatable/machine";

interface IFormData {
  AssetTypeName: string;
}
interface Props {
  onChange?: (data: any) => void;
}
export const Policydetailsform: React.FC<Props> = ({ onChange }) => {
  const [formData, setFormData] = useState<IFormData>({
    AssetTypeName: "เครื่องจักร",
  });

  useEffect(() => {
    onChange?.(formData);
  }, [formData]);

  const popupRef = useRef<IPopupRef>(null);


  const items = [
    "เงินฝาก",
    "เครื่องจักร",
    "ไม้ยืนต้น",
    "สินค้าคงคลัง",
    "สิทธิเรียกร้อง",
    "สิทธิการเช่า",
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
        {formData.AssetTypeName === "เงินฝาก" && <Deposits />}
        {formData.AssetTypeName === "สินค้าคงคลัง" && <Inventory />}
        {formData.AssetTypeName === "สิทธิการเช่า" && <Leasehold />}
        {formData.AssetTypeName === "สิทธิเรียกร้อง" && <ClaimRights />}
        {formData.AssetTypeName === "เครื่องจักร" && <Machine />}
      </div>
    </>
  );
};
