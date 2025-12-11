import React, { useEffect, useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import InputDropdown from "../../component/ui/inputdropdown.component";
import InputText from "../../component/ui/inputtext.component";
import DatePicker from "../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";

interface IFormData {
  creditor: string;
  loanAccount: string;
  creditLimit: string;
  amount: string;
  interestRate: string;
  days: string;
}
interface IErrorMessage {
  creditor?: string;
  loanAccount?: string;
  creditLimit?: string;
  amount?: string;
  interestRate?: string;
  days?: string;
}
interface Props {
  onChange?: (data: any) => void;
}
export const Customercreditform: React.FC<Props> = ({onChange}) => {
  const [formData, setFormData] = useState<IFormData>({
    creditor: "",
    loanAccount: "8442531648",
    creditLimit: "1,000,000.00",
    amount: "หนึ่งล้านบ้านถ้วน",
    interestRate: "6.29%",
    days: "",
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
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 mx-3">
      <BaseForm required label="เจ้าหนี้ตามหนังสือสค้ำประกัน">
        <div className="w-full">
          <InputText
            placeholder="เจ้าหนี้ตามหนังสือสค้ำประกัน"
            value={formData.creditor ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("creditor", e)}
          />
        </div>
      </BaseForm>
      <BaseForm required label="เลขบัญชีเงินกู้">
        <div className="w-full">
          <InputText
            placeholder="เลขบัญชีเงินกู้"
            value={formData.loanAccount ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("loanAccount", e)}
            disabled
          />
        </div>
      </BaseForm>

      <BaseForm required label="วันที่เปิดบัญชีเงินกู้">
        <div className="w-full">
          <DatePicker
            pickerType="date"
            value={formData.days}
            onChange={(val: Dayjs | null) =>
              handleChange("days", val?.format("YYYY-MM-DD") ?? "")
            }
            placeholder="วันที่เปิดบัญชีเงินกู้"
            onClear={() => {
              handleChange("days", undefined);
            }}
          />
        </div>
      </BaseForm>
      <BaseForm label="Credit Limit (บาท)">
        <div className="w-full">
          <InputText
            placeholder="100,000.00"
            value={formData.creditLimit ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("creditLimit", e)}
            disabled
          />
        </div>
      </BaseForm>
      <BaseForm label="จำนวนเงิน">
        <div className="w-full">
          <InputText
            placeholder="หนึ่งแสนบาท"
            value={formData.amount ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("amount", e)}
            disabled
          />
        </div>
      </BaseForm>
      <BaseForm required label="อัตราดอกเบี้ย">
        <div className="w-full">
          <InputText
            placeholder="6.2955 %"
            value={formData.interestRate ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("interestRate", e)}
            disabled
          />
        </div>
      </BaseForm>
    </div>
  );
};
