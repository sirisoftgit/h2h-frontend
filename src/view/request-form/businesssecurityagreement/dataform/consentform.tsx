import { useState } from "react";
import BaseForm from "../../../../component/ui/baseform.component";
import InputText from "../../../../component/ui/inputtext.component";
import DatePicker from "../../../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";
import InputTextArea from "../../../../component/ui/inputtextarea.component";

interface IFormData {
  organizationName: string;
  bookName: string;
  bookNumber: string;
  details: string;

  days: string;
}
interface IErrorMessage {
  organizationName?: string;
  bookName?: string;
  bookNumber?: string;
  details?: string;

  days?: string;
}

export const ConsentForm: React.FC = () => {
  const [formData, setFormData] = useState<IFormData>({
    organizationName: "",
    bookName: "",
    bookNumber: "",
    details: "",
    days: "",
  });

  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };
  return (
    <>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ชื่อหน่วยงาน" required>
          <InputText
            placeholder="ชื่อหน่วยงาน"
            value={formData.organizationName ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("organizationName", e)}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ชื่อหนังสือ" required>
          <InputText
            placeholder="ชื่อหนังสือ"
            value={formData.bookName ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("bookName", e)}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="เลขที่หนังสือ" required>
          <InputText
            placeholder="เลขที่หนังสือ"
            value={formData.bookNumber ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("bookNumber", e)}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="วันที่หนังสือ" required>
          <DatePicker
            pickerType="date"
            value={formData.days}
            onChange={(val: Dayjs | null) =>
              handleChange("days", val?.format("YYYY-MM-DD") ?? "")
            }
            placeholder="วันที่หนังสือ"
            onClear={() => {
              handleChange("days", undefined);
            }}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(1000%-8px)]">
        <BaseForm label="รายละเอียดอื่น" required>
          <InputTextArea
            placeholder="รายละเอียดอื่น"
            value={formData.details ?? undefined}
            onChange={(e) => handleChange("details", e)}
          />
        </BaseForm>
      </div>
    </>
  );
};
