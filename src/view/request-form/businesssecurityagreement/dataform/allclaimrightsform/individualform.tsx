import { useEffect, useState } from "react";
import BaseForm from "../../../../../component/ui/baseform.component";
import Dropdown from "../../../../../component/ui/dropdown.component";
import { ICountryMaster } from "../../../../../model/master/masterdata.model";
import RequestFormService from "../../../../../service/requestform.service";
import InputText from "../../../../../component/ui/inputtext.component";
import DatePicker from "../../../../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";
interface IFormData {
  nationality: string;
  identification: string;
  identificationOther: string;
  identificationCode: string;
  identificationDate: string;
  prefixTh: string;
  firstNameTh: string;
  lastNameTh: string;
  prefixEng: string;
  firstNameEng: string;
  lastNameEng: string;
  AssetType: string;
  AssetCode: string;
}
interface IErrorMessage {
  nationality?: string;
  identification?: string;
  identificationOther?: string;
  identificationCode?: string;
  identificationDate?: string;
  prefixTh?: string;
  firstNameTh?: string;
  lastNameTh?: string;
  prefixEng?: string;
  firstNameEng?: string;
  lastNameEng?: string;
  AssetType?: string;
  AssetCode?: string;
}
interface IMockType {
  value: string;
  label: string;
}
interface Props {
  onChange?: (data: any) => void;
}
export const IndividualForm: React.FC<Props> = ({ onChange }) => {
  const [nationalityDropDown, setNationalityDropDown] = useState<
    ICountryMaster[]
  >([]);

  const [dropDown, setDropDown] = useState<IMockType[]>([
    { value: "001", label: "บัญชีออมทรัพย์" },
    { value: "002", label: "บัญชีเงินฝากประจำ" },
    { value: "003", label: "อื่นๆ" },
  ]);

  const [formData, setFormData] = useState<IFormData>({
    nationality: "",
    identification: "",
    identificationOther: "",
    identificationCode: "",
    identificationDate: "",
    prefixTh: "",
    firstNameTh: "",
    lastNameTh: "",
    prefixEng: "",
    firstNameEng: "",
    lastNameEng: "",
    AssetType: "",
    AssetCode: "",
  });

  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  useEffect(() => {
    handleGetData();
    onChange?.(formData);
  }, [formData]);

  const handleGetData = () => {
    RequestFormService.getRegistrationCreate()
      .then((res) => {
        setNationalityDropDown(res.countryClass);
      })
      .catch(() => {});
  };
  return (
    <>
      <div className="w-[calc(50%-8px)]">
        <BaseForm required label="สัญชาติ">
          <Dropdown
            data={nationalityDropDown}
            value={formData.nationality ?? undefined}
            onChange={(val) => handleChange("nationality", val)}
            labelKey="nationalityTh"
            valueKey="countryId"
            placeholder="เลือกสัญชาติ"
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]"></div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm required label="หลักฐานแสดงตัวตน">
          <Dropdown
            data={dropDown}
            value={formData.identification ?? undefined}
            onChange={(val) => handleChange("identification", val)}
            labelKey="label"
            valueKey="value"
            placeholder="หลักฐานแสดงตัวตน"
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm required label="หลักฐานแสดงตัวตน กรณีอื่น">
          <InputText
            placeholder="หลักฐานแสดงตัวตน กรณีอื่น"
            value={formData.identificationOther ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("identificationOther", e)}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm required label="เลขที่หลักฐานแสดงตัวตน">
          <InputText
            placeholder="เลขที่หลักฐานแสดงตัวตน"
            value={formData.identificationCode ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("identificationCode", e)}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="วันที่หมดอายุหลักฐานแสดงตัวตน" required>
          <DatePicker
            pickerType="date"
            value={formData.identificationDate}
            onChange={(val: Dayjs | null) =>
              handleChange(
                "identificationDate",
                val?.format("YYYY-MM-DD") ?? ""
              )
            }
            placeholder="วันที่หมดอายุหลักฐานแสดงตัวตน"
            onClear={() => {
              handleChange("identificationDate", undefined);
            }}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm required label="คำนำหน้าชื่อ">
          <Dropdown
            data={dropDown}
            value={formData.prefixTh ?? undefined}
            onChange={(val) => handleChange("prefixTh", val)}
            labelKey="label"
            valueKey="value"
            placeholder="คำนำหน้าชื่อ"
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]"></div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm required label="ชื่อ">
          <InputText
            placeholder="ชื่อ"
            value={formData.firstNameTh ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("firstNameTh", e)}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm required label="นามสกุล">
          <InputText
            placeholder="นามสกุล"
            value={formData.lastNameTh ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("lastNameTh", e)}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm required label="คำนำหน้าชื่อ (ภาษาอังกฤษ)">
          <Dropdown
            data={dropDown}
            value={formData.prefixEng ?? undefined}
            onChange={(val) => handleChange("prefixEng", val)}
            labelKey="label"
            valueKey="value"
            placeholder="คำนำหน้าชื่อ (ภาษาอังกฤษ)"
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]"></div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm required label="ชื่อ (ภาษาอังกฤษ)">
          <InputText
            placeholder="ชื่อ (ภาษาอังกฤษ)"
            value={formData.firstNameEng ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("firstNameEng", e)}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm required label="นามสกุล (ภาษาอังกฤษ)">
          <InputText
            placeholder="นามสกุล (ภาษาอังกฤษ)"
            value={formData.lastNameEng ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("lastNameEng", e)}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm required label="ประเภทบัญชีเงินฝาก">
          <InputText
            placeholder="ประเภทบัญชีเงินฝาก"
            value={formData.AssetType ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("AssetType", e)}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm required label="เลขที่บัญชีเงินฝาก">
          <InputText
            placeholder="เลขที่บัญชีเงินฝาก"
            value={formData.AssetCode ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("AssetCode", e)}
          />
        </BaseForm>
      </div>
    </>
  );
};
