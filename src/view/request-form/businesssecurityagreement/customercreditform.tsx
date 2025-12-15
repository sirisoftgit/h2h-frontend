import React, { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import DatePicker from "../../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";

interface IFormData {
  loanContractDate: string;
  loanContractNumber: string;
  requestFormId: number;
  createDate: string;
  branchId: number;

  creditor: string;
  creditLimit: string;
  amount: string;
  interestRate: string;
}
interface IErrorMessage {
  loanContractDate?: string;
  loanContractNumber?: string;
  requestFormId?: string;
  createDate?: string;
  branchId?: number;

  creditor?: string;
  creditLimit?: string;
  amount?: string;
  interestRate?: string;
}
interface Props {
  value?: Partial<IFormData>;
  mode?: string | undefined;
  onChange?: (data: IFormData) => void;
}
export const Customercreditform: React.FC<Props> = ({
  onChange,
  mode,
  value,
}) => {
  const [formData, setFormData] = useState<Partial<IFormData>>({});

  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };
  const isSyncingFromParent = useRef(false);
  useEffect(() => {
    if (value) {
      isSyncingFromParent.current = true;
      setFormData(value);
    }
  }, [value]);

  useEffect(() => {
    if (isSyncingFromParent.current) {
      isSyncingFromParent.current = false;
      return;
    }
    onChange?.(formData as IFormData);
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
            value={formData.loanContractNumber ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("loanContractNumber", e)}
            disabled
          />
        </div>
      </BaseForm>

      <BaseForm required label="วันที่เปิดบัญชีเงินกู้">
        <div className="w-full">
          <DatePicker
            pickerType="date"
            value={formData.loanContractDate}
            onChange={(val: Dayjs | null) =>
              handleChange(
                "loanContractDate",
                val ? val.format("YYYY-MM-DDTHH:mm:ssZ") : undefined
              )
            }
            placeholder="วันที่เปิดบัญชีเงินกู้"
            onClear={() => {
              handleChange("loanContractDate", undefined);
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
