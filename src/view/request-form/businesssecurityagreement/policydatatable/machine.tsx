import { useEffect, useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { IAssetItemMachine } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import BaseForm from "../../../../component/ui/baseform.component";
import SingleRadio from "../../../../component/ui/radiobutton.component";
import { MachineNoRegister } from "../dataform/allmachineform/machinenoregister";
import React from "react";
import InputText from "../../../../component/ui/inputtext.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import { PriorityCreditorForm } from "../dataform/allmachineform/prioritycreditorform";
import AddressService from "../../../../service/address.service";
import {
  ICountryMaster,
  IDistrictMaster,
  IIdentificationDocumentType,
  IJuristicType,
  IMachineDocumentTypeId,
  IPrefixMaster,
  IProvinceMaster,
  ISubDistrictMaster,
} from "../../../../model/master/masterdata.model";
import { useToast } from "../../../../component/ui/toastnotify.component";
import { useLoading } from "../../../../component/ui/loading.component";
import RequestFormService from "../../../../service/requestform.service";
import DatePickerComponent from "../../../../component/ui/datepicker.component";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";
import IdentificationDocumentTypeService from "../../../../service/identificationdocument.service";
import { Dayjs } from "dayjs";
import { INPUT_CONTROL } from "../../../../const/requestform.const";
import InputTextArea from "../../../../component/ui/inputtextarea.component";
interface IMachineProps {
  value?: IAssetItemMachine[];
  onChange?: (data: IAssetItemMachine[]) => void;
  id?: number[]
  isEdit: boolean
  status?: number
  submitedlist?: boolean
  modeChange?: boolean
  lpssubmit?: boolean
}

export const Machine: React.FC<IMachineProps> = ({ value, onChange, id, isEdit, submitedlist, status = 0, modeChange = undefined, lpssubmit = false }) => {
  const popupRef = useRef<IPopupRef>(null);

  const [submited, setSubmited] = useState<boolean>(false);
  const [selectedMachine, setSelectedMachine] =
    useState<IAssetItemMachine>({
      isRegisteredNumber: true,
    });
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleEdit = (row: any, index: number) => {
    setSelectedMachine(
      row
        ? {
          ...row,
          isRegisteredNumber: row.isRegisteredNumber ?? true,
          registraName: (row.registraName ?? "").trim() !== "" ? row.registraName : "สำนักงานทะเบียนเครื่องจักรกลาง กรมโรงงานอุตสาหกรรม",
          machineRegisterType: (row.machineRegisterType ?? "").trim() !== "" ? row.machineRegisterType : "กรรมสิทธิ์",
          otherCreditorAddress: row.otherCreditorAddressId
            ? {
              ...row.otherCreditorAddress,
              otherCreditorAddressId: row.otherCreditorAddressId,
            }
            : null,
        }
        : null
    );

    setEditIndex(index);
    popupRef.current?.openPopup();
  };

  // const [registerType, setRegisterType] = React.useState<"YES" | "NO">("YES");

  // useEffect(() => {
  //   handleGetData();
  //   if (selectedMachine?.isRegisteredNumber === true) {
  //     setRegisterType("YES");
  //   } else if (selectedMachine?.isRegisteredNumber === false) {
  //     setRegisterType("NO");
  //   }
  // }, [selectedMachine?.isRegisteredNumber]);



  useEffect(() => {
    handleGetData();
  }, []);


  // useEffect(() => {
  //   const pt = selectedMachine?.otherCreditorPersonType?.personTypeId;

  //   if (pt === 1) setCreditorType("PERSON");
  //   if (pt === 2) setCreditorType("JURISTIC");
  // }, [selectedMachine?.otherCreditorPersonType?.personTypeId]);


  useEffect(() => {
    const person = selectedMachine?.otherCreditorIndividual;
    const juristic = selectedMachine?.otherCreditorJuristic;
    const addr = selectedMachine?.otherCreditorAddress;

    const hasPersonData =
      !!person?.firstNameTh ||
      !!person?.lastNameTh ||
      !!person?.phoneNumber ||
      !!person?.nationalityId ||
      !!person?.prefixThId ||
      !!person?.identificationDocument?.value ||
      !!person?.identificationDocument?.expiredDate ||
      !!person?.identificationDocument?.identificationDocumentType?.identificationDocumentTypeId ||
      !!person?.identificationDocument?.identificationDocumentTypeOtherValue;

    const hasJuristicData =
      !!juristic?.juristicNameTh ||
      !!juristic?.registrationNumber ||
      !!juristic?.juristicTypeId ||
      !!juristic?.juristicTypeOtherValue ||
      !!juristic?.registeredCountryId;

    const hasAddressData =
      !!addr?.addressNumber ||
      !!addr?.moo ||
      !!addr?.building ||
      !!addr?.roomNumber ||
      !!addr?.floor ||
      !!addr?.village ||
      !!addr?.alley ||
      !!addr?.road ||
      !!addr?.provinceId ||
      !!addr?.districtId ||
      !!addr?.subDistrictId ||
      !!addr?.postalCode;

    const hasData = hasPersonData || hasJuristicData || hasAddressData;

    if (hasData) setShowForm(true);
  }, [
    // PERSON
    selectedMachine?.otherCreditorIndividual?.firstNameTh,
    selectedMachine?.otherCreditorIndividual?.lastNameTh,
    selectedMachine?.otherCreditorIndividual?.phoneNumber,
    selectedMachine?.otherCreditorIndividual?.nationalityId,
    selectedMachine?.otherCreditorIndividual?.prefixThId,
    selectedMachine?.otherCreditorIndividual?.identificationDocument?.value,
    selectedMachine?.otherCreditorIndividual?.identificationDocument?.expiredDate,
    selectedMachine?.otherCreditorIndividual?.identificationDocument?.identificationDocumentType?.identificationDocumentTypeId,
    selectedMachine?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue,

    // JURISTIC
    selectedMachine?.otherCreditorJuristic?.juristicNameTh,
    selectedMachine?.otherCreditorJuristic?.registrationNumber,
    selectedMachine?.otherCreditorJuristic?.juristicTypeId,
    selectedMachine?.otherCreditorJuristic?.juristicTypeOtherValue,
    selectedMachine?.otherCreditorJuristic?.registeredCountryId,

    // ADDRESS
    selectedMachine?.otherCreditorAddress?.addressNumber,
    selectedMachine?.otherCreditorAddress?.moo,
    selectedMachine?.otherCreditorAddress?.building,
    selectedMachine?.otherCreditorAddress?.roomNumber,
    selectedMachine?.otherCreditorAddress?.floor,
    selectedMachine?.otherCreditorAddress?.village,
    selectedMachine?.otherCreditorAddress?.alley,
    selectedMachine?.otherCreditorAddress?.road,
    selectedMachine?.otherCreditorAddress?.provinceId,
    selectedMachine?.otherCreditorAddress?.districtId,
    selectedMachine?.otherCreditorAddress?.subDistrictId,
    selectedMachine?.otherCreditorAddress?.postalCode,
  ]);




  useEffect(() => {
    const provinceId = selectedMachine?.address?.provinceId;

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
  }, [selectedMachine?.address?.provinceId]);

  useEffect(() => {
    const districtId = selectedMachine?.address?.districtId;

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
  }, [selectedMachine?.address?.districtId]);


  useEffect(() => {
    const provinceId = selectedMachine?.address?.provinceId;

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
  }, [selectedMachine?.address?.provinceId]);

  useEffect(() => {
    const districtId = selectedMachine?.address?.districtId;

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
  }, [selectedMachine?.address?.districtId]);

  // useEffect(() => {
  //   if (identification) {
  //     handleChange(["otherCreditorIndividual", "identificationDocument", "identificationDocumentTypeOtherValue"], "");
  //   }
  // }, [selectedMachine?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId === 2]);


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

  const [identificationDropDown, setidentificationDropDown] = useState<
    IIdentificationDocumentType[]
  >([]);

  const [prefixDropDown, setPrefixDropDown] = useState<
    IPrefixMaster[]
  >([]);

  const [machineDocumentDropDown, setMachineDocumentDropDown] = useState<
    IMachineDocumentTypeId[]
  >([]);

  const { success, error } = useToast();
  const { showLoading, hideLoading } = useLoading();

  const handleGetData = () => {
    showLoading();
    if (id && id.length > 0) {
      id.forEach((itemId) => {
        RequestFormService.getRegistrationCreate(itemId, undefined, undefined, 'provinces')
          .then((res) => {
            setProvinceDropDown(res.provinces);
            setDistrictTypeDropDown(res.districts);
            setSubDistrictDropDown(res.subDistricts);
            setNationalityDropDown(res.countryClass);
            setPrefixDropDown(res.prefixs)
            setJuristicTypeDropDown(res.juristic)
            setidentificationDropDown(res.identificationDocumentType)
            setMachineDocumentDropDown(res.machineDocumentType)
            hideLoading();
          })
          .catch((err) => {
            error({ title: err.error });
            hideLoading();
          });

        // IdentificationDocumentTypeService.getDropDownIdentificationDocumentType().then((res) => {
        //   setidentificationDropDown(res);
        // });
      })
    }
  };

  const [showForm, setShowForm] = useState(false);

  // const isIdentification = selectedMachine?.otherCreditorIndividual?.identificationDocumentId === 2;

  const creditorType =
    selectedMachine?.otherCreditorPersonType?.personTypeId === 2
      ? "JURISTIC"
      : "PERSON";



  type PathKey = string | number;

  const handleChange = (path: PathKey[] | PathKey, value: any) => {
    setSelectedMachine((prev) => {
      if (!prev) return prev;

      const keys: PathKey[] = Array.isArray(path) ? path : [path];

      // clone root
      const updated: any = Array.isArray(prev) ? [...prev] : { ...prev };
      let current: any = updated;

      for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        const nextKey = keys[i + 1];

        const existing = current[key];

        // สร้าง container ให้ถูกชนิด (object vs array)
        let nextContainer: any;
        if (existing == null) {
          nextContainer = typeof nextKey === "number" ? [] : {};
        } else {
          nextContainer = Array.isArray(existing) ? [...existing] : { ...existing };
        }

        current[key] = nextContainer;
        current = nextContainer;
      }

      const lastKey = keys[keys.length - 1];
      current[lastKey] = value;

      return updated;
    });
  };

  const formatThaiDate = (date?: string) => {
    if (!date) return "";

    const d = new Date(date);

    const day = d.getDate().toString().padStart(2, "0");
    const month = (d.getMonth() + 1).toString().padStart(2, "0");
    const year = d.getFullYear() + 543;

    return `${day}/${month}/${year}`;
  };

  // const [creditorType, setCreditorType] = React.useState<"PERSON" | "JURISTIC">(
  //   "PERSON"
  // );

  const handleSave = () => {
    setSubmited(true)
    if (
      selectedMachine?.isRegisteredNumber === true &&
      (
        !selectedMachine?.machineryList ||
        !selectedMachine?.machineryType ||
        !selectedMachine?.machineName ||
        !selectedMachine?.machineBrand ||
        !selectedMachine?.machineModel ||
        !selectedMachine?.machineSerialNumber ||
        !selectedMachine?.yearOfManufacture ||
        !selectedMachine?.machineQuantity ||
        !selectedMachine?.assetBahtAmount ||
        !selectedMachine?.guaranteeBahtAmount ||
        !selectedMachine?.registraName ||
        !selectedMachine?.address?.addressNumber ||
        !selectedMachine?.address?.moo ||
        !selectedMachine?.address?.provinceId ||
        !selectedMachine?.address?.districtId ||
        !selectedMachine?.address?.subDistrictId ||
        !selectedMachine?.address?.postalCode ||
        !selectedMachine?.machineryOwnerShipDocument ||
        !selectedMachine?.countryOfManufacture ||
        !selectedMachine?.machinePurchaseYear ||
        !selectedMachine?.assetCategory ||
        !selectedMachine?.machineStartDate ||
        !selectedMachine?.machinePurchaseAmount ||
        !selectedMachine?.machineStatus ||
        !selectedMachine?.machineRegisterationDocumentDate
      )
    ) {
      return;
    }


    if (selectedMachine?.isRegisteredNumber === false &&
      (
        !selectedMachine?.machineryList ||
        !selectedMachine?.machineryType ||
        !selectedMachine?.machineName
        || !selectedMachine?.machineBrand
        || !selectedMachine?.machineModel
        || !selectedMachine?.machineSerialNumber
        || !selectedMachine?.yearOfManufacture
        || !selectedMachine?.machineQuantity
        || !selectedMachine?.assetBahtAmount
        || !selectedMachine?.guaranteeBahtAmount
        || !selectedMachine?.address?.addressNumber
        || !selectedMachine?.address?.moo
        || !selectedMachine?.address?.provinceId
        || !selectedMachine?.address?.districtId
        || !selectedMachine?.address?.subDistrictId
        || !selectedMachine?.address?.postalCode
        || !selectedMachine?.machineType
        || !selectedMachine?.countryOfManufacture
        || !selectedMachine?.machinePurchaseYear
        || !selectedMachine?.assetCategory
        || !selectedMachine?.machineStartDate
        || !selectedMachine?.machinePurchaseAmount
        || !selectedMachine?.machineStatus
        || !selectedMachine?.referenceMachineDocumentTypeId
        || !selectedMachine?.referenceMachineDocumentDate
      )) {
      return
    }

    if (modeChange && (!selectedMachine?.changeDetail || selectedMachine?.changeDetail.trim() === "")) {
      return;
    }

    if (!selectedMachine || editIndex === null || !value) return;

    const newMachines = [...value];
    newMachines[editIndex] = selectedMachine;

    onChange?.(newMachines);
    setSubmited(false)
    popupRef.current?.closePopup();
  };

  const Is = selectedMachine?.otherCreditorJuristic?.juristicTypeId === 10

  const identification = selectedMachine?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId !== 2

  const isRegistered = selectedMachine?.isRegisteredNumber ?? true;


  return (
    <>
      <div className="w-full mt-4 px-[25px] ">
        <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-lg p-[25px]">
          <DataTable
            header="หลักทรัพย์ประเภทเครื่องจักร"
            data={value ?? []}
            columns={[
              { header: "ชื่อเครื่องจักร", key: "machineName" },
              { header: "เลขทะเบียนเครื่องจักร", key: "machineRegisteredNumber" },
              { header: "ชื่อยี่ห้อ", key: "machineBrand" },
              { header: "รุ่น", key: "machineModel" },
              {
                header: "มูลค่าหลักประกัน (บาท)", key: "assetBahtAmount"
                , render: (data) => data.assetBahtAmount != null ? Number(data.assetBahtAmount).toLocaleString("th-TH", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) : "-"
              },
              {
                header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)",
                key: "guaranteeBahtAmount",
                render: (data) => data.guaranteeBahtAmount != null ? Number(data.guaranteeBahtAmount).toLocaleString("th-TH", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) : "-"
              },
              {
                header: "สถานะการกรอกข้อมูล",
                key: "status",
                render: (data) => {
                  const rowIsRegistered = data?.isRegisteredNumber === true;
                  if (
                    rowIsRegistered &&
                    (
                      (data.machineryList || 0) == 0 ||
                      (data.machineryType || 0) == 0 ||
                      (data.machineName || 0) == 0 ||
                      (data.machineBrand || 0) == 0 ||
                      (data.machineModel || 0) == 0 ||
                      (data.yearOfManufacture || 0) == 0 ||
                      (data.machineSerialNumber || 0) == 0 ||
                      (data.machineQuantity || 0) == 0 ||
                      (data.assetBahtAmount || 0) == 0 ||
                      (data.guaranteeBahtAmount || 0) == 0 ||
                      (data.registraName || 0) == 0 ||
                      (data.address?.addressNumber || 0) == 0 ||
                      (data.address?.moo || 0) == 0 ||
                      (data.address?.provinceId || 0) == 0 ||
                      (data.address?.districtId || 0) == 0 ||
                      (data.address?.subDistrictId || 0) == 0 ||
                      (data.address?.postalCode || 0) == 0 ||
                      (data.machineryOwnerShipDocument || 0) == 0 ||
                      (data?.countryOfManufacture || 0) == 0
                      || (data?.machinePurchaseYear || 0) == 0
                      || (data?.assetCategory || 0) == 0
                      || (data?.machineStartDate || 0) == 0
                      || (data?.machinePurchaseAmount || 0) == 0
                      || (data?.machineStatus || 0) == 0
                    )
                  ) {

                    return <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>
                  }

                  if (
                    !rowIsRegistered &&
                    (
                      (data.machineryList || 0) == 0 ||
                      (data.machineryType || 0) == 0 ||
                      (data.machineName || 0) == 0 ||
                      (data.machineBrand || 0) == 0 ||
                      (data.machineModel || 0) == 0 ||
                      (data.yearOfManufacture || 0) == 0 ||
                      (data.machineSerialNumber || 0) == 0 ||
                      (data.machineQuantity || 0) == 0 ||
                      (data.assetBahtAmount || 0) == 0 ||
                      (data.guaranteeBahtAmount || 0) == 0 ||
                      (data.machineType || 0) == 0 ||
                      (data.address?.addressNumber || 0) == 0 ||
                      (data.address?.moo || 0) == 0 ||
                      (data.address?.provinceId || 0) == 0 ||
                      (data.address?.districtId || 0) == 0 ||
                      (data.address?.subDistrictId || 0) == 0 ||
                      (data.address?.postalCode || 0) == 0 ||
                      (data?.countryOfManufacture || 0) == 0
                      || (data?.referenceMachineDocumentTypeId || 0) == 0
                      || (data?.machinePurchaseYear || 0) == 0
                      || (data?.assetCategory || 0) == 0
                      || (data?.machineStartDate || 0) == 0
                      || (data?.machinePurchaseAmount || 0) == 0
                      || (data?.machineStatus || 0) == 0
                      || (data?.referenceMachineDocumentDate || 0) == 0
                    )
                  ) {
                    return <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>
                  }

                  return <span className="text-[#00A371]">ข้อมูลครบถ้วน</span>
                },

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


      <PopupDialog ref={popupRef} header="เครื่องจักร">
        <div className="w-full">
          <div className="grid grid-cols-2 gap-4 px-6">
            <BaseForm required label="ประเภทการมีทะเบียน" >
              <div className="flex gap-12">
                <SingleRadio
                  id="hasRegister"
                  value="YES"
                  label="มีทะเบียน"
                  selectedValue={isRegistered ? "YES" : "NO"}
                  onChange={() => handleChange("isRegisteredNumber", true)}
                  disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                />

                <SingleRadio
                  id="noRegister"
                  value="NO"
                  label="ไม่มีทะเบียน"
                  selectedValue={isRegistered ? "YES" : "NO"}
                  onChange={() => handleChange("isRegisteredNumber", false)}
                  disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                />
              </div>
            </BaseForm>
            <div></div>

            {isRegistered && (
              <>

                <BaseForm required label="Collateral Number">
                  <InputText
                    placeholder="Collateral Number"
                    value={selectedMachine?.cbsCollateralNumber?.toString() ?? undefined}
                    required
                    lpssubmited={lpssubmit}
                    disabled
                  />
                </BaseForm>

                <BaseForm></BaseForm>

                {/* ================= ข้อมูลเครื่องจักร ================= */}
                <BaseForm label="รายการเครื่องจักรและอุปกรณ์" required={true}>
                  <InputText
                    placeholder="รายการเครื่องจักรและอุปกรณ์"
                    value={selectedMachine?.machineryList ?? undefined}
                    maxLength={200}
                    onChange={(val) => handleChange("machineryList", val)}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ประเภท" required={true}>
                  <InputText
                    placeholder="ประเภท"
                    value={selectedMachine?.machineryType ?? undefined}
                    maxLength={200}
                    onChange={(val) => handleChange("machineryType", val)}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ชื่อเครื่องจักร" required={true}>
                  <InputText
                    placeholder="ชื่อเครื่องจักร"
                    value={selectedMachine?.machineName ?? undefined}
                    maxLength={51}
                    onChange={(val) => handleChange("machineName", val)}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>


                <BaseForm label="เลขทะเบียนเครื่องจักร" required>
                  <InputText
                    placeholder="เลขทะเบียนเครื่องจักร"
                    value={
                      selectedMachine?.machineRegisteredNumber ?? undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange("machineRegisteredNumber", val)
                    }
                    required
                    lpssubmited={lpssubmit}
                    disabled
                  />
                </BaseForm>



                <BaseForm label="ยี่ห้อ" required={true}>
                  <InputText
                    placeholder="ยี่ห้อ"
                    value={selectedMachine?.machineBrand ?? undefined}
                    maxLength={51}
                    onChange={(val) => handleChange("machineBrand", val)}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="รุ่น" required={true}>
                  <InputText
                    placeholder="รุ่น"
                    value={selectedMachine?.machineModel ?? undefined}
                    maxLength={51}
                    onChange={(val) => handleChange("machineModel", val)}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="ปีผลิต" required={true}>
                  <InputText
                    placeholder="ปีผลิต"
                    value={
                      selectedMachine?.yearOfManufacture ?? ""
                    }
                    onChange={(val) =>
                      handleChange("yearOfManufacture", val)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="หมายเลขเครื่อง (Serial Number)" required={true}>
                  <InputText
                    placeholder="หมายเลขเครื่อง"
                    value={selectedMachine?.machineSerialNumber ?? undefined}
                    maxLength={51}
                    onChange={(val) =>
                      handleChange("machineSerialNumber", val)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="จำนวนเครื่อง" required={true}>
                  <InputText
                    placeholder="จำนวนเครื่อง"
                    value={selectedMachine?.machineQuantity?.toString() ?? ""}
                    onChange={(val) =>
                      handleChange("machineQuantity", Number(val) || 0)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <div></div>


                {/* ================= มูลค่าหลักประกัน ================= */}






                <BaseForm label="หน่วยงานที่ออกเลขทะเบียน" required={true}>
                  <InputText
                    placeholder="หน่วยงานที่ออกเลขทะเบียน"
                    value={selectedMachine?.registraName}
                    maxLength={51}
                    onChange={(val) => handleChange("registraName", val)}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="ประเภทจดทะเบียน">
                  <InputText
                    placeholder="ประเภทจดทะเบียน"
                    value={
                      selectedMachine?.machineRegisterType
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange("machineRegisterType", val)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm
                  label="เลขที่หนังสือสำคัญแสดงการจดทะเบียนเครื่องจักร (ร.2/1)"
                  required={true}
                >
                  <InputText
                    placeholder="เลขที่หนังสือสำคัญแสดงการจดทะเบียนเครื่องจักร (ร.2/1)"
                    value={
                      selectedMachine?.machineryOwnerShipDocument ??
                      undefined
                    }
                    onChange={(e) => {
                      handleChange("machineryOwnerShipDocument", e);
                    }}
                    minLength={6}
                    maxLength={6}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    num
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                    forceErrorMessage={
                      selectedMachine?.isRegisteredNumber === true &&
                        selectedMachine?.machineryOwnerShipDocument &&
                        selectedMachine.machineryOwnerShipDocument.length > 0 &&
                        selectedMachine.machineryOwnerShipDocument.length !== 6
                        ? "กรุณากรอกเลขที่ให้ครบ 6 ตัว"
                        : undefined
                    }
                  />

                </BaseForm>

                <BaseForm label="วันที่จดทะเบียนเครื่องจักรกับสจก. " required={true}>
                  <DatePickerComponent
                    pickerType="date"
                    value={selectedMachine?.machineRegisterationDocumentDate}
                    onChange={(val: Dayjs | null) =>
                      handleChange("machineRegisterationDocumentDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                    }
                    placeholder="วันที่จดทะเบียนเครื่องจักรกับสจก."
                    onClear={() => {
                      handleChange("machineRegisterationDocumentDate", undefined);
                    }}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                {/* ================= ที่ตั้งเครื่องจักร ================= */}

                <BaseForm label="เลขที่ตั้งเครื่องจักร" required={true}>
                  <InputText
                    placeholder="เลขที่ตั้งเครื่องจักร"
                    value={
                      selectedMachine?.address?.addressNumber ??
                      ""
                    }
                    onChange={(val) =>
                      handleChange(
                        ["address", "addressNumber"],
                        val
                      )
                    }
                    maxLength={20}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="หมู่ที่" required={true}>
                  <InputText
                    placeholder="หมู่ที่"
                    value={
                      selectedMachine?.address?.moo ?? undefined
                    }
                    maxLength={3}
                    onChange={(val) =>
                      handleChange(["address", "moo"], val)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="อาคาร">
                  <InputText
                    placeholder="อาคาร"
                    value={
                      selectedMachine?.address?.building ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(["address", "building"], val)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="เลขที่ห้อง">
                  <InputText
                    placeholder="เลขที่ห้อง"
                    value={
                      selectedMachine?.address?.roomNumber ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(
                        ["address", "roomNumber"],
                        val
                      )
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="ชั้นที่">
                  <InputText
                    placeholder="ชั้นที่"
                    value={
                      selectedMachine?.address?.floor ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(["address", "floor"], val)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>


                <BaseForm label="หมู่บ้าน">
                  <InputText
                    placeholder="หมู่บ้าน"
                    value={
                      selectedMachine?.address?.village ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(e) =>
                      handleChange(["address", "village"], e)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>


                <BaseForm label="ตรอก/ซอย">
                  <InputText
                    placeholder="ตรอก/ซอย"
                    value={
                      selectedMachine?.address?.alley ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(e) =>
                      handleChange(["address", "alley"], e)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>


                <BaseForm label="ถนน">
                  <InputText
                    placeholder="ถนน"
                    value={
                      selectedMachine?.address?.road ?? undefined
                    }
                    maxLength={51}
                    onChange={(e) =>
                      handleChange(["address", "road"], e)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>


                <BaseForm required={true} label="จังหวัด">
                  <Dropdown
                    data={provinceDropDown}
                    value={
                      selectedMachine?.address?.provinceId ??
                      undefined
                    }
                    onChange={(val, data) => {
                      const prevProvinceId = selectedMachine?.address?.provinceId;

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
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>


                <BaseForm required={true} label="อำเภอ/เขต">
                  <Dropdown
                    data={districtDropDown}
                    value={
                      selectedMachine?.address?.districtId ??
                      undefined
                    }
                    onChange={(val) => {
                      const prevDistrictId = selectedMachine?.address?.districtId;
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
                        !selectedMachine?.address?.provinceId
                      ) {
                        setDistrictTypeDropDown([]);
                        setSubDistrictDropDown([]);
                      } else {
                        RequestFormService.getRegistrationCreate(undefined,
                          selectedMachine?.address?.provinceId, undefined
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
                      selectedMachine?.address?.subDistrictId ??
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
                      )
                      handleChange(
                        ["address", "postalCode"],
                        undefined
                      );
                    }}
                    onOpen={() => {
                      if (
                        !selectedMachine?.address?.districtId
                      ) {
                        setSubDistrictDropDown([]);
                      } else {
                        RequestFormService.getRegistrationCreate(undefined, undefined,
                          selectedMachine?.address?.districtId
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


                <BaseForm required={true} label="รหัสไปรษณีย์">
                  <InputText
                    placeholder="รหัสไปรษณีย์"
                    value={
                      selectedMachine?.address?.postalCode ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange(["address", "postalCode"], e)
                    }
                    maxLength={5}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                {/* ================= ข้อมูลการจดทะเบียน ================= */}



                {/* <BaseForm label="วันที่จดทะเบียนเครื่องจักรกับสจก. " required>
                  <InputText
                    placeholder="วันที่จดทะเบียนเครื่องจักรกับสจก."
                    value={formatThaiDate(
                      selectedMachine?.machineRegisterationDocumentDate
                    )}
                    disabled
                  />
                </BaseForm> */}

                <BaseForm label="ประเทศที่ผลิต" required={true}>
                  <InputText
                    placeholder="ประเทศที่ผลิต"
                    value={
                      selectedMachine?.countryOfManufacture ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange("countryOfManufacture", e)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ปีที่ซื้อ (พ.ศ)" required={true}>
                  <DatePickerComponent
                    pickerType="date"
                    value={selectedMachine?.machinePurchaseYear}
                    onChange={(val: Dayjs | null) =>
                      handleChange("machinePurchaseYear", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                    }
                    placeholder="ปีที่ซื้อ (พ.ศ)"
                    onClear={() => {
                      handleChange("machinePurchaseYear", undefined);
                    }}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="หมวดหมู่ทรัพย์" required={true}>
                  <InputText
                    placeholder="หมวดหมู่ทรัพย์"
                    value={
                      selectedMachine?.assetCategory ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange("assetCategory", e)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="วันที่เริ่มใช้งาน" required={true}>
                  <DatePickerComponent
                    pickerType="date"
                    value={selectedMachine?.machineStartDate}
                    onChange={(val: Dayjs | null) =>
                      handleChange("machineStartDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                    }

                    placeholder="วันที่เริ่มใช้งาน"
                    onClear={() => {
                      handleChange("machineStartDate", undefined);
                    }}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ราคาซื้อ (บาท)" required={true}>
                  <InputNumberFormat
                    placeholder="ราคาซื้อ (บาท)"
                    value={
                      selectedMachine?.machinePurchaseAmount ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange("machinePurchaseAmount", e)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <div></div>

                <BaseForm label="สถานะการใช้งาน" required={true}>
                  <InputText
                    placeholder="สถานะการใช้งาน"
                    value={
                      selectedMachine?.machineStatus ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange("machineStatus", e)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="หมายเหตุ" >
                  <InputText
                    placeholder="หมายเหตุ"
                    value={
                      selectedMachine?.remark ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange("remark", e)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="มูลค่าหลักประกัน (บาท)" required={true}>
                  <InputNumberFormat
                    placeholder="มูลค่าหลักประกัน (บาท)"
                    value={selectedMachine?.assetBahtAmount ?? undefined}
                    onChange={(val) =>
                      handleChange("assetBahtAmount", val)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)" required>
                  <InputText placeholder="มูลค่าหลักประกัน (ตัวอักษร)"
                    value={CurrencyTextService.numberToThaiText(selectedMachine?.assetBahtAmount ?? 0)}
                    disabled />
                </BaseForm>



                <BaseForm
                  label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                  required={true}
                >
                  <InputNumberFormat
                    placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                    value={
                      selectedMachine?.guaranteeBahtAmount ?? undefined
                    }
                    onChange={(val) =>
                      handleChange("guaranteeBahtAmount", val)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
                  <InputText placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                    value={CurrencyTextService.numberToThaiText(selectedMachine?.guaranteeBahtAmount ?? 0)} disabled />
                </BaseForm>


                <div className="col-span-2">
                  <DataTable
                    header="ข้อมูลผู้ให้หลักประกัน"
                    data={selectedMachine?.collacteralOwnerInfos ?? []}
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

                <div className="grid grid-cols-2 ">
                  <label className="mt-2">เจ้าหนี้บุริมสิทธิรายอื่น</label>
                  <div>
                    <div>
                      {!showForm && isEdit && (
                        <div className="w-[120px] h-[40px]">
                          <Button
                            text="เพิ่มเจ้าหนี้"
                            outline
                            onClick={() => setShowForm(true)}
                          />
                        </div>
                      )}
                      {showForm && isEdit && (
                        <>
                          <div className="w-[43px] h-[34px]">
                            <Button
                              outline
                              bgColor="red"
                              iconSrc="/icons/delete.svg"
                              onClick={() => setShowForm(false)}
                            />
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div></div>

                {showForm && (<>
                  <div className="w-[calc(100%-8px)]">
                    <BaseForm label="ประเภทเจ้าหนี้บุริมสิทธิ">
                      <div className="flex gap-6 pl-2 pt-1">
                        <SingleRadio
                          id="person"
                          value="PERSON"
                          label="บุคคลธรรมดา"
                          selectedValue={creditorType}
                          onChange={(e) => {
                            handleChange(
                              ["otherCreditorPersonType", "personTypeId"],
                              1
                            )
                          }}
                          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}

                        />
                        <SingleRadio
                          id="juristic"
                          value="JURISTIC"
                          label="นิติบุคคล"
                          selectedValue={creditorType}
                          onChange={(e) => {
                            handleChange(
                              ["otherCreditorPersonType", "personTypeId"],
                              2
                            )
                          }}
                          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}

                        />
                      </div>
                    </BaseForm>
                  </div>

                  {creditorType === "PERSON" && (<>
                    <div></div>
                    <BaseForm className="col-span-2" label="สัญชาติ">
                      <Dropdown
                        data={nationalityDropDown}
                        value={selectedMachine?.otherCreditorIndividual?.nationalityId ?? undefined}
                        onChange={(val) =>
                          handleChange(["otherCreditorIndividual", "nationalityId"], val)
                        }
                        labelKey="nationalityTh"
                        valueKey="countryId"
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>
                    <div></div>

                    <BaseForm label="หลักฐานแสดงตัวตน">
                      <Dropdown
                        data={identificationDropDown}
                        value={selectedMachine?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId ?? undefined}
                        onChange={(val, data) => {
                          const identificationDocumentTypeId = selectedMachine?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId;

                          const newIdentificationDocumentTypeId = data ? data.identificationDocumentTypeId : undefined;

                          handleChange(["otherCreditorIndividual", "identificationDocument", "identificationDocumentTypeId"], newIdentificationDocumentTypeId)

                          if (identificationDocumentTypeId !== newIdentificationDocumentTypeId) {
                            handleChange(["otherCreditorIndividual", "identificationDocument", "identificationDocumentTypeOtherValue"], "")
                          }
                        }}
                        labelKey="identificationDocumentTypeTh"
                        valueKey="identificationDocumentTypeId"
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>


                    <BaseForm label="ระบุหลักฐานแสดงตัวตน กรณีบัตรอื่นๆ">
                      <InputText
                        placeholder="ระบุหลักฐานแสดงตัวตน กรณีบัตรอื่นๆ"
                        value={selectedMachine?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue ?? undefined}
                        maxLength={51}
                        onChange={(val) =>
                          handleChange(["otherCreditorIndividual", "identificationDocument", "identificationDocumentTypeOtherValue"], val)
                        }
                        disabled={((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))) || identification}
                      />
                    </BaseForm>




                    <BaseForm label="เลขที่หลักฐานแสดงตัวตน">
                      <InputText
                        placeholder="เลขที่หลักฐานแสดงตัวตน"
                        value={selectedMachine?.otherCreditorIndividual?.identificationDocument?.value ?? undefined}
                        maxLength={51}
                        onChange={(val) =>
                          handleChange(["otherCreditorIndividual", "identificationDocument", "value"], val)
                        }
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>



                    <BaseForm label="วันหมดอายุหลักฐานแสดงตัวตน">
                      <DatePickerComponent
                        pickerType="date"
                        placeholder="วันหมดอายุหลักฐานแสดงตัวตน"
                        value={selectedMachine?.otherCreditorIndividual?.identificationDocument?.expiredDate ?? ""}
                        onChange={(date: Dayjs, dateString: string | string[]) =>
                          handleChange(["otherCreditorIndividual", "identificationDocument", "expiredDate"], date?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                        }
                        onClear={() => {
                          handleChange(["otherCreditorIndividual", "identificationDocument", "expiredDate"], undefined);
                        }}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>

                    <BaseForm label="คำนำหน้า">
                      <Dropdown
                        data={prefixDropDown}
                        value={selectedMachine?.otherCreditorIndividual?.prefixThId ?? undefined}
                        labelKey="dbdPrefixNameTh"
                        valueKey="prefixId"
                        onChange={(val) =>
                          handleChange(["otherCreditorIndividual", "prefixThId"], val)
                        }
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>
                    <div></div>

                    <BaseForm label="ชื่อ">
                      <InputText
                        placeholder="ชื่อ"
                        value={selectedMachine?.otherCreditorIndividual?.firstNameTh ?? undefined}
                        maxLength={51}
                        onChange={(val) =>
                          handleChange(["otherCreditorIndividual", "firstNameTh"], val)
                        }
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>

                    <BaseForm label="นามสกุล">
                      <InputText
                        placeholder="ชื่อ"
                        value={selectedMachine?.otherCreditorIndividual?.lastNameTh ?? undefined}
                        maxLength={51}
                        onChange={(val) =>
                          handleChange(["otherCreditorIndividual", "lastNameTh"], val)
                        }
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>



                    <BaseForm label="เลขที่">
                      <InputText
                        placeholder="เลขที่"
                        value={selectedMachine?.otherCreditorAddress?.addressNumber ?? undefined}
                        maxLength={51}
                        onChange={(val) =>
                          handleChange(["otherCreditorAddress", "addressNumber"], val)
                        }
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>



                    <BaseForm label="หมู่">
                      <InputText
                        placeholder="หมู่"
                        value={selectedMachine?.otherCreditorAddress?.moo ?? undefined}
                        maxLength={3}
                        onChange={(val) =>
                          handleChange(["otherCreditorAddress", "moo"], val)
                        }
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>

                    <BaseForm label="อาคาร">
                      <InputText
                        placeholder="อาคาร"
                        value={selectedMachine?.otherCreditorAddress?.building ?? undefined}
                        maxLength={51}
                        onChange={(e) => handleChange(["otherCreditorAddress", "building"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>
                    <BaseForm label="เลขที่ห้อง">
                      <InputText
                        placeholder="เลขที่ห้อง"
                        value={selectedMachine?.otherCreditorAddress?.roomNumber ?? undefined}
                        maxLength={51}
                        onChange={(e) => handleChange(["otherCreditorAddress", "roomNumber"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>
                    <BaseForm label="ชั้นที่">
                      <InputText
                        placeholder="ชั้นที่"
                        value={selectedMachine?.otherCreditorAddress?.floor ?? undefined}
                        maxLength={51}
                        onChange={(e) => handleChange(["otherCreditorAddress", "floor"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>
                    <BaseForm label="หมู่บ้าน">
                      <InputText
                        placeholder="หมู่บ้าน"
                        value={selectedMachine?.otherCreditorAddress?.village ?? undefined}
                        maxLength={51}
                        onChange={(e) => handleChange(["otherCreditorAddress", "village"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>
                    <BaseForm label="ตรอก/ซอย">
                      <InputText
                        placeholder="ตรอก/ซอย"
                        value={selectedMachine?.otherCreditorAddress?.alley ?? undefined}
                        maxLength={51}
                        onChange={(e) => handleChange(["otherCreditorAddress", "alley"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>

                    <BaseForm label="ถนน">
                      <InputText
                        placeholder="ถนน"
                        value={selectedMachine?.otherCreditorAddress?.road ?? undefined}
                        maxLength={51}
                        onChange={(e) => handleChange(["otherCreditorAddress", "road"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>

                    <BaseForm label="จังหวัด">
                      <Dropdown
                        data={provinceDropDown}
                        value={
                          selectedMachine?.otherCreditorAddress?.provinceId ??
                          undefined
                        }
                        onChange={(val, data) => {
                          const prevProvinceId = selectedMachine?.otherCreditorAddress?.provinceId;

                          // ถ้าเลือกค่าใหม่ (หรือเลือกจาก list)
                          const nextProvinceId = data ? data.provinceId : undefined;

                          // set จังหวัด
                          handleChange(["otherCreditorAddress", "provinceId"], nextProvinceId);

                          // ✅ ถ้าเปลี่ยนจังหวัดจริง ๆ ให้ล้าง chain ลงไปทั้งหมด
                          if (nextProvinceId !== prevProvinceId) {
                            handleChange(["otherCreditorAddress", "districtId"], undefined);
                            handleChange(["otherCreditorAddress", "subDistrictId"], undefined);
                            handleChange(["otherCreditorAddress", "postalCode"], undefined);

                            setDistrictTypeDropDown([]);
                            setSubDistrictDropDown([]);
                          }
                        }}
                        labelKey="dbdProvinceName"
                        valueKey="provinceId"
                        placeholder="เลือกจังหวัด"
                        onClear={() => {
                          handleChange(
                            ["otherCreditorAddress", "provinceId"],
                            undefined
                          );
                          handleChange(
                            ["otherCreditorAddress", "districtId"],
                            undefined
                          );
                          handleChange(
                            ["otherCreditorAddress", "subDistrictId"],
                            undefined
                          );
                          handleChange(
                            ["otherCreditorAddress", "postalCode"],
                            undefined
                          );
                        }}

                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>



                    <BaseForm label="อำเภอ/เขต">
                      <Dropdown
                        data={districtDropDown}
                        value={
                          selectedMachine?.otherCreditorAddress?.districtId ??
                          undefined
                        }
                        onChange={(val) => {
                          const prevDistrictId = selectedMachine?.otherCreditorAddress?.districtId;
                          const nextDistrictId = val ?? undefined;

                          handleChange(["otherCreditorAddress", "districtId"], nextDistrictId);

                          // ✅ ถ้าเปลี่ยนอำเภอจริง ๆ → ล้างตำบล/รหัสไปรษณีย์
                          if (nextDistrictId !== prevDistrictId) {
                            handleChange(["otherCreditorAddress", "subDistrictId"], undefined);
                            handleChange(["otherCreditorAddress", "postalCode"], undefined);
                            setSubDistrictDropDown([]);
                          }
                        }
                        }
                        labelKey="dbdDistrictName"
                        valueKey="districtId"
                        placeholder="เลือกอำเภอ/เขต"
                        onClear={() => {
                          handleChange(
                            ["otherCreditorAddress", "districtId"],
                            undefined
                          );
                          handleChange(
                            ["otherCreditorAddress", "subDistrictId"],
                            undefined
                          );
                          handleChange(
                            ["otherCreditorAddress", "postalCode"],
                            undefined
                          );
                        }}
                        onOpen={() => {
                          if (
                            !selectedMachine?.otherCreditorAddress?.provinceId
                          ) {
                            setDistrictTypeDropDown([]);
                            setSubDistrictDropDown([]);
                          } else {
                            RequestFormService.getRegistrationCreate(undefined,
                              selectedMachine?.otherCreditorAddress?.provinceId, undefined
                            )
                              .then((res) => {
                                setDistrictTypeDropDown(res.districts);
                              })
                              .catch((err) => {
                                error({ title: err.error });
                              });
                          }
                        }}

                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>



                    <BaseForm label="ตำบล/แขวง">
                      <Dropdown
                        data={subDistrictDropDown}
                        value={
                          selectedMachine?.otherCreditorAddress?.subDistrictId ??
                          undefined
                        }
                        onChange={(val, data) => {
                          handleChange(
                            ["otherCreditorAddress", "subDistrictId"],
                            val
                          )
                          handleChange(["otherCreditorAddress", "postalCode"], data?.postalCode);
                        }}
                        labelKey="dbdSubDistrictName"
                        valueKey="subDistrictId"
                        placeholder="เลือกตำบล/แขวง"
                        onClear={() => {
                          handleChange(
                            ["otherCreditorAddress", "subDistrictId"],
                            undefined
                          );
                          handleChange(
                            ["otherCreditorAddress", "postalCode"],
                            undefined
                          );
                        }}
                        onOpen={() => {
                          if (
                            !selectedMachine?.otherCreditorAddress?.districtId
                          ) {
                            setSubDistrictDropDown([]);
                          } else {
                            RequestFormService.getRegistrationCreate(undefined, undefined,
                              selectedMachine?.otherCreditorAddress?.districtId
                            )
                              .then((res) => {
                                setSubDistrictDropDown(res.subDistricts);
                              })
                              .catch((err) => {
                                error({ title: err.error });
                              });
                          }
                        }}

                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>



                    <BaseForm label="รหัสไปรษณีย์">
                      <InputText
                        placeholder="รหัสไปรษณีย์"
                        value={selectedMachine?.otherCreditorAddress?.postalCode ?? undefined}
                        maxLength={5}
                        onChange={(e) =>
                          handleChange(["otherCreditorAddress", "postalCode"], e)
                        }

                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>

                    <BaseForm label="โทรศัพท์">
                      <InputText
                        placeholder="เบอร์โทร"
                        maxLength={10}
                        value={selectedMachine?.otherCreditorIndividual?.phoneNumber ?? undefined}
                        onChange={(e) => handleChange(["otherCreditorIndividual", "phoneNumber"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>





                  </>)}
                  {creditorType === "JURISTIC" && (<>
                    {/* ================= ข้อมูลนิติบุคคล ================= */}
                    <div></div>

                    <BaseForm label="ประเภทนิติบุคคล" >
                      <Dropdown
                        data={juristicTypeDropDown}
                        placeholder="เลือกประเภทนิติบุคคล"
                        value={
                          selectedMachine?.otherCreditorJuristic?.juristicTypeId ??
                          undefined
                        }
                        labelKey="juristicName"
                        valueKey="juristicTypeId"
                        onChange={(val) => handleChange(["otherCreditorJuristic", "juristicTypeId"], val)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>



                    <BaseForm label="ระบุประเภทนิติบุคคลอื่นๆ">
                      <InputText
                        placeholder="ระบุประเภทนิติบุคคลอื่นๆ"
                        value={
                          selectedMachine?.otherCreditorJuristic?.juristicTypeOtherValue ??
                          undefined
                        }
                        onChange={(val) => handleChange(["otherCreditorJuristic", "juristicTypeOtherValue"], val)}
                        disabled={((!Is) || (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)))}
                      />
                    </BaseForm>


                    <BaseForm label="ประเทศที่จดทะเบียนนิติบุคคล" >
                      <Dropdown
                        data={nationalityDropDown}
                        placeholder="ประเทศที่จดทะเบียนนิติบุคคล"
                        value={

                          selectedMachine?.otherCreditorJuristic?.registeredCountryId ??
                          undefined
                        }
                        labelKey="countryTh"
                        valueKey="countryId"
                        onChange={(val) => handleChange(["otherCreditorJuristic", "registeredCountryId"], val)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>



                    <BaseForm label="เลขทะเบียนนิติบุคคล" >
                      <InputText
                        placeholder="เลขทะเบียนนิติบุคคล"
                        value={
                          selectedMachine?.otherCreditorJuristic?.registrationNumber ??
                          undefined
                        }
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        onChange={(val) => handleChange(["otherCreditorJuristic", "registrationNumber"], val)} />
                    </BaseForm>



                    <BaseForm label="ชื่อนิติบุคคล" >
                      <InputText
                        placeholder="ชื่อนิติบุคคล"
                        value={
                          selectedMachine?.otherCreditorJuristic?.juristicNameTh ??
                          undefined
                        }
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        onChange={(val) => handleChange(["otherCreditorJuristic", "juristicNameTh"], val)} />
                    </BaseForm>



                    <BaseForm label="เลขที่">
                      <InputText
                        placeholder="เลขที่"
                        value={selectedMachine?.otherCreditorAddress?.addressNumber ?? undefined}
                        maxLength={51}
                        onChange={(val) =>
                          handleChange(["otherCreditorAddress", "addressNumber"], val)
                        }
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>



                    <BaseForm label="หมู่">
                      <InputText
                        placeholder="หมู่"
                        value={selectedMachine?.otherCreditorAddress?.moo ?? undefined}
                        maxLength={3}
                        onChange={(val) =>
                          handleChange(["otherCreditorAddress", "moo"], val)
                        }
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>

                    <BaseForm label="อาคาร">
                      <InputText
                        placeholder="อาคาร"
                        value={selectedMachine?.otherCreditorAddress?.building ?? undefined}
                        maxLength={51}
                        onChange={(e) => handleChange(["otherCreditorAddress", "building"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>
                    <BaseForm label="เลขที่ห้อง">
                      <InputText
                        placeholder="เลขที่ห้อง"
                        value={selectedMachine?.otherCreditorAddress?.roomNumber ?? undefined}
                        maxLength={51}
                        onChange={(e) => handleChange(["otherCreditorAddress", "roomNumber"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>
                    <BaseForm label="ชั้นที่">
                      <InputText
                        placeholder="ชั้นที่"
                        value={selectedMachine?.otherCreditorAddress?.floor ?? undefined}
                        maxLength={51}
                        onChange={(e) => handleChange(["otherCreditorAddress", "floor"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>
                    <BaseForm label="หมู่บ้าน">
                      <InputText
                        placeholder="หมู่บ้าน"
                        value={selectedMachine?.otherCreditorAddress?.village ?? undefined}
                        maxLength={51}
                        onChange={(e) => handleChange(["otherCreditorAddress", "village"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>
                    <BaseForm label="ตรอก/ซอย">
                      <InputText
                        placeholder="ตรอก/ซอย"
                        value={selectedMachine?.otherCreditorAddress?.alley ?? undefined}
                        maxLength={51}
                        onChange={(e) => handleChange(["otherCreditorAddress", "alley"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>

                    <BaseForm label="ถนน">
                      <InputText
                        placeholder="ถนน"
                        value={selectedMachine?.otherCreditorAddress?.road ?? undefined}
                        maxLength={51}
                        onChange={(e) => handleChange(["otherCreditorAddress", "road"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>

                    <BaseForm label="จังหวัด">
                      <Dropdown
                        data={provinceDropDown}
                        value={
                          selectedMachine?.otherCreditorAddress?.provinceId ??
                          undefined
                        }
                        onChange={(val, data) => {
                          const prevProvinceId = selectedMachine?.otherCreditorAddress?.provinceId;

                          // ถ้าเลือกค่าใหม่ (หรือเลือกจาก list)
                          const nextProvinceId = data ? data.provinceId : undefined;

                          // set จังหวัด
                          handleChange(["otherCreditorAddress", "provinceId"], nextProvinceId);

                          // ✅ ถ้าเปลี่ยนจังหวัดจริง ๆ ให้ล้าง chain ลงไปทั้งหมด
                          if (nextProvinceId !== prevProvinceId) {
                            handleChange(["otherCreditorAddress", "districtId"], undefined);
                            handleChange(["otherCreditorAddress", "subDistrictId"], undefined);
                            handleChange(["otherCreditorAddress", "postalCode"], undefined);

                            setDistrictTypeDropDown([]);
                            setSubDistrictDropDown([]);
                          }
                        }}
                        labelKey="dbdProvinceName"
                        valueKey="provinceId"
                        placeholder="เลือกจังหวัด"
                        onClear={() => {
                          handleChange(
                            ["otherCreditorAddress", "provinceId"],
                            undefined
                          );
                          handleChange(
                            ["otherCreditorAddress", "districtId"],
                            undefined
                          );
                          handleChange(
                            ["otherCreditorAddress", "subDistrictId"],
                            undefined
                          );
                          handleChange(
                            ["otherCreditorAddress", "postalCode"],
                            undefined
                          );
                        }}

                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>



                    <BaseForm label="อำเภอ/เขต">
                      <Dropdown
                        data={districtDropDown}
                        value={
                          selectedMachine?.otherCreditorAddress?.districtId ??
                          undefined
                        }
                        onChange={(val) => {
                          const prevDistrictId = selectedMachine?.otherCreditorAddress?.districtId;
                          const nextDistrictId = val ?? undefined;

                          handleChange(["otherCreditorAddress", "districtId"], nextDistrictId);

                          // ✅ ถ้าเปลี่ยนอำเภอจริง ๆ → ล้างตำบล/รหัสไปรษณีย์
                          if (nextDistrictId !== prevDistrictId) {
                            handleChange(["otherCreditorAddress", "subDistrictId"], undefined);
                            handleChange(["otherCreditorAddress", "postalCode"], undefined);
                            setSubDistrictDropDown([]);
                          }
                        }
                        }
                        labelKey="dbdDistrictName"
                        valueKey="districtId"
                        placeholder="เลือกอำเภอ/เขต"
                        onClear={() => {
                          handleChange(
                            ["otherCreditorAddress", "districtId"],
                            undefined
                          );
                          handleChange(
                            ["otherCreditorAddress", "subDistrictId"],
                            undefined
                          );
                          handleChange(
                            ["otherCreditorAddress", "postalCode"],
                            undefined
                          );
                        }}
                        onOpen={() => {
                          if (
                            !selectedMachine?.otherCreditorAddress?.provinceId
                          ) {
                            setDistrictTypeDropDown([]);
                            setSubDistrictDropDown([]);
                          } else {
                            RequestFormService.getRegistrationCreate(undefined,
                              selectedMachine?.otherCreditorAddress?.provinceId, undefined
                            )
                              .then((res) => {
                                setDistrictTypeDropDown(res.districts);
                              })
                              .catch((err) => {
                                error({ title: err.error });
                              });
                          }
                        }}

                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>



                    <BaseForm label="ตำบล/แขวง">
                      <Dropdown
                        data={subDistrictDropDown}
                        value={
                          selectedMachine?.otherCreditorAddress?.subDistrictId ??
                          undefined
                        }
                        onChange={(val, data) => {
                          handleChange(
                            ["otherCreditorAddress", "subDistrictId"],
                            val
                          )
                          handleChange(["otherCreditorAddress", "postalCode"], data?.postalCode);
                        }}
                        labelKey="dbdSubDistrictName"
                        valueKey="subDistrictId"
                        placeholder="เลือกตำบล/แขวง"
                        onClear={() => {
                          handleChange(
                            ["otherCreditorAddress", "subDistrictId"],
                            undefined
                          );
                          handleChange(
                            ["otherCreditorAddress", "postalCode"],
                            undefined
                          );
                        }}
                        onOpen={() => {
                          if (
                            !selectedMachine?.otherCreditorAddress?.districtId
                          ) {
                            setSubDistrictDropDown([]);
                          } else {
                            RequestFormService.getRegistrationCreate(undefined, undefined,
                              selectedMachine?.otherCreditorAddress?.districtId
                            )
                              .then((res) => {
                                setSubDistrictDropDown(res.subDistricts);
                              })
                              .catch((err) => {
                                error({ title: err.error });
                              });
                          }
                        }}

                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>



                    <BaseForm label="รหัสไปรษณีย์">
                      <InputText
                        placeholder="รหัสไปรษณีย์"
                        value={selectedMachine?.otherCreditorAddress?.postalCode ?? undefined}
                        maxLength={5}
                        onChange={(e) =>
                          handleChange(["otherCreditorAddress", "postalCode"], e)
                        }

                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>

                    <BaseForm label="โทรศัพท์">
                      <InputText
                        placeholder="เบอร์โทร"
                        maxLength={10}
                        value={selectedMachine?.otherCreditorIndividual?.phoneNumber ?? undefined}
                        onChange={(e) => handleChange(["otherCreditorIndividual", "phoneNumber"], e)}
                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                      />
                    </BaseForm>
                  </>)}
                </>)}
              </>
            )}

            {!isRegistered && (
              <>
                {/* ================= ข้อมูลเครื่องจักร ================= */}

                <BaseForm required label="Collateral Number">
                  <InputText
                    placeholder="Collateral Number"
                    value={selectedMachine?.cbsCollateralNumber?.toString() ?? undefined}
                    required
                    lpssubmited={lpssubmit}
                    disabled
                  />
                </BaseForm>

                <BaseForm></BaseForm>
                <BaseForm label="รายการเครื่องจักรและอุปกรณ์" required={true}>
                  <InputText
                    placeholder="รายการเครื่องจักรและอุปกรณ์"
                    value={selectedMachine?.machineryList ?? undefined}
                    maxLength={200}
                    onChange={(val) => handleChange("machineryList", val)}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ประเภท" required={true}>
                  <InputText
                    placeholder="ประเภท"
                    value={selectedMachine?.machineryType ?? undefined}
                    maxLength={200}
                    onChange={(val) => handleChange("machineryType", val)}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ชื่อเครื่องจักร" required={true}>
                  <InputText
                    placeholder="ชื่อเครื่องจักร"
                    value={selectedMachine?.machineName ?? undefined}
                    maxLength={51}
                    onChange={(val) => handleChange("machineName", val)}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <div></div>


                <BaseForm label="ยี่ห้อ" required={true}>
                  <InputText
                    placeholder="ยี่ห้อ"
                    value={selectedMachine?.machineBrand ?? undefined}
                    maxLength={51}
                    onChange={(val) => handleChange("machineBrand", val)}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="รุ่น" required={true}>
                  <InputText
                    placeholder="รุ่น"
                    value={selectedMachine?.machineModel ?? undefined}
                    maxLength={51}
                    onChange={(val) => handleChange("machineModel", val)}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="ปีผลิต" required={true}>
                  <InputText
                    placeholder="ปีผลิต"
                    value={
                      selectedMachine?.yearOfManufacture ?? ""
                    }
                    onChange={(val) =>
                      handleChange("yearOfManufacture", val)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="หมายเลขเครื่อง (Serial Number)" required={true}>
                  <InputText
                    placeholder="หมายเลขเครื่อง"
                    value={selectedMachine?.machineSerialNumber ?? undefined}
                    maxLength={51}
                    onChange={(val) =>
                      handleChange("machineSerialNumber", val)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="จำนวนเครื่อง" required={true}>
                  <InputText
                    placeholder="จำนวนเครื่อง"
                    value={selectedMachine?.machineQuantity?.toString() ?? ""}
                    onChange={(val) =>
                      handleChange("machineQuantity", Number(val) || 0)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ชนิด/ประเภทเครื่องจักร" required={true}>
                  <InputText
                    placeholder="ชนิด/ประเภทเครื่องจักร"
                    value={
                      selectedMachine?.machineType ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange("machineType", e)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ประเภทเอกสารสิทธิอ้างอิง" required={true}>
                  <Dropdown
                    data={machineDocumentDropDown}
                    value={selectedMachine?.referenceMachineDocumentTypeId ?? undefined}
                    onChange={(e) => handleChange("referenceMachineDocumentTypeId", e)}
                    labelKey="dbdMachineDocumentTypeName"
                    valueKey="machineDocumentTypeId"
                    placeholder="ขนิด/ประเภททรัพย์การเช่า"
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="วันที่เอกสารอ้างอิง" required={true}>
                  <DatePickerComponent
                    pickerType="date"
                    value={selectedMachine?.referenceMachineDocumentDate}
                    onChange={(val: Dayjs | null) =>
                      handleChange("referenceMachineDocumentDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                    }
                    placeholder="วันที่เอกสารอ้างอิง."
                    onClear={() => {
                      handleChange("referenceMachineDocumentDate", undefined);
                    }}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>


                <BaseForm label="เลขที่ตั้งเครื่องจักร" required={true}>
                  <InputText
                    placeholder="เลขที่ตั้งเครื่องจักร"
                    value={
                      selectedMachine?.address?.addressNumber ??
                      ""
                    }
                    onChange={(val) =>
                      handleChange(
                        ["address", "addressNumber"],
                        val
                      )
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="หมู่ที่" required={true}>
                  <InputText
                    placeholder="หมู่ที่"
                    value={
                      selectedMachine?.address?.moo ?? undefined
                    }
                    maxLength={3}
                    onChange={(val) =>
                      handleChange(["address", "moo"], val)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="อาคาร">
                  <InputText
                    placeholder="อาคาร"
                    value={
                      selectedMachine?.address?.building ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(["address", "building"], val)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="เลขที่ห้อง">
                  <InputText
                    placeholder="เลขที่ห้อง"
                    value={
                      selectedMachine?.address?.roomNumber ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(
                        ["address", "roomNumber"],
                        val
                      )
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="ชั้นที่">
                  <InputText
                    placeholder="ชั้นที่"
                    value={
                      selectedMachine?.address?.floor ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(["address", "floor"], val)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>


                <BaseForm label="หมู่บ้าน">
                  <InputText
                    placeholder="หมู่บ้าน"
                    value={
                      selectedMachine?.address?.village ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(e) =>
                      handleChange(["address", "village"], e)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>


                <BaseForm label="ตรอก/ซอย">
                  <InputText
                    placeholder="ตรอก/ซอย"
                    value={
                      selectedMachine?.address?.alley ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(e) =>
                      handleChange(["address", "alley"], e)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>


                <BaseForm label="ถนน">
                  <InputText
                    placeholder="ถนน"
                    value={
                      selectedMachine?.address?.road ?? undefined
                    }
                    maxLength={51}
                    onChange={(e) =>
                      handleChange(["address", "road"], e)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm required={true} label="จังหวัด">
                  <Dropdown
                    data={provinceDropDown}
                    value={
                      selectedMachine?.address?.provinceId ??
                      undefined
                    }
                    onChange={(val, data) => {
                      const prevProvinceId = selectedMachine?.address?.provinceId;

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
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>


                <BaseForm required={true} label="อำเภอ/เขต">
                  <Dropdown
                    data={districtDropDown}
                    value={
                      selectedMachine?.address?.districtId ??
                      undefined
                    }
                    onChange={(val) => {
                      const prevDistrictId = selectedMachine?.address?.districtId;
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
                        !selectedMachine?.address?.provinceId
                      ) {
                        setDistrictTypeDropDown([]);
                        setSubDistrictDropDown([]);
                      } else {
                        RequestFormService.getRegistrationCreate(undefined,
                          selectedMachine?.address?.provinceId, undefined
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
                      selectedMachine?.address?.subDistrictId ??
                      undefined
                    }
                    onChange={(val, data) => {
                      handleChange(
                        ["address", "subDistrictId"],
                        val
                      )

                      handleChange(
                        ["address", "postalCode"],
                        data?.postalCode
                      )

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
                        !selectedMachine?.address?.districtId
                      ) {
                        setSubDistrictDropDown([]);
                      } else {
                        RequestFormService.getRegistrationCreate(undefined, undefined,
                          selectedMachine?.address?.districtId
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

                <BaseForm required={true} label="รหัสไปรษณีย์">
                  <InputText
                    placeholder="รหัสไปรษณีย์"
                    value={
                      selectedMachine?.address?.postalCode ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange(["address", "postalCode"], e)
                    }
                    maxLength={5}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                {/* ================= ข้อมูลการจดทะเบียน ================= */}






                <BaseForm label="ประเทศที่ผลิต" required={true}>
                  <InputText
                    placeholder="ประเทศที่ผลิต"
                    value={
                      selectedMachine?.countryOfManufacture ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange("countryOfManufacture", e)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ปีที่ซื้อ (พ.ศ)" required={true}>
                  <DatePickerComponent
                    pickerType="date"
                    value={selectedMachine?.machinePurchaseYear}
                    onChange={(val: Dayjs | null) =>
                      handleChange("machinePurchaseYear", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                    }
                    placeholder="ปีที่ซื้อ (พ.ศ)"
                    onClear={() => {
                      handleChange("machinePurchaseYear", undefined);
                    }}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="หมวดหมู่ทรัพย์" required={true}>
                  <InputText
                    placeholder="หมวดหมู่ทรัพย์"
                    value={
                      selectedMachine?.assetCategory ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange("assetCategory", e)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="วันที่เริ่มใช้งาน" required={true}>
                  <DatePickerComponent
                    pickerType="date"
                    value={selectedMachine?.machineStartDate}
                    onChange={(val: Dayjs | null) =>
                      handleChange("machineStartDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                    }

                    placeholder="วันที่เริ่มใช้งาน"
                    onClear={() => {
                      handleChange("machineStartDate", undefined);
                    }}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ราคาซื้อ (บาท)" required={true}>
                  <InputNumberFormat
                    placeholder="ราคาซื้อ (บาท)"
                    value={
                      selectedMachine?.machinePurchaseAmount ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange("machinePurchaseAmount", e)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <div></div>

                <BaseForm label="สถานะการใช้งาน" required={true}>
                  <InputText
                    placeholder="สถานะการใช้งาน"
                    value={
                      selectedMachine?.machineStatus ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange("machineStatus", e)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="หมายเหตุ" >
                  <InputText
                    placeholder="หมายเหตุ"
                    value={
                      selectedMachine?.remark ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange("remark", e)
                    }
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="มูลค่าหลักประกัน (บาท)" required={true}>
                  <InputNumberFormat
                    placeholder="จำนวนเครื่อง"
                    value={selectedMachine?.assetBahtAmount ?? undefined}
                    onChange={(val) =>
                      handleChange("assetBahtAmount", val)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>





                <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)" required>
                  <InputText placeholder="มูลค่าหลักประกัน (ตัวอักษร)"
                    value={CurrencyTextService.numberToThaiText(selectedMachine?.assetBahtAmount ?? 0)} disabled />
                </BaseForm>


                <BaseForm
                  label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                  required={true}
                >
                  <InputNumberFormat
                    placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                    value={
                      selectedMachine?.guaranteeBahtAmount ?? undefined
                    }
                    onChange={(val) =>
                      handleChange("guaranteeBahtAmount", val)
                    }
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>



                <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
                  <InputText placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                    value={CurrencyTextService.numberToThaiText(selectedMachine?.guaranteeBahtAmount ?? 0)} disabled />
                </BaseForm>




                <div className="col-span-2">
                  <DataTable
                    header="ข้อมูลผู้ให้หลักประกัน"
                    data={selectedMachine?.collacteralOwnerInfos ?? []}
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
              </>
            )}

          </div>
          {modeChange && (
            <div className="grid gap-4 px-6 mt-4">
              <div className="w-[calc(100%-8px)] ">
                <BaseForm label="รายละเอียดรายการแก้ไขสัญญาหลักประกันทางธุรกิจ" required={true}>
                  <InputTextArea
                    value={selectedMachine?.changeDetail}
                    onChange={(e) => handleChange("changeDetail", e)}
                    placeholder="รายละเอียดรายการแก้ไขรายละเอียดหลักประกัน"
                    required
                    submited={submited}
                  />
                </BaseForm>
              </div>
            </div>
          )}
        </div>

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
