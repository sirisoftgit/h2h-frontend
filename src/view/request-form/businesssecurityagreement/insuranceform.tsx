import { useEffect, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import Dropdown from "../../../component/ui/dropdown.component";
import RequestFormService from "../../../service/requestform.service";
import {
  IRm1Props,
  IRm2Props,
} from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { useToast } from "../../../component/ui/toastnotify.component";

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
interface Props {
  value?: Partial<IFormData>;
  onChange?: (data: any) => void;
}
export const Insuranceform: React.FC<Props> = ({ onChange }) => {
  const { success, error } = useToast();
  useEffect(() => {
    RequestFormService.getRegistrationCreate()
      .then((res) => {
        setRm2DropDown(res.rm2);
        setRm1DropDown(res.rm1);
      })
      .catch((err) => {
        error({ title: err.error });
      });
  }, []);
  const [rm2DropDown, setRm2DropDown] = useState<
    IRm2Props[]
  >([]);

  const [rm1DropDown, setRm1DropDown] =
    useState<IRm1Props[]>([]);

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
            data={rm2DropDown}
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
            data={rm1DropDown}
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
