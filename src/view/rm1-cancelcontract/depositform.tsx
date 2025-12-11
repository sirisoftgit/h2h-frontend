import { useEffect, useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import InputDropdown from "../../component/ui/inputdropdown.component";
import InputText from "../../component/ui/inputtext.component";
import Dropdown from "../../component/ui/dropdown.component";

interface IFormData {
  depositType: string;
  depositNumber: string;
  jointName: string;
  depositBranch: string;
  collateralValue: string;
  collateralAmount: string;
}
interface IErrorMessage {
  depositType?: string;
  depositNumber?: string;
  jointName?: string;
  depositBranch?: string;
  collateralValue?: string;
  collateralAmount?: string;
}
interface IMockType {
  value: string;
  label: string;
}
interface Props {
  onChange?: (data: any) => void;
}
export const DepositForm: React.FC<Props> = ({ onChange }) => {
  const [depositTypeDropDown, setDepositTypeDropDown] = useState<IMockType[]>([
    { value: "001", label: "บัญชีออมทรัพย์" },
    { value: "002", label: "บัญชีเงินฝากประจำ" },
    { value: "003", label: "บัญชีเงินฝากกระแสรายวัน" },
  ]);
  const [jointNameDropDown, setJointNameDropDown] = useState<IMockType[]>([
    { value: "001", label: "เอก" },
    { value: "002", label: "สุริยะฉายแสง" },
  ]);

  const [formData, setFormData] = useState<IFormData>({
    depositType: "",
    depositNumber: "",
    jointName: "",
    depositBranch: "",
    collateralValue: "",
    collateralAmount: "",
  });

  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  useEffect(() => {
    onChange?.(formData);
  }, [formData]);

  return (
    <div className="w-full">
      <div className="flex gap-4 mx-8 flex-wrap">
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ประเภทของบัญชีเงินฝาก" required>
            <Dropdown
              data={depositTypeDropDown}
              value={formData.depositType ?? undefined}
              onChange={(val) => handleChange("depositType", val)}
              labelKey="label"
              valueKey="value"
              placeholder="ประเภทของบัญชีเงินฝาก"
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="เลขที่บัญชีเงินฝาก" required>
            <InputText
              placeholder="เลขที่บัญชีเงินฝาก"
              value={formData.depositNumber ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("depositNumber", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ชื่อผู้มีบัญชีร่วม" required>
            <Dropdown
              data={jointNameDropDown}
              value={formData.jointName ?? undefined}
              onChange={(val) => handleChange("jointName", val)}
              labelKey="label"
              valueKey="value"
              placeholder="เลือกชื่อ"
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="สาขาที่เปิดบัญชีเงินฝาก" required>
            <InputText
              placeholder="สาขาที่เปิดบัญชีเงินฝาก"
              value={formData.depositBranch ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("depositBranch", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="มูลค่าหลักประกัน (บาท)" required>
            <InputText
              placeholder="มูลค่าหลักประกัน"
              value={formData.collateralValue ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("collateralValue", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน" required>
            <InputText
              placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
              value={formData.collateralAmount ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("collateralAmount", e)}
            />
          </BaseForm>
        </div>
      </div>
    </div>
  );
};
