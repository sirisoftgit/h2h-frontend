import { useEffect, useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { LeaseholdForm } from "../dataform/leaseholdform";
import { IAssetItemRentalRight } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import { IDistrictMaster, IProvinceMaster, IRentalAssetTypeMaster, IRentalTypeMaster, ISubDistrictMaster } from "../../../../model/master/masterdata.model";
import { useToast } from "../../../../component/ui/toastnotify.component";
import { useLoading } from "../../../../component/ui/loading.component";
import RequestFormService from "../../../../service/requestform.service";
import BaseForm from "../../../../component/ui/baseform.component";
import InputText from "../../../../component/ui/inputtext.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import MasterService from "../../../../service/master.service";
import DatePicker from "../../../../component/ui/datepicker.component";
import dayjs, { Dayjs } from "dayjs";
import AddressService from "../../../../service/address.service";
import { ConsentForm } from "../dataform/consentform";
import InputTextArea from "../../../../component/ui/inputtextarea.component";
import LeaseholdService from "../../../../service/leasehold.service";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";
import { INPUT_CONTROL } from "../../../../const/requestform.const";

interface ILeaseholdProps {
  value?: IAssetItemRentalRight[];
  onChange?: (data: IAssetItemRentalRight[]) => void;
  id?: number[]
  isEdit: boolean
  status?: number
  submitedlist?: boolean
  modeChange?: boolean
  lpssubmit?: boolean
}

const mockrentalContractNumberType = [
  {
    id: 1,
    option: "ที่ดินราชพัชดุ"
  },
  {
    id: 2,
    option: "อาคารราชพัสดุ"
  },
];

const mockisRegisteredWithLandOffice = [
  {
    id: 1,
    option: "มิได้จดทะเบียนกับสำนักงานที่ดิน"
  },
  {
    id: 2,
    option: "จดทะเบียนกับสำนักงานที่ดิน"
  },
];

export const Leasehold: React.FC<ILeaseholdProps> = ({ value, onChange, id, submitedlist, isEdit, status = 0, modeChange = undefined, lpssubmit = false }) => {

  const [submited, setSubmited] = useState<boolean>(false);

  const [showForm, setShowForm] = useState(false);

  const popupRef = useRef<IPopupRef>(null);

  const [selectedLeasehold, setSelectedLeasehold] =
    useState<IAssetItemRentalRight | null>(null);

  const [editIndex, setEditIndex] = useState<number | null>(null);


  const { success, error } = useToast();

  const { showLoading, hideLoading } = useLoading();

  // const columns = [
  //   { header: "ชื่อสิทธิการเช่า", key: "inventoryName" },
  //   { header: "เลขทะเบียนสิทธิการเช่า", key: "inventoryNo" },
  //   { header: "มูลค่าหลักประกัน (บาท)", key: "policyValue" },
  //   { header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)", key: "usedAsCollateral" },
  //   {
  //     header: "สถานะการกรอกข้อมูล",
  //     key: "status",
  //     render: () => {
  //     }
  //   },
  // ];
  const handleEdit = (row: any, index: number) => {
    setSelectedLeasehold(value?.[index] ?? null);
    if (
      ((value?.[index].letterOfConsent?.organizationName || 0) !== 0)
      || ((value?.[index].letterOfConsent?.documentName || 0) !== 0)
      || ((value?.[index].letterOfConsent?.documentNumber || 0) !== 0)
      || ((value?.[index].letterOfConsent?.documentDate || 0) !== 0)
      || ((value?.[index].letterOfConsent?.remark || 0) !== 0)
    ) {
      setShowForm(true)
    }
    setEditIndex(index);
    popupRef.current?.openPopup();
  };
  const clearLetterOfConsent = () => {
    handleChange(["letterOfConsent", "organizationName"], undefined)
    handleChange(["letterOfConsent", "documentName"], undefined)
    handleChange(["letterOfConsent", "documentNumber"], undefined)
    handleChange(["letterOfConsent", "documentDate"], undefined)
    handleChange(["letterOfConsent", "remark"], undefined)
    setShowForm(false)
  };

  const handleGetData = () => {
    showLoading();
    if (id && id.length > 0) {
      id.forEach((itemId) => {
        RequestFormService.getRegistrationCreate(itemId, undefined, undefined, 'provinces')
          .then((res) => {
            setProvinceDropDown(res.provinces);
            setDistrictTypeDropDown(res.districts);
            setSubDistrictDropDown(res.subDistricts);
            setRentalAssetTypeMasterDropDown(res.rentalAssetType)
            setRentalTypeMasterDropDown(res.rentalType)
            hideLoading();
          })
          .catch((err) => {
            error({ title: err.error });
            hideLoading();
          });
        // LeaseholdService.getDropDownRentalAssetType().then((res) => {
        //   setRentalAssetTypeMasterDropDown(res);
        // });
      });
    };
  }

  useEffect(() => {
    handleGetData();
  }, []);

  useEffect(() => {
    const provinceId = selectedLeasehold?.address?.provinceId;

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
  }, [selectedLeasehold?.address?.provinceId]);

  useEffect(() => {
    const districtId = selectedLeasehold?.address?.districtId;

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
  }, [selectedLeasehold?.address?.districtId]);

  // useEffect(() => {
  //   if (!isDepositOther) {
  //     handleChange("rentalAssetTypeOtherDetail", "");
  //   }
  // }, [selectedLeasehold?.rentalAssetTypeId === 6]);


  const handleChange = (path: string | string[], value: any) => {

    setSelectedLeasehold((prev) => {
      if (!prev) return prev;

      const keys = Array.isArray(path) ? path : [path];

      const updated = { ...prev };
      let current: any = updated;

      for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];

        // ถ้ายังไม่มี object ให้สร้างก่อน
        if (!current[key]) {
          current[key] = {};
        } else {
          current[key] = { ...current[key] };
        }

        current = current[key];
      }

      current[keys[keys.length - 1]] = value;
      return updated;
    });
  };

  const handleSave = () => {
    setSubmited(true)

    if (!selectedLeasehold?.guaranteeBahtAmount || !selectedLeasehold?.rentalTypeId
      || !selectedLeasehold?.rentalAssetTypeId
      || (((selectedLeasehold?.rentalAssetTypeId || 0) === 6) && (selectedLeasehold?.rentalAssetTypeOtherDetail || 0) == 0)
      || !selectedLeasehold?.contractNumber || !selectedLeasehold?.contractDate
      || !selectedLeasehold?.rentalUnitQuantity || !selectedLeasehold?.contractPeriod
      || !selectedLeasehold?.assetBahtAmount || !selectedLeasehold?.address?.addressNumber
      || !selectedLeasehold?.address?.provinceId || !selectedLeasehold?.address?.districtId
      || !selectedLeasehold?.address?.subDistrictId || !selectedLeasehold?.rentalBankName) {
      return
    }

    if (modeChange && (!selectedLeasehold?.changeDetail || selectedLeasehold?.changeDetail.trim() === "")) {
      return;
    }

    if (!selectedLeasehold || editIndex === null || !value) return;
    const newLeasehold = [...value];
    newLeasehold[editIndex] = selectedLeasehold;
    onChange?.(newLeasehold);
    setSubmited(false)
    popupRef.current?.closePopup();
  };

  const [provinceDropDown, setProvinceDropDown] = useState<IProvinceMaster[]>(
    []
  );

  const [districtDropDown, setDistrictTypeDropDown] = useState<
    IDistrictMaster[]
  >([]);

  const [subDistrictDropDown, setSubDistrictDropDown] = useState<
    ISubDistrictMaster[]
  >([]);

  const [rentalAssetTypeDropDown, setRentalAssetTypeMasterDropDown] = useState<
    IRentalAssetTypeMaster[]
  >([]
  );

  const [rentalTypeDropDown, setRentalTypeMasterDropDown] = useState<
    IRentalTypeMaster[]
  >([]
  );

  const isDepositOther = selectedLeasehold?.rentalAssetTypeId === 6;


  return (
    <>
      <div className="w-full mt-4 px-[25px] ">
        <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-lg p-[25px]">
          <DataTable
            header="หลักทรัพย์ประเภทสิทธิการเช่า"
            data={value ?? []}
            columns={[
              {
                header: "ชนิด/ประเภทสิทธิการเช่า",
                key: "rentalTypeId",
                render: (row: IAssetItemRentalRight) => {
                  const unit = rentalTypeDropDown.find(
                    (unit) => unit.rentalTypeId === row.rentalTypeId
                  );
                  return unit ? unit.dbdRentalTypeName : "-";
                }
              },
              {
                header: "ชนิด/ประเภททรัพย์ที่เช่า", key: "rentalAssetTypeId"
                , render: (row: IAssetItemRentalRight) => {
                  const unit = rentalAssetTypeDropDown.find(
                    (unit) => unit.rentalAssetTypeId === row.rentalAssetTypeId
                  );
                  return unit ? unit.dbdRentalAssetTypeName : "-";
                }
              },
              { header: "เลขที่สัญญาเช่า", key: "contractNumber" },
              {
                header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)", key: "guaranteeBahtAmount", render: (data) => data.guaranteeBahtAmount != null ? Number(data.guaranteeBahtAmount).toLocaleString("th-TH", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) : "-"
              },
              {
                header: "สถานะการกรอกข้อมูล",
                key: "status",
                render: (data) => {
                  if (
                    (data.guaranteeBahtAmount || 0) == 0 ||
                    (data.rentalAssetTypeId || 0) == 0 ||
                    (((data.rentalAssetTypeId || 0) === 6) && (data.rentalAssetTypeOtherDetail || 0) == 0) ||
                    (data.contractNumber || 0) == 0 ||
                    (data.contractDate || 0) == 0 ||
                    (data.rentalUnitQuantity || 0) == 0 ||
                    (data.contractPeriod || 0) == 0 ||
                    (data.assetBahtAmount || 0) == 0 ||
                    (data.address?.addressNumber || 0) == 0 ||
                    (data.address?.provinceId || 0) == 0 ||
                    (data.address?.districtId || 0) == 0 ||
                    (data.address?.subDistrictId || 0) == 0 ||
                    (data.rentalBankName || 0) == 0
                  ) {
                    return <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>
                  } else {
                    return <span className="text-[#00A371]">ข้อมูลครบถ้วน</span>
                  }
                }
              },
            ]}
            showNo
            showAction
            showEdit={!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)))}
            showView={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
            editFunction={handleEdit}
            viewFunction={handleEdit}
            showPagging={false}
          />
        </div>
      </div>


      <PopupDialog ref={popupRef} header="สิทธิการเช่า">

        <div className="w-full">
          <div className="grid grid-cols-2 gap-4 px-6">
            {/* <BaseForm label="ชนิด/ประเภทสิทธิการเช่า" required={true}>
              <InputText
                placeholder="ชนิด/ประเภทสิทธิการเช่า"
                value={selectedLeasehold?.rentalType?.dbdRentalTypeName ?? undefined}
                maxLength={51}
                onChange={(e) =>
                  handleChange(["rentalType", "dbdRentalTypeName"], e)
                }
                required
                submited={submited || submitedlist}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm> */}

            <BaseForm required label="Collateral Number">
              <InputText
                placeholder="Collateral Number"
                value={selectedLeasehold?.cbsCollateralNumber?.toString() ?? undefined}
                required
                lpssubmited={lpssubmit}
                disabled
              />
            </BaseForm>

            <BaseForm></BaseForm>

            <BaseForm label="ชนิด/ประเภทสิทธิการเช่า" required={true}>
              <Dropdown
                data={rentalTypeDropDown}
                value={selectedLeasehold?.rentalTypeId ?? undefined}
                onChange={(e) => handleChange(["rentalTypeId"], e)}
                labelKey="dbdRentalTypeName"
                valueKey="rentalTypeId"
                placeholder="ชนิด/ประเภทสิทธิการเช่า"
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <div ></div>


            <BaseForm label="ชนิด/ประเภททรัพย์การเช่า" required={true}>
              <Dropdown
                data={rentalAssetTypeDropDown}
                value={selectedLeasehold?.rentalAssetTypeId ?? undefined}
                onChange={(e, data) => {
                  const rentalAsset = selectedLeasehold?.rentalAssetTypeId;

                  const newrentalAsset = data ? data.rentalAssetTypeId : undefined;

                  handleChange(["rentalAssetTypeId"], newrentalAsset)

                  if (rentalAsset !== newrentalAsset) {
                    handleChange("rentalAssetTypeOtherDetail", "")
                  }
                }}
                labelKey="dbdRentalAssetTypeName"
                valueKey="rentalAssetTypeId"
                placeholder="ชนิด/ประเภททรัพย์การเช่า"
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="ชนิด/ประเภททรัพย์การเช่าอื่นๆ" required={(isDepositOther)}>
              <InputText
                placeholder="ประเภททรัพย์การเช่าอื่นๆ"
                value={selectedLeasehold?.rentalAssetTypeOtherDetail ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("rentalAssetTypeOtherDetail", e)}
                disabled={(!isDepositOther) || ((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)))}
                required={(isDepositOther)}
                lpssubmited={lpssubmit}
                submited={submited || submitedlist}
              />
            </BaseForm>



            <BaseForm label="ประเภทเลขที่สัญญาเช่า" required={true}>
              <Dropdown
                data={mockrentalContractNumberType}
                value={selectedLeasehold?.rentalContractNumberType ?? undefined}
                onChange={(val) => handleChange("rentalContractNumberType", val)}
                labelKey="option"
                valueKey="option"
                placeholder="ประเภทเลขที่สัญญาเช่า"
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="เลขที่สัญญาเช่า" required={true}>
              <InputText
                placeholder="เลขที่สัญญาเช่า"
                value={selectedLeasehold?.contractNumber ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("contractNumber", e)}
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="วันที่ทำสัญญาเช่า" required={true}>
              <DatePicker
                pickerType="date"
                value={selectedLeasehold?.contractDate}

                onChange={(val: Dayjs | null) =>
                  handleChange("contractDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                }

                placeholder="วันที่ทำสัญญาเช่า"
                onClear={() => {
                  handleChange("contractDate", undefined);
                }}
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <BaseForm label="การจดทะเบียนและสำนักงานที่ดิน" required={true}>
              <Dropdown
                data={mockisRegisteredWithLandOffice}
                value={selectedLeasehold?.isRegisteredWithLandOffice ?? undefined}
                onChange={(val) => handleChange("isRegisteredWithLandOffice", val)}
                labelKey="option"
                valueKey="option"
                placeholder="การจดทะเบียนและสำนักงานที่ดิน"
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            {<BaseForm label={"ปริมาณ " + (selectedLeasehold?.rentalContractNumberType === "ที่ดินราชพัชดุ" ? "(แปลง)" : selectedLeasehold?.rentalContractNumberType === "อาคารราชพัสดุ" ? "(หลัง)" : "")} required={true}>
              <InputNumberFormat
                placeholder="ปริมาณ (แปลง)"
                value={selectedLeasehold?.rentalUnitQuantity ?? undefined}
                onChange={(e) => handleChange("rentalUnitQuantity", e)}
                required
                submited={submited || submitedlist}
                maxDecimal={0}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>
            }

            <BaseForm label="ขนาดพื้นที่ (ไร่)" >
              <InputText
                placeholder="ขนาดพื้นที่ (ไร่)"
                value={selectedLeasehold?.rentalAssetSize ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("rentalAssetSize", e)}

                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <BaseForm label="อายุสัญญาเช่า" required={true}>
              <InputNumberFormat
                placeholder="อายุสัญญาเช่า"
                value={selectedLeasehold?.contractPeriod ?? undefined}
                onChange={(e) => handleChange("contractPeriod", e)}
                required
                maxDecimal={0}
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <div ></div>






            <BaseForm label="วันที่ทำหนังสือยินยอมให้ผู้เช่าที่ราชพัสดุนำสิทธิการเช่าไปผูกพันเงินกู้">
              <DatePicker
                pickerType="date"
                value={selectedLeasehold?.rentalRightLetterOfConsentDate ?? undefined}
                onChange={(val: Dayjs | null) =>
                  handleChange("rentalRightLetterOfConsentDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                }
                placeholder="วันที่ทำหนังสือยินยอมให้ผู้เช่าที่ราชพัสดุนำสิทธิการเช่าไปผูกพันเงินกู้"
                onClear={() => {
                  handleChange("rentalRightLetterOfConsentDate", undefined);
                }}

                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="ชื่อธนาคาร" required={true}>
              <InputText
                placeholder="ชื่อธนาคาร"
                value={selectedLeasehold?.rentalBankName ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("rentalBankName", e)}
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="เลขที่" required={true}>
              <InputText
                placeholder="เลขที่"
                value={selectedLeasehold?.address?.addressNumber ?? undefined}
                maxLength={51}
                onChange={(val) =>
                  handleChange(["address", "addressNumber"], val)
                }
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <BaseForm label="หมู่ที่">
              <InputText
                placeholder="หมู่ที่"
                value={selectedLeasehold?.address?.moo ?? undefined}
                maxLength={3}
                onChange={(e) => handleChange(["address", "moo"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm required={true} label="จังหวัด">
              <Dropdown
                data={provinceDropDown}
                value={
                  selectedLeasehold?.address?.provinceId ??
                  undefined
                }
                onChange={(val, data) => {
                  const prevProvinceId = selectedLeasehold?.address?.provinceId;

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
                }}
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <BaseForm required={true} label="อำเภอ/เขต">
              <Dropdown
                data={districtDropDown}
                value={
                  selectedLeasehold?.address?.districtId ??
                  undefined
                }
                onChange={(val, data) => handleChange(["address", "districtId"], val)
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
                }}
                onOpen={() => {
                  if (
                    !selectedLeasehold?.address?.provinceId
                  ) {
                    setDistrictTypeDropDown([]);
                    setSubDistrictDropDown([]);
                  } else {
                    RequestFormService.getRegistrationCreate(undefined,
                      selectedLeasehold?.address?.provinceId, undefined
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
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <BaseForm required={true} label="ตำบล/แขวง">
              <Dropdown
                data={subDistrictDropDown}
                value={
                  selectedLeasehold?.address?.subDistrictId ??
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
                onClear={() =>
                  handleChange(
                    ["address", "subDistrictId"],
                    undefined
                  )
                }
                onOpen={() => {
                  if (
                    !selectedLeasehold?.address?.districtId
                  ) {
                    setSubDistrictDropDown([]);
                  } else {
                    RequestFormService.getRegistrationCreate(undefined, undefined,
                      selectedLeasehold?.address?.districtId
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
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <div ></div>

            <BaseForm label="มูลค่า (บาท)" required={true}>
              <InputNumberFormat
                placeholder="มูลค่า (บาท)"
                value={selectedLeasehold?.assetBahtAmount ?? undefined}
                onChange={(val) => handleChange("assetBahtAmount", val)}
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="มูลค่า (ตัวอักษร)" required>
              <InputText
                placeholder="มูลค่า (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(selectedLeasehold?.assetBahtAmount ?? 0)}
                disabled
              />
            </BaseForm>



            <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required={true}>
              <InputNumberFormat
                placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                value={selectedLeasehold?.guaranteeBahtAmount ?? undefined}
                onChange={(e) => handleChange("guaranteeBahtAmount", e)}
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
              <InputText
                placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
                value={
                  CurrencyTextService.numberToThaiText(selectedLeasehold?.guaranteeBahtAmount ?? 0)
                }
                disabled
              />
            </BaseForm>


          </div>
        </div>
        <div className="flex gap-4">
          <div className="mt-5 ml-6">
            <label>หนังสือยินยอมของผู้อนุญาติให้ใช้สิทธิ</label>
          </div>



          {!showForm && isEdit && (
            <div className="w-[120px] h-[40px] mt-3">
              <Button
                text="หนังสือยินยอม"
                outline
                onClick={() => setShowForm(true)}
              />
            </div>
          )}
          {showForm && isEdit && (
            <>
              <div className="w-[43px] h-[34px]  mt-3">
                <Button
                  outline
                  bgColor="red"
                  iconSrc="/icons/delete.svg"
                  onClick={() => clearLetterOfConsent()}
                />
              </div>
            </>
          )}


        </div>

        {showForm && (<>
          <div className="grid grid-cols-2 gap-4 px-6">
            <BaseForm label="ชื่อหน่วยงาน">
              <InputText
                placeholder="ชื่อหน่วยงาน"
                value={selectedLeasehold?.letterOfConsent?.organizationName ?? undefined}
                onChange={(e) => handleChange(["letterOfConsent", "organizationName"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="ชื่อหนังสือ">
              <InputText
                placeholder="ชื่อหนังสือ"
                value={selectedLeasehold?.letterOfConsent?.documentName ?? undefined}
                onChange={(e) => handleChange(["letterOfConsent", "documentName"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="เลขที่หนังสือ">
              <InputText
                placeholder="เลขที่หนังสือ"
                value={selectedLeasehold?.letterOfConsent?.documentNumber ?? undefined}
                onChange={(e) => handleChange(["letterOfConsent", "documentNumber"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="วันที่หนังสือ">
              <DatePicker
                pickerType="date"
                placeholder="วันที่หนังสือ"
                value={selectedLeasehold?.letterOfConsent?.documentDate ?? undefined}
                onChange={(val: Dayjs | null) =>
                  handleChange(["letterOfConsent", "documentDate"], val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                }
                onClear={() => {
                  handleChange(["letterOfConsent", "documentDate"], undefined);
                }}
                maxDate={dayjs()}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


          </div>
          <div className="px-6">
            <BaseForm label="รายละเอียดอื่น">
              <InputTextArea
                placeholder="รายละเอียดอื่น"
                value={selectedLeasehold?.letterOfConsent?.remark ?? undefined}
                onChange={(e) => handleChange(["letterOfConsent", "remark"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>
          </div>

        </>)}


        <div className="grid grid-cols-2 gap-4 px-6">
          <div className="col-span-2">
            <DataTable
              header="ข้อมูลผู้ให้หลักประกัน"
              data={selectedLeasehold?.collacteralOwnerInfos ?? []}
              columns={[
                {
                  header: "ประเภทผู้ให้หลักประกัน", key: "", render: (data) => {
                    return data.personType?.personTypeTh
                  },
                },
                {
                  header: "ชื่อผู้ให้หลักประกัน", key: "", render: (data) => {
                    return data.personType?.personTypeId === 2 ? data.juristicInfo?.juristicNameTh : data.individualInfo?.firstNameTh + ' ' + data.individualInfo?.lastNameTh
                  },
                },
                {
                  header: "หมายเลขบัตรประจำตัวประชาชน/เลขขทะเบียนนิติบุคคล", key: "", render: (data) => {
                    return data.personType?.personTypeId === 2 ? data.juristicInfo?.registrationNumber : data.individualInfo?.identificationDocumentValue
                  },
                },
                {
                  header: "CIF", key: "", render: (data) => {
                    return data.cifNumber
                  },
                },
              ]}
              showNo
              showAction={false}
              showEdit={false}
              showPagging={false}
            />
          </div>
        </div>


        {modeChange && (
          <div className="grid gap-4 px-6 mt-4">
            <div className="w-[calc(100%-8px)] mt-4">
              <BaseForm label="รายละเอียดรายการแก้ไขสัญญาหลักประกันทางธุรกิจ" required={true}>
                <InputTextArea
                  value={selectedLeasehold?.changeDetail}
                  onChange={(e) => handleChange("changeDetail", e)}
                  placeholder="รายละเอียดรายการแก้ไขรายละเอียดหลักประกัน"
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>
          </div>
        )}

        {/* ปุ่มด้านล่าง */}
        <div className="flex mt-6 space-x-4 mx-8 mb-4">
          <div className="ml-auto flex space-x-4">
            <Button
              text={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)) ? "ปิด" : "ยกเลิก"}
              bgColor={`${COLORS.BLACK[500]}`}
              textColor="white"
              className="p-[12px] text-[16px]"
              onClick={() => {
                popupRef.current?.closePopup();
              }}
            />
            {!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))) && (
              <Button
                text="บันทึก"
                className="p-[12px] text-[16px]  min-w-[100px]"
                onClick={handleSave}
              />
            )}
          </div>
        </div>
      </PopupDialog>
    </>
  );
};
