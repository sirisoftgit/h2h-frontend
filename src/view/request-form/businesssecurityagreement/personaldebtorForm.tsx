import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import { useEffect, useRef, useState } from "react";
import Dropdown from "../../../component/ui/dropdown.component";
import {
  ICountryMaster,
  IDistrictMaster,
  IPrefixMaster,
  IProvinceMaster,
  ISubDistrictMaster,
} from "../../../model/master/masterdata.model";
import RequestFormService from "../../../service/requestform.service";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useLoading } from "../../../component/ui/loading.component";
import AddressService from "../../../service/address.service";
import {
  IAddress,
  IIndividualInfo,
  IJuristicInfo,
  IPersonInfo,
  IPersonType,
} from "../../../model/request-form/insuranceregistration/insuranceregistration";

// export interface IFormData {
//   cbsCustomerGroup?: string
//   cifNumber: string;
//   personType: IPersonType;
//   address: IAddress;
//   individualInfo: IIndividualInfo;
//   juristicInfo: IJuristicInfo;
// }

interface IErrorMessage {
  cbsCustomerGroup?: string
  cifNumber?: string;
  personType?: IPersonType;
  address?: IAddress;
  individualInfo?: IIndividualInfo;
  juristicInfo?: IJuristicInfo;
}
interface IMockType {
  value: string;
  label: string;
}
interface Props {
  value?: Partial<IPersonInfo>;
  onChange?: (data: IPersonInfo) => void;
  mode?: "edit" | "view" | undefined;
  id?: number[]
  submited?:boolean
}
const PersonalDebtorForm: React.FC<Props> = ({ onChange, mode, value, id , submited}) => {

  const [prefixTypeDropDown, setPrefixTypeDropDown] = useState<IPrefixMaster[]>([]);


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

  const [formData, setFormData] = useState<Partial<IPersonInfo>>({});

  const [errorMessage, setErrorMessage] = useState<
    Record<string, string | undefined>
  >({});

  const handleChange = (path: (string | number)[], value: any) => {
    setFormData((prev) => {
      const newData = structuredClone(prev);
      let current: any = newData;

      for (let i = 0; i < path.length - 1; i++) {
        const key = path[i];
        if (!current[key]) current[key] = {};
        current = current[key];
      }

      current[path[path.length - 1]] = value;
      return newData;
    });

    setErrorMessage((prev) => {
      const newErr = { ...prev };
      const key = path.join(".");
      if (newErr[key]) newErr[key] = undefined;
      return newErr;
    });
  };

  const isSyncingFromParent = useRef(false);

  const handleGetData = () => {
    if (id && id.length > 0) {
      id.forEach((itemId) => {
        RequestFormService.getRegistrationCreate(itemId)
          .then((res) => {
            setProvinceDropDown(res.provinces);
            setDistrictTypeDropDown(res.districts);
            setSubDistrictDropDown(res.subDistricts);
            setNationalityDropDown(res.countryClass);
            setPrefixTypeDropDown(res.prefixs)
          })
          .catch(() => { });
      })
    }
  };




  useEffect(() => {
     handleGetData();
    if (value) {
      isSyncingFromParent.current = true;
      setFormData(value);
    }
  }, [value]);

  // useEffect(() => {
  //    handleGetData();
  //   if (isSyncingFromParent.current) {
  //     isSyncingFromParent.current = false;
  //     return;
  //   }

  //   onChange?.(formData as IPersonInfo);
  // }, [formData]);



  console.log("nationalityId: ", formData.individualInfo?.nationalityId);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3">
      <BaseForm required label="ประเภทลูกหนี้">
        <InputText
          placeholder="ประเภทลูกหนี้"
          value={formData.personType?.personTypeTh ?? undefined}
          maxLength={51}
          onChange={(val) => handleChange(["personType", "personTypeTh"], val)}
          disabled
        />
      </BaseForm>

      <BaseForm required label="คำนำหน้าชื่อ">
        <Dropdown
          data={prefixTypeDropDown}
          value={formData.individualInfo?.prefixId ?? undefined}
          onChange={(val) =>
            handleChange(["individualInfo", "prefixId"], val)
          }
          labelKey="dbdPrefixNameTh"
          valueKey="prefixId"
          disabled
        />
      </BaseForm>

      <BaseForm required label="ชื่อ">
        <InputText
          placeholder="ชื่อ"
          value={formData.individualInfo?.firstNameTh ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["individualInfo", "firstNameTh"], e)}
          disabled
        />
      </BaseForm>

      <BaseForm required label="นามสกุล">
        <InputText
          placeholder="นามสกุล"
          value={formData.individualInfo?.lastNameTh ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["individualInfo", "lastNameTh"], e)}
          disabled
        />
      </BaseForm>

      <BaseForm required label="หมายเลขบัตรประจำตัวประชาชน">
        <InputText
          placeholder="13 หลัก"
          maxLength={13}
          value={formData.individualInfo?.identificationDocument?.value ?? undefined}
          onChange={(e) =>
            handleChange(["individualInfo", "identificationDocument", "value"], e)
          }
          disabled
        />
      </BaseForm>

      <BaseForm required label="กลุ่ม">
        <InputText
          placeholder="กลุ่ม"
          value={
            formData.cbsCustomerGroup ??
            undefined
          }
          onChange={(e) =>
            handleChange(["cbsCustomerGroup"], e)
          }
          disabled
        />
      </BaseForm>

      <BaseForm required label="CIF">
        <InputText
          placeholder="CIF"
          value={formData.cifNumber ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["CIF"], e)}
          disabled
        />
      </BaseForm>
      <BaseForm></BaseForm>

      {/* ที่อยู่ */}
      <BaseForm required = {true} label="เลขที่">
        <InputText
          placeholder="เลขที่"
          value={formData.address?.addressNumber ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "addressNumber"], e)}
          required
          submited={submited}
        />
      </BaseForm>
      <BaseForm  label="หมู่ที่">
        <InputText
          placeholder="หมู่ที่"
          value={formData.address?.moo ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "moo"], e)}
        />
      </BaseForm>
      <BaseForm label="อาคาร">
        <InputText
          placeholder="อาคาร"
          value={formData.address?.building ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "building"], e)}
        />
      </BaseForm>
      <BaseForm label="เลขที่ห้อง">
        <InputText
          placeholder="เลขที่ห้อง"
          value={formData.address?.roomNumber ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "roomNumber"], e)}
        />
      </BaseForm>
      <BaseForm label="ชั้นที่">
        <InputText
          placeholder="ชั้นที่"
          value={formData.address?.floor ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "floor"], e)}
        />
      </BaseForm>
      <BaseForm label="หมู่บ้าน">
        <InputText
          placeholder="หมู่บ้าน"
          value={formData.address?.village ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "village"], e)}
        />
      </BaseForm>
      <BaseForm label="ตรอก/ซอย">
        <InputText
          placeholder="ตรอก/ซอย"
          value={formData.address?.alley ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "alley"], e)}
        />
      </BaseForm>

      <BaseForm label="ถนน">
        <InputText
          placeholder="ถนน"
          value={formData.address?.road ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "road"], e)}
        />
      </BaseForm>

      {/* <BaseForm required label="จังหวัด">
        <Dropdown
          data={provinceDropDown}
          value={formData.address?.provinceId ?? undefined}
          onChange={(val, data) => {
            if (data) {
              handleChange(["address", "provinceId"], data.provinceId);
              if (data.provinceId !== formData.address?.provinceId) {
                handleChange(["address", "districtId"], undefined);
                setDistrictTypeDropDown([]);
              }
            } else {
              handleChange(["address", "provinceId"], undefined);
              handleChange(["address", "districtId"], undefined);
              setDistrictTypeDropDown([]);
            }
          }}
          labelKey="dbdProvinceName"
          valueKey="provinceId"
          placeholder="เลือกจังหวัด"
          onClear={() => {
            handleChange(["address", "provinceId"], undefined);
            handleChange(["address", "districtId"], undefined);
            handleChange(["address", "subDistrictId"], undefined);
          }}
        />
      </BaseForm>

      <BaseForm required label="อำเภอ/เขต">
        <Dropdown
          data={districtDropDown}
          value={formData.address?.districtId ?? undefined}
          onChange={(val) => handleChange(["address", "districtId"], val)}
          labelKey="dbdDistrictName"
          valueKey="districtId"
          placeholder="เลือกอำเภอ/เขต"
          onClear={() => {
            handleChange(["address", "districtId"], undefined);
            handleChange(["address", "subDistrictId"], undefined);
          }}
          onOpen={() => {
            if (!formData.address?.provinceId) {
              setDistrictTypeDropDown([]);
              setSubDistrictDropDown([]);
            } else {
              AddressService.getDistrictMasterByProvinceId(
                formData.address.provinceId
              )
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
          value={formData.address?.subDistrictId ?? undefined}
          onChange={(val) => handleChange(["address", "subDistrictId"], val)}
          labelKey="dbdSubDistrictName"
          valueKey="subDistrictId"
          placeholder="เลือกตำบล/แขวง"
          onClear={() => handleChange(["address", "subDistrictId"], undefined)}
          onOpen={() => {
            if (!formData.address?.districtId) {
              setSubDistrictDropDown([]);
            } else {
              AddressService.getSubDistrictByDistrictId(
                formData.address?.districtId
              )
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
          value={formData.address?.postalCode ?? undefined}
          onChange={(e) => handleChange(["address", "postalCode"], e)}
        />
      </BaseForm> */}

      <BaseForm required={true} label="จังหวัด">
        <Dropdown
          data={provinceDropDown}
          value={
            formData?.address?.provinceId ??
            undefined
          }
          onChange={(val, data) => {
            if (data) {
              handleChange(
                ["address", "provinceId"],
                data.provinceId
              );
              if (
                data.provinceId !==
                formData?.address?.provinceId
              ) {
                handleChange(
                  ["address", "districtId"],
                  undefined
                );
                setDistrictTypeDropDown([]);
              }
            } else {
              handleChange(
                ["address", "provinceId"],
                undefined
              );
              handleChange(
                ["address", "districtId"],
                undefined
              );
              setDistrictTypeDropDown([]);
            }
          }}
          labelKey="dbdProvinceName"
          valueKey="provinceId"
          placeholder="เลือกจังหวัด"
          onClear={() => {
            handleChange(
              ["address", "provinceId"],
              undefined
            );
            handleChange(
              ["address", "districtId"],
              undefined
            );
            handleChange(
              ["address", "subDistrictId"],
              undefined
            );
            handleChange(
              ["address", "postalCode"],
              undefined
            );
          }}
          required
          submited={submited}
        />
      </BaseForm>



      <BaseForm required={true} label="อำเภอ/เขต">
        <Dropdown
          data={districtDropDown}
          value={
            formData?.address?.districtId ??
            undefined
          }
          onChange={(val) =>
            handleChange(
              ["address", "districtId"],
              val
            )
          }
          labelKey="dbdDistrictName"
          valueKey="districtId"
          placeholder="เลือกอำเภอ/เขต"
          onClear={() => {
            handleChange(
              ["address", "districtId"],
              undefined
            );
            handleChange(
              ["address", "subDistrictId"],
              undefined
            );
            handleChange(
              ["address", "postalCode"],
              undefined
            );
          }}
          onOpen={() => {
            if (
              !formData?.address?.provinceId
            ) {
              setDistrictTypeDropDown([]);
              setSubDistrictDropDown([]);
            } else {
              AddressService.getDistrictMasterByProvinceId(
                formData?.address?.provinceId
              )
                .then((res) => {
                  setDistrictTypeDropDown(res.district);
                })
                .catch((err) => {
                  error({ title: err.error });
                });
            }
          }}
          required
          submited={submited}
        />
      </BaseForm>



      <BaseForm required={true} label="ตำบล/แขวง">
        <Dropdown
          data={subDistrictDropDown}
          value={
            formData?.address?.subDistrictId ??
            undefined
          }
          onChange={(val) =>
            handleChange(
              ["address", "subDistrictId"],
              val
            )
          }
          labelKey="dbdSubDistrictName"
          valueKey="subDistrictId"
          placeholder="เลือกตำบล/แขวง"
          onClear={() => {
            handleChange(
              ["address", "subDistrictId"],
              undefined
            );
            handleChange(
              ["address", "postalCode"],
              undefined
            );
          }}
          onOpen={() => {
            if (
              !formData?.address?.districtId
            ) {
              setSubDistrictDropDown([]);
            } else {
              AddressService.getSubDistrictByDistrictId(
                formData?.address?.districtId
              )
                .then((res) => {
                  setSubDistrictDropDown(res.subDistricts);
                })
                .catch((err) => {
                  error({ title: err.error });
                });
            }
          }}
          required
          submited={submited}
        />
      </BaseForm>



      <BaseForm required={true} label="รหัสไปรษณีย์">
        <InputText
          placeholder="รหัสไปรษณีย์"
          value={formData?.address?.postalCode ?? undefined}
          maxLength={5}
          onChange={(e) =>
            handleChange(["address", "postalCode"], e)
          }
          required
          submited={submited}
        />
      </BaseForm>

      <BaseForm required label="โทรศัพท์">
        <InputText
          placeholder="เบอร์โทร"
          maxLength={10}
          value={formData.individualInfo?.phoneNumber ?? undefined}
          onChange={(e) => handleChange(["individualInfo", "phoneNumber"], e)}
        />
      </BaseForm>

      <BaseForm label="สัญชาติ">
        <Dropdown
          data={nationalityDropDown}
          value={formData.individualInfo?.nationalityId ?? undefined}
          onChange={(val) =>
            handleChange(["individualInfo", "nationalityId"], val)
          }
          labelKey="nationalityTh"
          valueKey="countryId"
          placeholder="เลือกสัญชาติ"
        />
      </BaseForm>
    </div>
  );
};

export default PersonalDebtorForm;
