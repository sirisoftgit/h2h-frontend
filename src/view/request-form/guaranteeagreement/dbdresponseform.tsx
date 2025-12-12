import { useEffect, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";

interface IFormData {
  requestNumber: string;
  collateralNumber: string;
  status: string;
  rejected: string;
  considerationDate: string;
}
interface IErrorMessage {
  requestNumber?: string;
  collateralNumber?: string;
  status?: boolean;
  rejected?: string;
  considerationDate?: string;
}
interface Props {
  onChange?: (data: any) => void;
}
export const DBDresponseform: React.FC<Props> = ({ onChange }) => {
  const [formData, setFormData] = useState<IFormData>({
    requestNumber: "",
    collateralNumber: "",
    status: "",
    rejected: "",
    considerationDate: "",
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
        <BaseForm label="เลขที่คำขอ">
          <div className="w-full ">
            <InputText
              placeholder="เลขที่คำขอ"
              value={formData.requestNumber ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("requestNumber", e)}
              disabled
            />
          </div>
        </BaseForm>

        <BaseForm label="เลขที่สัญญาหลักประกัน">
          <div className="w-full">
            <InputText
              placeholder="เลขที่สัญญาหลักประกัน"
              value={formData.collateralNumber ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("collateralNumber", e)}
              disabled
            />
          </div>
        </BaseForm>

        <BaseForm label="สถานะคำขอ">
          <div className="w-full ">
            <InputText
              placeholder="สถานะคำขอ"
              value={formData.status ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("status", e)}
              disabled
            />
          </div>
        </BaseForm>

        <BaseForm label="เหตุผลคำขอถูกปฏิเสธ">
          <div className="w-full">
            <InputText
              placeholder="เหตุผลคำขอถูกปฏิเสธ"
              value={formData.rejected ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("rejected", e)}
              disabled
            />
          </div>
        </BaseForm>

        <BaseForm label="วันที่พิจารณา">
          <div className="w-full ">
            <InputText
              placeholder="วันที่พิจารณา"
              value={formData.considerationDate ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("considerationDate", e)}
              disabled
            />
          </div>
        </BaseForm>
      </div>
    </>
  );
};
