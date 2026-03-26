import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import { useEffect, useRef, useState } from "react";
import Dropdown from "../../../component/ui/dropdown.component";
import RequestFormService from "../../../service/requestform.service";
import {
  ICountryMaster,
  IDistrictMaster,
  IJuristicType,
  IPrefixMaster,
  IProvinceMaster,
  ISubDistrictMaster,
} from "../../../model/master/masterdata.model";
import AddressService from "../../../service/address.service";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useLoading } from "../../../component/ui/loading.component";
import {
  IAddress,
  IIndividualInfo,
  IJuristicInfo,
  IPersonInfo,
  IPersonType,
} from "../../../model/request-form/insuranceregistration/insuranceregistration";
import PopupDialog, { IPopupRef } from "../../../component/ui/popupdialog.component";
import DataTable from "../../../component/ui/datatable.component";
import { Button } from "../../../component/ui/button.component";
import { COLORS } from "../../../const/color.const";
import DataTableEdit from "../../../component/ui/datatableedit.component";
import { INPUT_CONTROL } from "../../../const/requestform.const";

// export interface IFormData {
//   cifNumber: string;
//   personType: IPersonType
//   address: IAddress;
//   individualInfo: IIndividualInfo;
//   juristicInfo: IJuristicInfo;
// }
interface IErrorMessage {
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
  value?: IPersonInfo[];
  onChange?: (data: IPersonInfo[]) => void;
  id?: number[]
  isDeposit?: boolean
  isEdit: boolean
  submitedlist?: boolean
  status?: number
  cbsLoanProductSubTypeId?: number
  cbsLoanProductTypeId?: number
  lps?: boolean
}
const PersonalGuarantorForm: React.FC<Props> = ({ onChange, value, id, cbsLoanProductSubTypeId, cbsLoanProductTypeId, submitedlist, isEdit, status = 0, isDeposit, lps }) => {

  console.log("teststatus", status)
  const [submited, setSubmited] = useState<boolean>(false);

  const popupRef = useRef<IPopupRef>(null);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const [prefixTypeDropDown, setPrefixTypeDropDown] = useState<IPrefixMaster[]>([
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

  const [formData, setFormData] = useState<Partial<IPersonInfo>>({
  });

  const [juristicTypeDropDown, setJuristicTypeDropDown] = useState<
    IJuristicType[]
  >([]);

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
  // const isSyncingFromParent = useRef(false);
  // useEffect(() => {
  //   handleGetData();
  // }, []);
  // useEffect(() => {
  //   if (value) {
  //     isSyncingFromParent.current = true;
  //     setFormData(value);
  //   }
  // }, [value]);

  // useEffect(() => {
  //   if (isSyncingFromParent.current) {
  //     isSyncingFromParent.current = false;
  //     return;
  //   }

  //   onChange?.(formData as IPersonInfo[]);
  // }, [formData]);
  const handleEdit = (row: any, index: number) => {
    setFormData(row);
    setEditIndex(index);
    popupRef.current?.openPopup();
  };
  const handleSave = () => {
    setSubmited(true)

    if (!formData?.address?.addressNumber ||
      !formData?.address?.provinceId ||
      !formData?.address?.districtId ||
      !formData?.address?.subDistrictId ||
      !formData?.address?.postalCode
    ) {
      return
    }

    if (Is) {
      // นิติบุคคล
      if (!formData?.juristicInfo?.phoneNumber || !formData?.juristicInfo?.juristicTypeId
        || !formData?.juristicInfo?.juristicNameTh || !formData?.juristicInfo?.registrationNumber ||
        (formData?.juristicInfo?.juristicSignatory?.length ?? 0) < 1
      ) {
        return
      }

      // if (!formData?.juristicInfo?.juristicTypeId) {
      //   return
      // }

      // if (!formData?.juristicInfo?.juristicNameTh) {
      //   return
      // }

      // if (!formData?.juristicInfo?.registrationNumber) {
      //   return
      // }

      // // ต้องมีผู้มีอำนาจลงนามอย่างน้อย 1 คน
      // if ((formData?.juristicInfo?.juristicSignatory?.length ?? 0) < 1) {
      //   return
      // }
    } else {
      // บุคคลธรรมดา
      if (!formData?.individualInfo?.phoneNumber) {
        return
      }
    }

    if (!formData || editIndex === null || !value) return;

    const newDeposits = [...value];
    newDeposits[editIndex] = formData;

    onChange?.(newDeposits);

    popupRef.current?.closePopup();
  };
  const handleGetData = () => {
    if (id && id.length > 0) {
      id.forEach((itemId) => {
        showLoading("guaran1");
        RequestFormService.getRegistrationCreate(itemId, undefined, undefined, 'provinces')
          .then((res) => {
            setProvinceDropDown(res.provinces);
            setDistrictTypeDropDown(res.districts);
            setSubDistrictDropDown(res.subDistricts);
            setNationalityDropDown(res.countryClass);
            setPrefixTypeDropDown(res.prefixs)
            setJuristicTypeDropDown(res.juristic)
            hideLoading("guaran1");
          })
          .catch((err) => {
            error({ title: err.error });
            hideLoading("guaran1");
          });
      })
    }
  };

  useEffect(() => {
    handleGetData();
  }, [value]);

  useEffect(() => {
    const provinceId = formData?.address?.provinceId;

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
  }, [formData?.address?.provinceId]);

  useEffect(() => {
    const districtId = formData?.address?.districtId;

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
  }, [formData?.address?.districtId]);




  const Is = formData.personType?.personTypeId === 2

  const Isju = formData.juristicInfo?.juristicTypeId === 10

  const Is35 = cbsLoanProductTypeId === 10 && cbsLoanProductSubTypeId === 46 || cbsLoanProductTypeId === 3 && cbsLoanProductSubTypeId === 23


  useEffect(() => {
    if (!Is) return;

    const list = formData?.juristicInfo?.juristicSignatory ?? [];

    if (list.length === 0) {
      handleChange(
        ["juristicInfo", "juristicSignatory"],
        [
          {
            juristicSignatoryID: 0,
            signatoryName: "",
            juristicInfoID: 0,
          },
        ]
      );
    }
  }, [Is]);





  return (
    <>
      <div className="w-full  ">
        <DataTable
          header="ข้อมูลผู้ให้หลักประกัน"
          data={value ?? []}
          columns={[
            {
              header: "ประเภทผู้ให้หลักประกัน", key: "", render: (data) => {
                return data.personType?.personTypeTh
              },
            },
            {
              header: "ชื่อผู้ให้หลักประกัน", key: "", render: (data) => {
                return data.personType?.personTypeId === 2
                  ? data.juristicInfo?.juristicNameTh
                  : `${data.individualInfo?.firstNameTh ?? ""} ${data.individualInfo?.lastNameTh ?? ""}`;
              },
            },
            {
              header: "หมายเลขบัตรประจำตัวประชาชน/เลขทะเบียนนิติบุคคล", key: "", render: (data) => {
                return data.personType?.personTypeId === 2
                  ? data.juristicInfo?.registrationNumber
                  : data.individualInfo?.identificationDocumentValue;
              },
            },
            {
              header: "CIF", key: "", render: (data) => {
                return data.cifNumber
              },
            },
            {


              header: "สถานะการกรอกข้อมูล",
              key: "status",
              render: (data) => {
                // ✅ ตัดสินจากข้อมูลจริงของแถว
                const isJuristic =
                  (data.juristicInfo?.juristicTypeId || 0) !== 0;

                const dataower =
                  (data.cifNumber || 0) === 0;

                const missingAddress =
                  (data.address?.addressNumber || 0) === 0 ||
                  (data.address?.provinceId || 0) === 0 ||
                  (data.address?.districtId || 0) === 0 ||
                  (data.address?.subDistrictId || 0) === 0 ||
                  (data.address?.postalCode || 0) === 0;

                const missingPhone = isJuristic
                  ? (data.juristicInfo?.phoneNumber || 0) === 0
                  : (data.individualInfo?.phoneNumber || 0) === 0;

                const missingSignatory =
                  isJuristic &&
                  ((data.juristicInfo?.juristicSignatory?.length || 0) < 1);

                if (missingAddress || missingPhone || missingSignatory || dataower) {
                  return <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>;
                }

                return <span className="text-[#00A371]">ข้อมูลครบถ้วน</span>;
              },
            },
          ]}
          showNo
          showAction
          showEdit={isEdit && (INPUT_CONTROL.ENABLED_RM1.includes(status))}
          showView={!(isEdit && (INPUT_CONTROL.ENABLED_RM1.includes(status)))}
          showHeader={false}
          editFunction={handleEdit}
          viewFunction={handleEdit}
          showPagging={false}
        />

      </div>

      <PopupDialog ref={popupRef} header="ข้อมูลผู้ให้หลักประกัน">
        <div className="w-full">
          <div className="grid grid-cols-2 gap-4 px-6">

            <BaseForm required label="ประเภทผู้ให้หลักประกัน">
              <InputText
                value={formData.personType?.personTypeTh ?? undefined}
                maxLength={51}
                required
                lpssubmited={lps}
                onChange={(e) => handleChange(["personType", "personTypeTh"], e)}
                disabled
              />
            </BaseForm>

            {/* <BaseForm label="คำนำหน้าชื่อ">
              <Dropdown
                data={prefixTypeDropDown}
                value={formData.individualInfo?.prefixId ?? ""}
                onChange={(val) => handleChange(["individualInfo", "prefixId"], val)}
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
                value={
                  formData.individualInfo?.identificationDocumentValue?.toString() ??
                  undefined
                }
                onChange={(e) =>
                  handleChange(["individualInfo", "identificationDocumentValue"], e)
                }
                disabled
              />
            </BaseForm>




            <BaseForm required label="กลุ่ม">
              <InputText
                placeholder="กลุ่ม"
                value={
                  formData.cbsCustomerGroup?.toString() ??
                  undefined
                }
                onChange={(e) =>
                  handleChange(["individualInfo", "group"], e)
                }
                disabled
              />
            </BaseForm> */}

            {!Is && (
              <BaseForm required label="คำนำหน้าชื่อ">
                <Dropdown
                  data={prefixTypeDropDown}
                  value={formData.individualInfo?.prefixThId ?? undefined}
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
                  value={formData.juristicInfo?.juristicTypeId}
                  onChange={(e, data) => {
                    const juristicType = formData.juristicInfo?.juristicTypeId;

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
                  submited={submited || submitedlist}
                  lpssubmited={lps}
                  disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
                />
              </BaseForm>
            )}

            {!Is && (
              <BaseForm required label="ชื่อ">
                <InputText
                  placeholder="ชื่อ"
                  value={formData.individualInfo?.firstNameTh ?? undefined}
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
                  value={formData.juristicInfo?.juristicTypeOtherValue ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange(["juristicInfo", "juristicTypeOtherValue"], e)}
                  disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!Isju)}
                />
              </BaseForm>
            )}
            {!Is && (
              <BaseForm required label="นามสกุล">
                <InputText
                  placeholder="นามสกุล"
                  value={formData.individualInfo?.lastNameTh ?? undefined}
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
                  value={formData.juristicInfo?.juristicNameTh ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange(["juristicInfo", "juristicNameTh"], e)}
                  required
                  submited={submited || submitedlist}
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
                  value={formData.individualInfo?.identificationDocumentValue ?? undefined}
                  onChange={(e) =>
                    handleChange(["individualInfo", "identificationDocument", "value"], e)
                  }
                  required
                  lpssubmited={lps}
                  disabled
                />
              </BaseForm>
            )}


            {(!Is && !Is35 && !isDeposit) && (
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
            )}

            {isDeposit && (
              <div> </div>
            )}

            {Is && (
              <div> </div>
            )}



            {Is && (
              <div className="w-full col-span-2">
                <DataTableEdit
                  addButtonText="เพิ่ม"
                  showAdd={!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (formData?.juristicInfo?.juristicSignatory?.length ?? 0) == 3)}
                  showAction={!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)))}
                  disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
                  addFunction={() => {
                    const prev = formData?.juristicInfo?.juristicSignatory ?? []
                    handleChange(["juristicInfo", "juristicSignatory"], [
                      ...prev,
                      { juristicSignatoryID: 0, signatoryName: "", juristicInfoID: 0 },
                    ])
                  }}
                  showDelete
                  deleteFunction={(_, index) => {
                    const prev = formData?.juristicInfo?.juristicSignatory ?? []
                    const next = prev.slice()
                    next.splice(index, 1)
                    handleChange(["juristicInfo", "juristicSignatory"], next)
                  }}
                  onChange={(newRow, index) => {
                    const prev = formData?.juristicInfo?.juristicSignatory ?? []
                    const next = [...prev]
                    next[index] = newRow
                    handleChange(["juristicInfo", "juristicSignatory"], next)
                  }}
                  data={formData?.juristicInfo?.juristicSignatory ?? []}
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
                  submited={submited || submitedlist}
                />
              </div>
            )}

            <BaseForm required label="CIF">
              <InputText
                placeholder="CIF"
                value={formData.cifNumber ?? undefined}
                maxLength={51}
                required
                lpssubmited={lps}
                onChange={(e) => handleChange(["cifNumber"], e)}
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
                value={formData.address?.addressNumber ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange(["address", "addressNumber"], e)}
                required
                submited={submited || submitedlist}
                lpssubmited={lps}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>




            <BaseForm label="หมู่ที่">
              <InputText
                placeholder="หมู่ที่"
                value={formData.address?.moo ?? undefined}
                maxLength={3}
                onChange={(e) => handleChange(["address", "moo"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>




            <BaseForm label="อาคาร">
              <InputText
                placeholder="อาคาร"
                value={formData.address?.building ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange(["address", "building"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>




            <BaseForm label="เลขที่ห้อง">
              <InputText
                placeholder="เลขที่ห้อง"
                value={formData.address?.roomNumber ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange(["address", "roomNumber"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>




            <BaseForm label="ชั้นที่">
              <InputText
                placeholder="ชั้นที่"
                value={formData.address?.floor ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange(["address", "floor"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>




            <BaseForm label="หมู่บ้าน">
              <InputText
                placeholder="หมู่บ้าน"
                value={formData.address?.village ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange(["address", "village"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>




            <BaseForm label="ตรอก/ซอย">
              <InputText
                placeholder="ตรอก/ซอย"
                value={formData.address?.alley ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange(["address", "alley"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>




            <BaseForm label="ถนน">
              <InputText
                placeholder="ถนน"
                value={formData.address?.road ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange(["address", "road"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>




            <BaseForm required={true} label="จังหวัด">
              <Dropdown
                data={provinceDropDown}
                value={formData.address?.provinceId ?? undefined}
                onChange={(val, data) => {
                  const prevProvinceId = formData?.address?.provinceId;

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
                  handleChange(["address", "provinceId"], undefined);
                  handleChange(["address", "districtId"], undefined);
                  handleChange(["address", "subDistrictId"], undefined);
                  handleChange(["address", "postalCode"], undefined);
                }}
                required
                submited={submited || submitedlist}
                lpssubmited={lps}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>




            <BaseForm required={true} label="อำเภอ/เขต">
              <Dropdown
                data={districtDropDown}
                value={formData.address?.districtId ?? undefined}
                onChange={(val) => {
                  const prevDistrictId = formData?.address?.districtId;
                  const nextDistrictId = val ?? undefined;

                  handleChange(["address", "districtId"], nextDistrictId);

                  // ✅ ถ้าเปลี่ยนอำเภอจริง ๆ → ล้างตำบล/รหัสไปรษณีย์
                  if (nextDistrictId !== prevDistrictId) {
                    handleChange(["address", "subDistrictId"], undefined);
                    handleChange(["address", "postalCode"], undefined);
                    setSubDistrictDropDown([]);
                  }
                }}
                labelKey="dbdDistrictName"
                valueKey="districtId"
                placeholder="เลือกอำเภอ/เขต"
                onClear={() => {
                  handleChange(["address", "districtId"], undefined);
                  handleChange(["address", "subDistrictId"], undefined);
                  handleChange(["address", "postalCode"], undefined);
                }}
                onOpen={() => {
                  if (!formData.address?.provinceId) {
                    setDistrictTypeDropDown([]);
                    setSubDistrictDropDown([]);
                  } else {
                    RequestFormService.getRegistrationCreate(undefined,
                      formData.address.provinceId, undefined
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
                submited={submited || submitedlist}
                lpssubmited={lps}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>


            <BaseForm required={true} label="ตำบล/แขวง">
              <Dropdown
                data={subDistrictDropDown}
                value={formData.address?.subDistrictId ?? undefined}
                onChange={(val, data) => {
                  handleChange(["address", "subDistrictId"], val)
                  handleChange(["address", "postalCode"], data?.postalCode);
                }}
                labelKey="dbdSubDistrictName"
                valueKey="subDistrictId"
                placeholder="เลือกตำบล/แขวง"
                onClear={() => { handleChange(["address", "subDistrictId"], undefined); handleChange(["address", "postalCode"], undefined); }}
                onOpen={() => {
                  if (!formData.address?.districtId) {
                    setSubDistrictDropDown([]);
                  } else {
                    RequestFormService.getRegistrationCreate(undefined, undefined,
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
                required
                submited={submited || submitedlist}
                lpssubmited={lps}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>


            <BaseForm required={true} label="รหัสไปรษณีย์">
              <InputText
                placeholder="รหัสไปรษณีย์"
                maxLength={5}
                value={formData.address?.postalCode ?? undefined}
                onChange={(e) => handleChange(["address", "postalCode"], e)}
                required
                submited={submited || submitedlist}
                lpssubmited={lps}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>


            {!Is && <BaseForm required={true} label="โทรศัพท์">
              <InputText
                placeholder="เบอร์โทร"
                maxLength={10}
                value={formData.individualInfo?.phoneNumber ?? undefined}
                onChange={(e) => handleChange(["individualInfo", "phoneNumber"], e)}
                required
                submited={submited || submitedlist}
                lpssubmited={lps}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>}

            {Is && <BaseForm required={true} label="โทรศัพท์ (ที่ทำงาน)">
              <InputText
                placeholder="เบอร์โทร"
                maxLength={10}
                value={formData.juristicInfo?.phoneNumber ?? undefined}
                onChange={(e) => handleChange(["juristicInfo", "phoneNumber"], e)}
                required
                submited={submited || submitedlist}
                lpssubmited={lps}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              />
            </BaseForm>}


            {!Is && <BaseForm label="สัญชาติ">
              <Dropdown
                data={nationalityDropDown}
                value={formData.individualInfo?.nationalityId ?? undefined}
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
                value={formData.juristicInfo?.registrationNumber ?? undefined}
                onChange={(e) => handleChange(["juristicInfo", "registrationNumber"], e)}
                required
                submited={submited || submitedlist}
                lpssubmited={lps}
                disabled
              />
            </BaseForm>}

            {Is && <BaseForm required label="ประเทศที่อยู่">
              <Dropdown
                data={nationalityDropDown}
                value={formData.juristicInfo?.registeredCountryId ?? undefined}
                onChange={(val) =>
                  handleChange(["juristicInfo", "registeredCountryId"], val)
                }
                labelKey="nationalityTh"
                valueKey="countryId"
                placeholder="ประเทศที่อยู่"
                lpssubmited={lps}
                disabled
              />
            </BaseForm>}

          </div>

          <div className="flex mt-6 space-x-4 mx-8 mb-4">

            <div className="ml-auto flex space-x-4">
              <Button
                text={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) ? "ปิด" : "ยกเลิก"}
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="white"
                className="p-[12px] text-[16px]"
                onClick={() => {
                  popupRef.current?.closePopup();
                }}
              />
              {!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))) && (
                <Button
                  text="บันทึก"
                  className="p-[12px] text-[16px]  min-w-[100px]"
                  onClick={handleSave}
                />
              )
              }

            </div>
          </div>
        </div>
      </PopupDialog >

    </>
  );
};

export default PersonalGuarantorForm;
