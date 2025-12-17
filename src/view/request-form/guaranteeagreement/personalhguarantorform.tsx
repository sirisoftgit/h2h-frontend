import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import { useEffect, useState } from "react";
import Dropdown from "../../../component/ui/dropdown.component";
import RequestFormService from "../../../service/requestform.service";
import {
  ICountryMaster,
  IDistrictMaster,
  IProvinceMaster,
  ISubDistrictMaster,
} from "../../../model/master/masterdata.model";
import AddressService from "../../../service/address.service";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useLoading } from "../../../component/ui/loading.component";

interface IFormData {
  personTypeTh: string;
  collateralId: number;
  prefixId: number;
  prefixTh: string;

  firstNameTh: string;
  lastNameTh: string;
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
  provinceId: number;
  districtId: number;
  subDistrictId: number;
  postalCode: string;
  phone: string;
  nationality: string;
}
interface IErrorMessage {
  personTypeTh?: string;
  collateralId?: string;
  prefixId?: string;
  prefixTh?: string;

  firstNameTh?: string;
  lastNameTh?: string;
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
  provinceId?: string;
  districtId?: string;
  subDistrictId?: string;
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
  const [prefixTypeDropDown, setPrefixTypeDropDown] = useState<IMockType[]>([
    { value: "mr", label: "นาย" },
    { value: "mrs", label: "นาง" },
    { value: "ms", label: "นางสาว" },
  ]);

  const { success, error } = useToast();
  const { showLoading, hideLoading } = useLoading();

  const [provinceDropDown, setProvinceDropDown] = useState<IProvinceMaster[]>(
    []
  );

  const [districtDropDown, setDistrictTypeDropDown] = useState<
    IDistrictMaster[]
  >([]);

  const [subDistrictDropDown, setSubDistrictDropDown] = useState<
    ISubDistrictMaster[]
  >([]);

  const [nationalityDropDown, setNationalityDropDown] = useState<
    ICountryMaster[]
  >([]);

  const [formData, setFormData] = useState<IFormData>({
    personTypeTh: "บุคคลธรรมดา",
    collateralId: 0,
    prefixId: 0,
    prefixTh: "",

    firstNameTh: "อัมพิกา",
    lastNameTh: "วรารักษ์",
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
    provinceId: 0,
    districtId: 0,
    subDistrictId: 0,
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
    handleGetData();
    onChange?.(formData);
  }, [formData]);

  const handleGetData = () => {
    RequestFormService.getRegistrationCreate()
      .then((res) => {
        console.log("Branch: ", res);
        setProvinceDropDown(res.provinces);
        setDistrictTypeDropDown(res.districts);
        setSubDistrictDropDown(res.subDistricts);
        setNationalityDropDown(res.countryClass);
      })
      .catch(() => {});
  };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3">
      <BaseForm label="ประเภทผู้ให้หลักประกัน">
        <InputText
          value={formData.personTypeTh ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("personTypeTh", e)}
          disabled
        />
      </BaseForm>

      <BaseForm label="คำนำหน้าชื่อ">
        <Dropdown
          data={prefixTypeDropDown}
          value={formData.prefixId ?? undefined}
          onChange={(val) => handleChange("prefixTh", val)}
          labelKey="label"
          valueKey="value"
          disabled
        />
      </BaseForm>

      <BaseForm required label="ชื่อ">
        <InputText
          placeholder="ชื่อ"
          value={formData.firstNameTh ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("firstNameTh", e)}
          disabled
        />
      </BaseForm>

      <BaseForm required label="นามสกุล">
        <InputText
          placeholder="นามสกุล"
          value={formData.lastNameTh ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange("lastNameTh", e)}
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
          value={formData.provinceId ?? undefined}
          onChange={(val, data) => {
            if (data) {
              handleChange("provinceId", data.provinceId);
              if (data.provinceId !== formData.provinceId) {
                handleChange("districtId", undefined);
                setDistrictTypeDropDown([]);
                setSubDistrictDropDown([]);
              }
            } else {
              handleChange("provinceId", undefined);
              handleChange("districtId", undefined);
              handleChange("subDistrictId", undefined);
              setDistrictTypeDropDown([]);
              setSubDistrictDropDown([]);
            }
          }}
          labelKey="dbdProvinceName"
          valueKey="provinceId"
          placeholder="เลือกจังหวัด"
          onClear={() => {
            handleChange("provinceId", undefined);
            handleChange("districtId", undefined);
            handleChange("subDistrictId", undefined);
          }}
        />
      </BaseForm>

      <BaseForm required label="อำเภอ/เขต">
        <Dropdown
          data={districtDropDown}
          value={formData.districtId ?? undefined}
          onChange={(val) => handleChange("districtId", val)}
          labelKey="dbdDistrictName"
          valueKey="districtId"
          placeholder="เลือกอำเภอ/เขต"
          onClear={() => {
            handleChange("districtId", undefined);
            handleChange("subDistrictId", undefined);
          }}
          onOpen={() => {
            if (!formData.provinceId) {
              setDistrictTypeDropDown([]);
              setSubDistrictDropDown([]);
            } else {
              AddressService.getDistrictMasterByProvinceId(formData.provinceId)
                .then((res) => {
                  setDistrictTypeDropDown(res.district);
                })
                .catch((err) => {
                  error({ title: err.error });
                });
            }
          }}
        />
      </BaseForm>

      <BaseForm required label="ตำบล/แขวง">
        <Dropdown
          data={subDistrictDropDown}
          value={formData.subDistrictId ?? undefined}
          onChange={(val, data) => {
            if (data) {
              handleChange("subDistrictId", data.subDistrictId);
            } else {
              handleChange("subDistrictId", undefined);
            }
          }}
          labelKey="dbdSubDistrictName"
          valueKey="subDistrictId"
          placeholder="เลือกตำบล/แขวง"
          onClear={() => handleChange("subDistrictId", undefined)}
          onOpen={() => {
            if (!formData.districtId) {
              setSubDistrictDropDown([]);
            } else {
              AddressService.getSubDistrictByDistrictId(formData.districtId)
                .then((res) => {
                  setSubDistrictDropDown(res.subDistricts);
                })
                .catch((err) => {
                  error({ title: err.error });
                });
            }
          }}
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
          labelKey="nationalityTh"
          valueKey="countryId"
          placeholder="เลือกสัญชาติ"
        />
      </BaseForm>
    </div>
  );
};

export default PersonalGuarantorForm;
