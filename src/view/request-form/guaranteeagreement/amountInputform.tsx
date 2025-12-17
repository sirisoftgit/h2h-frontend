import { useEffect, useState } from "react";
import InputText from "../../../component/ui/inputtext.component";
import BaseForm from "../../../component/ui/baseform.component";


interface IFormData {
  totalAmount: string;
}
interface IErrorMessage {
  totalAmount?: string;
}
interface Props {
  onChange?: (data: any) => void;
}
export const Amountinputform: React.FC<Props> = ({ onChange }) => {
  const [formData, setFormData] = useState<IFormData>({
    totalAmount: "3,000,000",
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
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3">
        <BaseForm required label="จำนวนเงินที่ใช้เป็นหลักประกันรวม (บาท)">
          <div className="w-full">
            <InputText
              value={formData.totalAmount ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("totalAmount", e)}
              disabled
            />
          </div>
        </BaseForm>
        {/* <BaseForm required label="จำนวนเงินที่ใช้เป็นหลักประกันรวม (ตัวอักษร)"> 
                    <div className="w-full">
                        <InputText
                            placeholder="สามล้านบาทถ้วน"
                            value={""}
                            maxLength={100}
                            disabled={true}
                            onChange={(val: string) => {}}
                        />
                 </div>
                </BaseForm> */}
      </div>
    </>
  );
};
