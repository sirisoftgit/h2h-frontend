import { useEffect, useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import InputText from "../../component/ui/inputtext.component";
import InputDropdown from "../../component/ui/inputdropdown.component";
import Dropdown from "../../component/ui/dropdown.component";

interface IFormData {
  collateralName: string;
  collateralPosition: string;
  witnessAndCertifier1: string;
  witnessAndCertifier2: string;
}
interface IErrorMessage {
  collateralName?: string;
  collateralPosition?: string;
  witnessAndCertifier1?: string;
  witnessAndCertifier2?: string;
}
interface IMockType {
  value: string;
  label: string;
}
interface Props {
  onChange?: (data: any) => void;
}
export const Insuranceform: React.FC<Props> = ({ onChange }) => {
  const [collateralNameDropDown, setCollateralNameDropDown] = useState<
    IMockType[]
  >([
    { value: "001", label: "เอก" },
    { value: "002", label: "สุวัติ" },
  ]);

  const [witnessAndCertifier1DropDown, setWitnessAndCertifier1DropDown] =
    useState<IMockType[]>([
      { value: "001", label: "เด่น" },
      { value: "002", label: "สุเมต" },
      { value: "003", label: "กฤษณา" },
    ]);

  const [formData, setFormData] = useState<IFormData>({
    collateralName: "",
    collateralPosition: "",
    witnessAndCertifier1: "",
    witnessAndCertifier2: "นางสาว สราวลี นันทภักดิ์",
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
      <BaseForm label="ชื่อผู้รับหลักประกัน">
        <div className="w-full">
          <Dropdown
            data={collateralNameDropDown}
            value={formData.collateralName ?? undefined}
            onChange={(val) => handleChange("collateralName", val)}
            labelKey="label"
            valueKey="value"
            placeholder="ระบุชื่อผู้รับหลักประกัน"
          />
        </div>
      </BaseForm>
      <BaseForm label="ตำแหน่งผู้รับหลักประกัน">
        <div className="w-full">
          <InputText
            value={formData.collateralPosition ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("collateralPosition", e)}
            placeholder="ไม่ระบุ"
            disabled
          />
        </div>
      </BaseForm>
      <BaseForm label="ชื่อพยานและผู้รับรอง (1)">
        <div className="w-full">
          <Dropdown
            data={witnessAndCertifier1DropDown}
            value={formData.witnessAndCertifier1 ?? undefined}
            onChange={(val) => handleChange("witnessAndCertifier1", val)}
            labelKey="label"
            valueKey="value"
            placeholder="ระบุชื่อพยานและผู้รับรอง"
          />
        </div>
      </BaseForm>
      <BaseForm label="ชื่อพยานและผู้รับรอง (2)">
        <div className="w-full">
          <InputText
            value={formData.witnessAndCertifier2 ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("witnessAndCertifier2", e)}
            disabled
          />
        </div>
      </BaseForm>
    </div>
  );
};
