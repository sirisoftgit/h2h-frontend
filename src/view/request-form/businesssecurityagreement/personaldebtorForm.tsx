import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import { useEffect, useRef, useState } from "react";
import Dropdown from "../../../component/ui/dropdown.component";
import {
  ICountryMaster,
  IDistrictMaster,
  IJuristicType,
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
  IJuristicSignatory,
  IPersonInfo,
  IPersonType,
} from "../../../model/request-form/insuranceregistration/insuranceregistration";
import DataTable from "../../../component/ui/datatable.component";
import DataTableEdit from "../../../component/ui/datatableedit.component";
import { INPUT_CONTROL } from "../../../const/requestform.const";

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
// interface IMockType {
//   value: string;
//   label: string;
// }
interface Props {
  value: Partial<IPersonInfo>;
  onChange?: React.Dispatch<React.SetStateAction<IPersonInfo>>;
  id?: number[]
  submited?: boolean
  isEdit: boolean
  status?: number
  cbsLoanProductSubTypeId?: number
  cbsLoanProductTypeId?: number
  lps?: boolean
}
const PersonalDebtorForm: React.FC<Props> = ({ onChange, value, id, cbsLoanProductSubTypeId, cbsLoanProductTypeId, submited, isEdit, status = 0, lps = false }) => {

  const [prefixTypeDropDown, setPrefixTypeDropDown] = useState<IPrefixMaster[]>([]);



  const [juristicSignatories, setJuristicSignatories] = useState<IJuristicSignatory[]>([])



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

  const [juristicTypeDropDown, setJuristicTypeDropDown] = useState<
    IJuristicType[]
  >([]);

  // const [formData, setFormData] = useState<Partial<IPersonInfo>>({});

  const [errorMessage, setErrorMessage] = useState<
    Record<string, string | undefined>
  >({});


  // const handleChange = (
  //   path: string[],
  //   valueInput: any
  // ) => {
  //   const newValue = structuredClone(value)

  //   let obj: any = newValue
  //   for (let i = 0; i < path.length - 1; i++) {
  //     obj[path[i]] ??= {}
  //     obj = obj[path[i]]
  //   }

  //   obj[path[path.length - 1]] = valueInput
  //   onChange?.(newValue)
  // }
  const handleChange = (path: string | string[], valueInput: any) => {
    const keys = Array.isArray(path) ? path : [path];

    onChange?.((prev) => {
      const updated: any = { ...(prev ?? {}) };
      let current: any = updated;

      for (let i = 0; i < keys.length - 1; i++) {
        const k = keys[i];

        if (!current[k] || typeof current[k] !== "object") {
          current[k] = {};
        } else {
          current[k] = { ...current[k] };
        }

        current = current[k];
      }

      current[keys[keys.length - 1]] = valueInput;

      return updated;
    });
  };


  const isSyncingFromParent = useRef(false);

  const handleGetData = () => {
    if (id && id.length > 0) {
      id.forEach((itemId) => {
        RequestFormService.getRegistrationCreate(itemId, undefined, undefined, 'provinces')
          .then((res) => {
            setProvinceDropDown(res.provinces);
            setDistrictTypeDropDown(res.districts);
            setSubDistrictDropDown(res.subDistricts);
            setNationalityDropDown(res.countryClass);
            setJuristicTypeDropDown(res.juristic)
            setPrefixTypeDropDown(res.prefixs)
          })
          .catch(() => { });
      })
    }
  };




  useEffect(() => {
    handleGetData();
    // if (value) {
    //   isSyncingFromParent.current = true;
    //   setFormData(value);
    // }
  }, [value]);

  useEffect(() => {
    const provinceId = value?.address?.provinceId;

    if (!provinceId) {
      setDistrictTypeDropDown([]);
      setSubDistrictDropDown([]);
      return;
    }

    RequestFormService.getRegistrationCreate(
      undefined,
      provinceId,
      undefined
    )
      .then((res) => {
        setDistrictTypeDropDown(res.districts);
      })
      .catch((err) => {
        error({ title: err.error });
      });
  }, [value?.address?.provinceId]);

  useEffect(() => {
    const districtId = value?.address?.districtId;

    if (!districtId) {
      setSubDistrictDropDown([]);
      return;
    }

    RequestFormService.getRegistrationCreate(undefined, undefined, districtId)
      .then((res) => {
        setSubDistrictDropDown(res.subDistricts);
      })
      .catch((err) => {
        error({ title: err.error });
      });
  }, [value?.address?.districtId]);


  // useEffect(() => {
  //    handleGetData();
  //   if (isSyncingFromParent.current) {
  //     isSyncingFromParent.current = false;
  //     return;
  //   }

  //   onChange?.(formData as IPersonInfo);
  // }, [formData]);


  const Is = value.personType?.personTypeId === 2


  const Isju = value.juristicInfo?.juristicTypeId === 10

  const Is35 = cbsLoanProductTypeId === 10 && cbsLoanProductSubTypeId === 46 || cbsLoanProductTypeId === 3 && cbsLoanProductSubTypeId === 23


  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3">
      <BaseForm required label="ประเภทลูกหนี้">
        <InputText
          placeholder="ประเภทลูกหนี้"
          value={value.personType?.personTypeTh ?? undefined}
          maxLength={51}
          required
          lpssubmited={lps}
          onChange={(val) => handleChange(["personType", "personTypeTh"], val)}
          disabled
        />
      </BaseForm>
      {!Is && (
        <BaseForm required label="คำนำหน้าชื่อ">
          <Dropdown
            data={prefixTypeDropDown}
            value={value.individualInfo?.prefixThId ?? undefined}
            onChange={(val) =>
              handleChange(["individualInfo", "prefixId"], val)
            }
            required
            lpssubmited={lps}
            labelKey="dbdPrefixNameTh"
            valueKey="prefixId"
            disabled
          />
        </BaseForm>
      )}
      {Is && (
        <div> </div>
      )}
      {Is && (
        <BaseForm required={true} label="ประเภทนิติบุคคล">
          <Dropdown
            data={juristicTypeDropDown}
            placeholder="ประเภทนิติบุคคล"
            value={value.juristicInfo?.juristicTypeId}
            onChange={(e, data) => {
              const juristicType = value.juristicInfo?.juristicTypeId;

              const nextJuristicType = data ? data.juristicTypeId : undefined;

              handleChange(["juristicInfo", "juristicTypeId"], nextJuristicType)

              if (juristicType !== nextJuristicType) {
                handleChange(["juristicInfo", "juristicTypeOtherValue"], undefined);
              }
            }
            }
            labelKey="juristicName"
            valueKey="juristicTypeId"
            required
            submited={submited}
            lpssubmited={lps}
            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
          />
        </BaseForm>
      )}

      {!Is && (
        <BaseForm required label="ชื่อ">
          <InputText
            placeholder="ชื่อ"
            value={value.individualInfo?.firstNameTh ?? undefined}
            maxLength={51}
            required
            lpssubmited={lps}
            onChange={(e) => handleChange(["individualInfo", "firstNameTh"], e)}
            disabled
          />
        </BaseForm>
      )}
      {Is && (
        <BaseForm label="ประเภทนิติบุคคลอื่นๆ">
          <InputText
            placeholder="ประเภทนิติบุคคลอื่นๆ"
            value={value.juristicInfo?.juristicTypeOtherValue ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange(["juristicInfo", "juristicTypeOtherValue"], e)}
            disabled={!Isju || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
          />
        </BaseForm>
      )}
      {!Is && (
        <BaseForm required label="นามสกุล">
          <InputText
            placeholder="นามสกุล"
            value={value.individualInfo?.lastNameTh ?? undefined}
            maxLength={51}
            required
            lpssubmited={lps}
            onChange={(e) => handleChange(["individualInfo", "lastNameTh"], e)}
            disabled
          />
        </BaseForm>
      )}

      {Is && (
        <BaseForm required={true} label="ชื่อนิติบุคคล">
          <InputText
            placeholder="ชื่อนิติบุคคล"
            value={value.juristicInfo?.juristicNameTh ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange(["juristicInfo", "juristicNameTh"], e)}
            required
            submited={submited}
            lpssubmited={lps}
            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
          />
        </BaseForm>
      )}
      {!Is && (
        <BaseForm required label="หมายเลขบัตรประจำตัวประชาชน">
          <InputText
            placeholder="13 หลัก"
            maxLength={13}
            value={value.individualInfo?.identificationDocument?.value ?? undefined}
            onChange={(e) =>
              handleChange(["individualInfo", "identificationDocument", "value"], e)
            }
            required
            lpssubmited={lps}
            disabled
          />
        </BaseForm>
      )}


      {/* {(!Is && !Is35) && (
        <BaseForm required label="กลุ่ม">
          <InputText
            placeholder="กลุ่ม"
            value={
              value.cbsCustomerGroup ??
              undefined
            }
            onChange={(e) =>
              handleChange(["cbsCustomerGroup"], e)
            }
            disabled
          />
        </BaseForm>
      )} */}

      {(!Is && !Is35) && (
        <div> </div>
      )}

      {Is && (
        <div> </div>
      )}

      {/* {Is && (
        <InputText />
      )} */}

      {/*ซ้อนผู้มีอำนาจลงนาม */}
      {Is && !Is && (
        <div className="w-full col-span-2">
          <DataTableEdit
            addButtonText="เพิ่ม"
            showAdd={!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (value?.juristicInfo?.juristicSignatory?.length ?? 0) == 3)}
            showAction={!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)))}
            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
            addFunction={() => {
              const prev = value?.juristicInfo?.juristicSignatory ?? []
              handleChange(["juristicInfo", "juristicSignatory"], [
                ...prev,
                { juristicSignatoryID: 0, signatoryName: "", juristicInfoID: 0 },
              ])
            }}
            showDelete
            deleteFunction={(_, index) => {
              const prev = value?.juristicInfo?.juristicSignatory ?? []
              const next = prev.slice()
              next.splice(index, 1)
              handleChange(["juristicInfo", "juristicSignatory"], next)
            }}
            onChange={(newRow, index) => {
              const prev = value?.juristicInfo?.juristicSignatory ?? []
              const next = [...prev]
              next[index] = newRow
              handleChange(["juristicInfo", "juristicSignatory"], next)
            }}
            data={value?.juristicInfo?.juristicSignatory ?? []}
            columns={[
              {
                header: "ชื่อผู้มีอำนาจลงนาม",
                key: "signatoryName",
                required: true,
                class: "font-medium whitespace-nowrap min-w-[800px]",
                placeHolder: "ชื่อผู้มีอำนาจลงนาม",
                maxLength: 51,
              },
            ]}
            lpssubmited={lps}
            submited={submited}
          />
        </div>
      )}



      <BaseForm required label="CIF">
        <InputText
          placeholder="CIF"
          value={value.cifNumber ?? undefined}
          maxLength={51}
          required
          lpssubmited={lps}
          onChange={(e) => handleChange(["CIF"], e)}
          disabled
        />
      </BaseForm>

      {!Is35 && (
        <BaseForm></BaseForm>
      )}


      {/* ที่อยู่ */}
      <BaseForm required={true} label="เลขที่">
        <InputText
          placeholder="เลขที่"
          value={value.address?.addressNumber ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "addressNumber"], e)}
          required
          submited={submited}
          lpssubmited={lps}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>
      <BaseForm label="หมู่ที่">
        <InputText
          placeholder="หมู่ที่"
          value={value.address?.moo ?? undefined}
          maxLength={3}
          onChange={(e) => handleChange(["address", "moo"], e)}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>
      <BaseForm label="อาคาร">
        <InputText
          placeholder="อาคาร"
          value={value.address?.building ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "building"], e)}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>
      <BaseForm label="เลขที่ห้อง">
        <InputText
          placeholder="เลขที่ห้อง"
          value={value.address?.roomNumber ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "roomNumber"], e)}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>
      <BaseForm label="ชั้นที่">
        <InputText
          placeholder="ชั้นที่"
          value={value.address?.floor ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "floor"], e)}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>
      <BaseForm label="หมู่บ้าน">
        <InputText
          placeholder="หมู่บ้าน"
          value={value.address?.village ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "village"], e)}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>
      <BaseForm label="ตรอก/ซอย">
        <InputText
          placeholder="ตรอก/ซอย"
          value={value.address?.alley ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "alley"], e)}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>

      <BaseForm label="ถนน">
        <InputText
          placeholder="ถนน"
          value={value.address?.road ?? undefined}
          maxLength={51}
          onChange={(e) => handleChange(["address", "road"], e)}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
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
            value?.address?.provinceId ??
            undefined
          }
          onChange={(val, data) => {
            const prevProvinceId = value?.address?.provinceId;

            // ถ้าเลือกค่าใหม่ (หรือเลือกจาก list)
            const nextProvinceId = data ? data.provinceId : undefined;

            // set จังหวัด
            handleChange(["address", "provinceId"], nextProvinceId);

            // ✅ ถ้าเปลี่ยนจังหวัดจริง ๆ ให้ล้าง chain ลงไปทั้งหมด
            if (nextProvinceId !== prevProvinceId) {
              handleChange(["address", "districtId"], undefined);
              handleChange(["address", "subDistrictId"], undefined);
              handleChange(["address", "postalCode"], undefined);

              setDistrictTypeDropDown([]);
              setSubDistrictDropDown([]);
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
          lpssubmited={lps}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>



      <BaseForm required={true} label="อำเภอ/เขต">
        <Dropdown
          data={districtDropDown}
          value={
            value?.address?.districtId ??
            undefined
          }
          onChange={(val) => {
            const prevDistrictId = value?.address?.districtId;
            const nextDistrictId = val ?? undefined;

            handleChange(["address", "districtId"], nextDistrictId);

            // ✅ ถ้าเปลี่ยนอำเภอจริง ๆ → ล้างตำบล/รหัสไปรษณีย์
            if (nextDistrictId !== prevDistrictId) {
              handleChange(["address", "subDistrictId"], undefined);
              handleChange(["address", "postalCode"], undefined);
              setSubDistrictDropDown([]);
            }
          }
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
              !value?.address?.provinceId
            ) {
              setDistrictTypeDropDown([]);
              setSubDistrictDropDown([]);
            } else {
              RequestFormService.getRegistrationCreate(undefined,
                value?.address?.provinceId, undefined
              )
                .then((res) => {
                  setDistrictTypeDropDown(res.districts);
                })
                .catch((err) => {
                  error({ title: err.error });
                });
            }
          }}
          required
          submited={submited}
          lpssubmited={lps}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>



      <BaseForm required={true} label="ตำบล/แขวง">
        <Dropdown
          data={subDistrictDropDown}
          value={
            value?.address?.subDistrictId ??
            undefined
          }
          onChange={(val, data) => {
            handleChange(
              ["address", "subDistrictId"],
              val
            )
            handleChange(["address", "postalCode"], data?.postalCode);
          }}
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
              !value?.address?.districtId
            ) {
              setSubDistrictDropDown([]);
            } else {
              RequestFormService.getRegistrationCreate(undefined, undefined,
                value?.address?.districtId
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
          lpssubmited={lps}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>



      <BaseForm required={true} label="รหัสไปรษณีย์">
        <InputText
          placeholder="รหัสไปรษณีย์"
          value={value?.address?.postalCode ?? undefined}
          maxLength={5}
          onChange={(e) =>
            handleChange(["address", "postalCode"], e)
          }
          required
          submited={submited}
          lpssubmited={lps}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>

      {!Is && <BaseForm required={true} label="โทรศัพท์">
        <InputText
          placeholder="เบอร์โทร"
          maxLength={10}
          value={value.individualInfo?.phoneNumber ?? undefined}
          onChange={(e) => handleChange(["individualInfo", "phoneNumber"], e)}
          required
          submited={submited}
          lpssubmited={lps}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>}

      {Is && <BaseForm required={true} label="โทรศัพท์ (ที่ทำงาน)">
        <InputText
          placeholder="เบอร์โทร"
          maxLength={10}
          value={value.juristicInfo?.phoneNumber ?? undefined}
          onChange={(e) => handleChange(["juristicInfo", "phoneNumber"], e)}
          required
          submited={submited}
          lpssubmited={lps}
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>}

      {!Is && <BaseForm label="สัญชาติ">
        <Dropdown
          data={nationalityDropDown}
          value={value.individualInfo?.nationalityId ?? undefined}
          onChange={(val) =>
            handleChange(["individualInfo", "nationalityId"], val)
          }
          labelKey="nationalityTh"
          valueKey="countryId"
          placeholder="เลือกสัญชาติ"
          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
        />
      </BaseForm>}

      {Is && <BaseForm required={true} label="เลขทะเบียนนิติบุคคล">
        <InputText
          placeholder="เลขทะเบียนนิติบุคคล"
          maxLength={10}
          value={value.juristicInfo?.registrationNumber ?? undefined}
          required
          submited={submited}
          lpssubmited={lps}
          onChange={(e) => handleChange(["juristicInfo", "registrationNumber"], e)}
          disabled
        />
      </BaseForm>}

      {Is && <BaseForm required label="ประเทศที่อยู่">
        <Dropdown
          data={nationalityDropDown}
          value={value.juristicInfo?.registeredCountryId ?? undefined}
          onChange={(val) =>
            handleChange(["juristicInfo", "registeredCountryId"], val)
          }
          labelKey="nationalityTh"
          valueKey="countryId"
          placeholder="ประเทศที่อยู่"
          required
          lpssubmited={lps}
          disabled
        />
      </BaseForm>}
    </div>
  );
};

export default PersonalDebtorForm;
