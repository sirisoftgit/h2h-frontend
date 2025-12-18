import { useEffect, useState } from "react";
import BaseForm from "../../../../component/ui/baseform.component";
import InputText from "../../../../component/ui/inputtext.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";

interface IFormData {
  depositType: string;
  depositNumber: string;
  jointName: string;
  depositBranch: string;
  collateralValue: number;
  collateralAmount: number;
}
interface IErrorMessage {
  depositType?: string;
  depositNumber?: string;
  jointName?: string;
  depositBranch?: string;
  collateralValue?: number;
  collateralAmount?: number;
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
    collateralValue: 0,
    collateralAmount: 0,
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
                <InputNumberFormat
                  placeholder="มูลค่าหลักประกัน"
                  value={formData?.collateralValue}
                  onChange={(val) =>
                    handleChange("collateralValue", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)" required>
                <InputText
                  placeholder="มูลค่าหลักประกัน (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(formData?.collateralValue ?? 0)}
                disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required>
                <InputNumberFormat
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                  value={formData?.collateralAmount}
                  onChange={(val) =>
                    handleChange("collateralAmount", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
                <InputText
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(formData?.collateralAmount ?? 0)}
                disabled
                />
              </BaseForm>
            </div>
      </div>
    </div>
  );
};
