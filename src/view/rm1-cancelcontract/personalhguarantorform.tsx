import BaseForm from "../../component/ui/baseform.component";
import InputText from "../../component/ui/inputtext.component";
import { useEffect, useState } from "react";
import Dropdown from "../../component/ui/dropdown.component";

interface IFormData {
  collateralType: string;
  collateralId: number;
  prefixId: number;
  prefixType: string;

  firstname: string;
  lastname: string;
  idCard: string;
  cif: string;

  houseNumber: string;
  village: string;
  building: string;
  roomNumber: string;
  floor: string;
  villageName: string;
  alley: string;
  road: string;
  province: string;
  district: string;
  subDistrict: string;
  postalCode: string;
  phone: string;
  nationality: string;
}
interface IErrorMessage {
  collateralType?: string;
  collateralId?: string;
  prefixId?: string;
  prefixType?: string;

  firstname?: string;
  lastname?: string;
  idCard?: string;
  cif?: string;

  houseNumber?: string;
  village?: string;
  building?: string;
  roomNumber?: string;
  floor?: string;
  villageName?: string;
  alley?: string;
  road?: string;
  province?: string;
  district?: string;
  subDistrict?: string;
  postalCode?: string;
  phone?: string;
  nationality?: string;
}
interface IMockType {
  value: string;
  label: string;
}
interface Props {
  onChange?: (data: any) => void;
}
const PersonalGuarantorForm: React.FC<Props> = ({ onChange }) => {
  const [collateralTypeDropDown, setCollateralTypeDropDown] = useState<
    IMockType[]
  >([
    { value: "personal", label: "บุคคลธรรมดา" },
    { value: "corporate", label: "นิติบุคคล" },
  ]);

  const [prefixTypeDropDown, setPrefixTypeDropDown] = useState<IMockType[]>([
    { value: "mr", label: "นาย" },
    { value: "mrs", label: "นาง" },
    { value: "ms", label: "นางสาว" },
  ]);

  const [provinceDropDown, setProvinceDropDown] = useState<IMockType[]>([
    { value: "001", label: "A" },
    { value: "002", label: "B" },
    { value: "003", label: "C" },
  ]);

  const [districtDropDown, setDistrictTypeDropDown] = useState<IMockType[]>([
    { value: "001", label: "A" },
    { value: "002", label: "B" },
    { value: "003", label: "C" },
  ]);

  const [subDistrictDropDown, setSubDistrictDropDown] = useState<IMockType[]>([
    { value: "001", label: "A" },
    { value: "002", label: "B" },
    { value: "003", label: "C" },
  ]);

  const [postalCodeDropDown, setPostalCodeDropDown] = useState<IMockType[]>([
    { value: "001", label: "A" },
    { value: "002", label: "B" },
    { value: "003", label: "C" },
  ]);

  const [nationalityDropDown, setNationalityDropDown] = useState<IMockType[]>([
    { value: "001", label: "A" },
    { value: "002", label: "B" },
    { value: "003", label: "C" },
  ]);

  const [formData, setFormData] = useState<IFormData>({
    collateralType: "",
    collateralId: 0,
    prefixId: 0,
    prefixType: "",

    firstname: "อัมพิกา",
    lastname: "วรารักษ์",
    idCard: "4697632569658",
    cif: "CIF",

    houseNumber: "",
    village: "",
    building: "",
    roomNumber: "",
    floor: "",
    villageName: "",
    alley: "",
    road: "",
    province: "",
    district: "",
    subDistrict: "",
    postalCode: "",
    phone: "",
    nationality: "",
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
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3">
      <BaseForm label="ประเภทผู้ให้หลักประกัน">
        <Dropdown
          data={collateralTypeDropDown}
          value={formData.collateralId ?? undefined}
          onChange={(val) => handleChange("collateralType", val)}
          labelKey="label"
          valueKey="value"
        />
      </BaseForm>

      <BaseForm label="คำนำหน้าชื่อ">
        <Dropdown
          data={prefixTypeDropDown}
          value={formData.prefixId ?? undefined}
          onChange={(val) => handleChange("prefixType", val)}
          labelKey="label"
          valueKey="value"
        />
      </BaseForm>

      <BaseForm required label="ชื่อ">
        <InputText
          placeholder="ชื่อ"
          value={formData.firstname ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("firstname", e)}
          disabled
        />
      </BaseForm>

      <BaseForm required label="นามสกุล">
        <InputText
          placeholder="นามสกุล"
          value={formData.lastname ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("lastname", e)}
          disabled
        />
      </BaseForm>

      <BaseForm required label="หมายเลขบัตรประจำตัวประชาชน">
        <InputText
          placeholder="13 หลัก"
          maxLength={13}
          value={formData.idCard ?? undefined}
          onChange={(e) => handleChange("idCard", e)}
          disabled
        />
      </BaseForm>

      <BaseForm required label="CIF">
        <InputText
          placeholder="CIF"
          value={formData.cif ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("cif", e)}
          disabled
        />
      </BaseForm>

      {/* ที่อยู่ */}
      <BaseForm label="เลขที่">
        <InputText
          placeholder="เลขที่"
          value={formData.houseNumber ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("houseNumber", e)}
        />
      </BaseForm>
      <BaseForm label="หมู่ที่">
        <InputText
          placeholder="หมู่ที่"
          value={formData.village ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("village", e)}
        />
      </BaseForm>
      <BaseForm label="อาคาร">
        <InputText
          placeholder="อาคาร"
          value={formData.building ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("building", e)}
        />
      </BaseForm>
      <BaseForm label="เลขที่ห้อง">
        <InputText
          placeholder="เลขที่ห้อง"
          value={formData.roomNumber ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("roomNumber", e)}
        />
      </BaseForm>
      <BaseForm label="ชั้นที่">
        <InputText
          placeholder="ชั้นที่"
          value={formData.floor ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("floor", e)}
        />
      </BaseForm>
      <BaseForm label="หมู่บ้าน">
        <InputText
          placeholder="หมู่บ้าน"
          value={formData.villageName ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("villageName", e)}
        />
      </BaseForm>
      <BaseForm label="ตรอก/ซอย">
        <InputText
          placeholder="ตรอก/ซอย"
          value={formData.alley ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("alley", e)}
        />
      </BaseForm>

      <BaseForm label="ถนน">
        <InputText
          placeholder="ถนน"
          value={formData.road ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("road", e)}
        />
      </BaseForm>

      <BaseForm required label="จังหวัด">
        <Dropdown
          data={provinceDropDown}
          value={formData.province ?? undefined}
          onChange={(val) => handleChange("province", val)}
          labelKey="label"
          valueKey="value"
          placeholder="เลือกจังหวัด"
        />
      </BaseForm>

      <BaseForm required label="อำเภอ/เขต">
        <Dropdown
          data={districtDropDown}
          value={formData.district ?? undefined}
          onChange={(val) => handleChange("district", val)}
          labelKey="label"
          valueKey="value"
          placeholder="เลือกอำเภอ/เขต"
        />
      </BaseForm>

      <BaseForm required label="ตำบล/แขวง">
        <Dropdown
          data={subDistrictDropDown}
          value={formData.subDistrict ?? undefined}
          onChange={(val) => handleChange("subDistrict", val)}
          labelKey="label"
          valueKey="value"
          placeholder="เลือกตำบล/แขวง"
        />
      </BaseForm>

      <BaseForm required label="รหัสไปรษณีย์">
        <InputText
          placeholder="รหัสไปรษณีย์"
          value={formData.postalCode ?? undefined}
          onChange={(e) => handleChange("postalCode", e)}
        />
      </BaseForm>

      <BaseForm required label="โทรศัพท์">
        <InputText
          placeholder="เบอร์โทร"
          maxLength={10}
          value={formData.phone ?? undefined}
          onChange={(e) => handleChange("phone", e)}
        />
      </BaseForm>

      <BaseForm required label="สัญชาติ">
        <Dropdown
          data={nationalityDropDown}
          value={formData.nationality ?? undefined}
          onChange={(val) => handleChange("nationality", val)}
          labelKey="label"
          valueKey="value"
          placeholder="เลือกสัญชาติ"
        />
      </BaseForm>
    </div>
  );
};

export default PersonalGuarantorForm;
