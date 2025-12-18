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
  IProvinceMaster,
  ISubDistrictMaster,
} from "../../../../model/master/masterdata.model";
import { useToast } from "../../../../component/ui/toastnotify.component";
import { useLoading } from "../../../../component/ui/loading.component";
import RequestFormService from "../../../../service/requestform.service";
import DatePickerComponent from "../../../../component/ui/datepicker.component";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";

interface IMachineProps {
  value?: IAssetItemMachine[];
  onChange?: (data: IAssetItemMachine[]) => void;
}

export const Machine: React.FC<IMachineProps> = ({ value, onChange }) => {
  const popupRef = useRef<IPopupRef>(null);

  const [submited, setSubmited] = useState<boolean>(false);
  const [selectedMachine, setSelectedMachine] =
    useState<IAssetItemMachine | null>(null);

  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleEdit = (row: any, index: number) => {
    setSelectedMachine(
      row
        ? {
          ...row,
          otherCreditorAddress: {
            ...row.otherCreditorAddress,
            otherCreditorAddressId: row.otherCreditorAddressId,
          },
        }
        : null
    );

    setEditIndex(index);
    popupRef.current?.openPopup();
  };

  console.log("Machine: ", value);

  const [registerType, setRegisterType] = React.useState<"YES" | "NO">("YES");
  useEffect(() => {
    handleGetData();
    if (selectedMachine?.isRegisteredNumber === true) {
      setRegisterType("YES");
    } else if (selectedMachine?.isRegisteredNumber === false) {
      setRegisterType("NO");
    }
  }, [selectedMachine?.isRegisteredNumber]);

  console.log(registerType);

  const [provinceDropDown, setProvinceDropDown] = useState<IProvinceMaster[]>(
    []
  );

  const [districtDropDown, setDistrictTypeDropDown] = useState<
    IDistrictMaster[]
  >([]);

  const [subDistrictDropDown, setSubDistrictDropDown] = useState<
    ISubDistrictMaster[]
  >([]);

  const { success, error } = useToast();
  const { showLoading, hideLoading } = useLoading();

  const handleGetData = () => {
    showLoading();
    RequestFormService.getRegistrationCreate()
      .then((res) => {
        setProvinceDropDown(res.provinces);
        setDistrictTypeDropDown(res.districts);
        setSubDistrictDropDown(res.subDistricts);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error });
        hideLoading();
      });
  };

  const [showForm, setShowForm] = useState(false);

  const thNum = ["ศูนย์", "หนึ่ง", "สอง", "สาม", "สี่", "ห้า", "หก", "เจ็ด", "แปด", "เก้า"];
  const thUnit = ["", "สิบ", "ร้อย", "พัน", "หมื่น", "แสน"];

  function convertUnderMillion(num: number): string {
    let str = "";
    const digits = num.toString().split("").reverse();

    for (let i = 0; i < digits.length; i++) {
      const n = Number(digits[i]);
      if (n === 0) continue;

      if (i === 1 && n === 1) str = "สิบ" + str;
      else if (i === 1 && n === 2) str = "ยี่สิบ" + str;
      else if (i === 0 && n === 1 && digits.length > 1) str = "เอ็ด" + str;
      else str = thNum[n] + thUnit[i] + str;
    }
    return str;
  }

  function numberToThaiText(num: number): string {
    if (!num) return "ศูนย์บาทถ้วน";

    let n = Math.floor(Math.abs(num));
    let result = "";
    let unitCount = 0;

    while (n > 0) {
      const block = n % 1_000_000;
      if (block > 0) {
        const text = convertUnderMillion(block);
        if (unitCount === 0) result = text + result;
        else result = text + "ล้าน".repeat(unitCount) + result;
      }
      n = Math.floor(n / 1_000_000);
      unitCount++;
    }

    // ✅ เงื่อนไขที่คุณต้องการ: ถ้าลงท้ายด้วย 1 ให้เป็น "เอ็ด" ตลอด
    if (Math.floor(Math.abs(num)) % 10 === 1 && result.endsWith("หนึ่ง")) {
      result = result.slice(0, -"หนึ่ง".length) + "เอ็ด";
    }

    return result + "บาทถ้วน";
  }

  const handleChange = (path: string | string[], value: any) => {
    setSelectedMachine((prev) => {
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
  const formatThaiDate = (date?: string) => {
    if (!date) return "";

    const d = new Date(date);

    const day = d.getDate().toString().padStart(2, "0");
    const month = (d.getMonth() + 1).toString().padStart(2, "0");
    const year = d.getFullYear() + 543;

    return `${day}/${month}/${year}`;
  };

  const [creditorType, setCreditorType] = React.useState<"PERSON" | "JURISTIC">(
    "PERSON"
  );

  const handleSave = () => {

    setSubmited(true)

    if (!selectedMachine?.machineName || !selectedMachine?.machineRegisteredNumber
      || !selectedMachine?.machineRegisteredNumber || !selectedMachine?.machineBrand
      || !selectedMachine?.machineModel || !selectedMachine?.yearOfManufacture
      || !selectedMachine?.machineSerialNumber || !selectedMachine?.machineQuantity
      || !selectedMachine?.assetBahtAmount || selectedMachine?.guaranteeBahtAmount
      || !selectedMachine?.registraName || !selectedMachine?.otherCreditorAddress?.addressNumber
      || !selectedMachine?.otherCreditorAddress?.moo || !selectedMachine?.otherCreditorAddress?.building
      || !selectedMachine?.otherCreditorAddress?.roomNumber || !selectedMachine?.otherCreditorAddress?.floor
      || !selectedMachine?.otherCreditorAddress?.village || !selectedMachine?.otherCreditorAddress?.alley
      || !selectedMachine?.otherCreditorAddress?.road || !selectedMachine?.otherCreditorAddress?.provinceId
      || !selectedMachine?.otherCreditorAddress?.districtId || !selectedMachine?.otherCreditorAddress?.subDistrictId
      || !selectedMachine?.otherCreditorAddress?.postalCode || !selectedMachine?.referenceMachineDocumentNumber) {
      return
    }
    if (!selectedMachine || editIndex === null || !value) return;

    const newMachines = [...value];
    newMachines[editIndex] = selectedMachine;

    onChange?.(newMachines);

    console.log("test: ", newMachines);
    popupRef.current?.closePopup();
  };

  return (
    <>
      <div className="w-full mt-4">
        <DataTable
          header="หลักทรัพย์ประเภทเครื่องจักร"
          data={value ?? []}
          columns={[
            { header: "ชื่อเครื่องจักร", key: "machineName" },
            { header: "เลขทะเบียนเครื่องจักร", key: "machineRegisteredNumber" },
            { header: "ชื่อยี่ห้อ", key: "machineBrand" },
            { header: "รุ่น", key: "machineModel" },
            { header: "มูลค่าหลักประกัน", key: "assetBahtAmount" },
            {
              header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)",
              key: "guaranteeBahtAmount",
            },
            {
              header: "สถานะการกรอกข้อมูล",
              key: "status",
              render: () => (
                <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>
              ),
            },
          ]}
          showNo
          showAction
          showEdit
          editFunction={handleEdit}
          showPagging={false}
        />
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3">
      <BaseForm required label="มูลค่าหลักประกันรวม (บาท)">
          <div className="w-full">
            <InputNumberFormat
             value={(value?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)}
              disabled
            />
          </div>
        </BaseForm>
        <BaseForm required label="มูลค่าหลักประกันรวม (ตัวอักษร)">
          <div className="w-full">
            <InputText
                value={CurrencyTextService.numberToThaiText((value?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0))}
              disabled
            />
          </div>
        </BaseForm>
        </div>
      <PopupDialog ref={popupRef} header="เครื่องจักร">
        <div className="w-full">
          <div className="grid grid-cols-2 gap-4 px-6">
            <BaseForm label="ประเภทการมีทะเบียน" >
              <div className="flex gap-12">
                <SingleRadio
                  id="hasRegister"
                  value="YES"
                  label="มีทะเบียน"
                  selectedValue={registerType}
                  onChange={() => {
                    setRegisterType("YES");
                    setSelectedMachine((prev) =>
                      prev ? { ...prev, isRegisteredNumber: true } : prev
                    );
                  }}
                />

                <SingleRadio
                  id="noRegister"
                  value="NO"
                  label="ไม่มีทะเบียน"
                  selectedValue={registerType}
                  onChange={() => {
                    setRegisterType("NO");
                    setSelectedMachine((prev) =>
                      prev ? { ...prev, isRegisteredNumber: false } : prev
                    );
                  }}
                />
              </div>
            </BaseForm>
            <div></div>

            {registerType === "YES" && (
              <>
                {/* ================= ข้อมูลเครื่องจักร ================= */}

                <BaseForm label="ชื่อเครื่องจักร" required={true}>
                  <InputText
                    placeholder="ชื่อเครื่องจักร"
                    value={selectedMachine?.machineName ?? undefined}
                    maxLength={51}
                    onChange={(val) => handleChange("machineName", val)}
                    required
                    submited={submited}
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
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="รุ่น" required={true}>
                  <InputText
                    placeholder="รุ่น"
                    value={selectedMachine?.machineModel ?? undefined}
                    maxLength={51}
                    onChange={(val) => handleChange("machineModel", val)}
                    required
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="ปีผลิต" required={true}>
                  <InputText
                    placeholder="ปีผลิต"
                    value={
                      selectedMachine?.yearOfManufacture?.toString() ?? ""
                    }
                    onChange={(val) =>
                      handleChange("yearOfManufacture", Number(val) || 0)
                    }
                    required
                    submited={submited}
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
                    submited={submited}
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
                    submited={submited}
                  />
                </BaseForm>

                <div></div>


                {/* ================= มูลค่าหลักประกัน ================= */}


                <BaseForm label="มูลค่าหลักประกัน (บาท)" required={true}>
                  <InputText
                    placeholder="มูลค่าหลักประกัน (บาท)"
                    value={selectedMachine?.assetBahtAmount?.toString() ?? ""}
                    onChange={(val) =>
                      handleChange("assetBahtAmount", Number(val) || 0)
                    }
                    required
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)" required>
                  <InputText placeholder="มูลค่าหลักประกัน (ตัวอักษร)"
                    value={numberToThaiText(selectedMachine?.assetBahtAmount ?? 0)}
                    disabled />
                </BaseForm>



                <BaseForm
                  label="จำนวนเงินได้รับเป็นหลักประกัน (บาท)"
                  required={true}
                >
                  <InputText
                    placeholder="จำนวนเงินได้รับเป็นหลักประกัน (บาท)"
                    value={
                      selectedMachine?.guaranteeBahtAmount?.toString() ?? ""
                    }
                    onChange={(val) =>
                      handleChange("guaranteeBahtAmount", Number(val) || 0)
                    }
                    required
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="จำนวนเงินได้รับเป็นหลักประกัน (ตัวอักษร)" required>
                  <InputText placeholder="จำนวนเงินได้รับเป็นหลักประกัน (ตัวอักษร)"
                    value={numberToThaiText(selectedMachine?.guaranteeBahtAmount ?? 0)} disabled />
                </BaseForm>



                <BaseForm label="หน่วยงานที่ออกเลขทะเบียน" required={true}>
                  <InputText
                    placeholder="หน่วยงานที่ออกเลขทะเบียน"
                    value={selectedMachine?.registraName ?? undefined}
                    maxLength={51}
                    onChange={(val) => handleChange("registraName", val)}
                    required
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="ประเภทจดทะเบียน">
                  <InputText
                    placeholder="ประเภทจดทะเบียน"
                    value={
                      selectedMachine?.snapDbdMachineDocumentTypeName ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange("snapDbdMachineDocumentTypeName", val)
                    }
                  />
                </BaseForm>


                {/* ================= ที่ตั้งเครื่องจักร ================= */}

                <BaseForm label="เลขที่ตั้งเครื่องจักร" required={true}>
                  <InputText
                    placeholder="เลขที่ตั้งเครื่องจักร"
                    value={
                      selectedMachine?.otherCreditorAddress?.addressNumber ??
                      ""
                    }
                    onChange={(val) =>
                      handleChange(
                        ["otherCreditorAddress", "addressNumber"],
                        val
                      )
                    }
                    required
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="หมู่ที่" required={true}>
                  <InputText
                    placeholder="หมู่ที่"
                    value={
                      selectedMachine?.otherCreditorAddress?.moo ?? undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(["otherCreditorAddress", "moo"], val)
                    }
                    required
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="อาคาร">
                  <InputText
                    placeholder="อาคาร"
                    value={
                      selectedMachine?.otherCreditorAddress?.building ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(["otherCreditorAddress", "building"], val)
                    }
                  />
                </BaseForm>



                <BaseForm label="เลขที่ห้อง">
                  <InputText
                    placeholder="เลขที่ห้อง"
                    value={
                      selectedMachine?.otherCreditorAddress?.roomNumber ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(
                        ["otherCreditorAddress", "roomNumber"],
                        val
                      )
                    }
                  />
                </BaseForm>



                <BaseForm label="ชั้นที่">
                  <InputText
                    placeholder="ชั้นที่"
                    value={
                      selectedMachine?.otherCreditorAddress?.floor ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(["otherCreditorAddress", "floor"], val)
                    }
                  />
                </BaseForm>


                <BaseForm label="หมู่บ้าน">
                  <InputText
                    placeholder="หมู่บ้าน"
                    value={
                      selectedMachine?.otherCreditorAddress?.village ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(e) =>
                      handleChange(["otherCreditorAddress", "village"], e)
                    }
                  />
                </BaseForm>


                <BaseForm label="ตรอก/ซอย">
                  <InputText
                    placeholder="ตรอก/ซอย"
                    value={
                      selectedMachine?.otherCreditorAddress?.alley ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(e) =>
                      handleChange(["otherCreditorAddress", "alley"], e)
                    }
                  />
                </BaseForm>


                <BaseForm label="ถนน">
                  <InputText
                    placeholder="ถนน"
                    value={
                      selectedMachine?.otherCreditorAddress?.road ?? undefined
                    }
                    maxLength={51}
                    onChange={(e) =>
                      handleChange(["otherCreditorAddress", "road"], e)
                    }
                  />
                </BaseForm>


                <BaseForm required={true} label="จังหวัด">
                  <Dropdown
                    data={provinceDropDown}
                    value={
                      selectedMachine?.otherCreditorAddress?.provinceId ??
                      undefined
                    }
                    onChange={(val, data) => {
                      if (data) {
                        handleChange(
                          ["otherCreditorAddress", "provinceId"],
                          data.provinceId
                        );
                        if (
                          data.provinceId !==
                          selectedMachine?.otherCreditorAddress?.provinceId
                        ) {
                          handleChange(
                            ["otherCreditorAddress", "districtId"],
                            undefined
                          );
                          setDistrictTypeDropDown([]);
                        }
                      } else {
                        handleChange(
                          ["otherCreditorAddress", "provinceId"],
                          undefined
                        );
                        handleChange(
                          ["otherCreditorAddress", "districtId"],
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
                    }}
                    required
                    submited={submited}
                  />
                </BaseForm>


                <BaseForm required={true} label="อำเภอ/เขต">
                  <Dropdown
                    data={districtDropDown}
                    value={
                      selectedMachine?.otherCreditorAddress?.districtId ??
                      undefined
                    }
                    onChange={(val) =>
                      handleChange(
                        ["otherCreditorAddress", "districtId"],
                        val
                      )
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
                    }}
                    onOpen={() => {
                      if (
                        !selectedMachine?.otherCreditorAddress?.provinceId
                      ) {
                        setDistrictTypeDropDown([]);
                        setSubDistrictDropDown([]);
                      } else {
                        AddressService.getDistrictMasterByProvinceId(
                          selectedMachine?.otherCreditorAddress?.provinceId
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
                      selectedMachine?.otherCreditorAddress?.subDistrictId ??
                      undefined
                    }
                    onChange={(val) =>
                      handleChange(
                        ["otherCreditorAddress", "subDistrictId"],
                        val
                      )
                    }
                    labelKey="dbdSubDistrictName"
                    valueKey="subDistrictId"
                    placeholder="เลือกตำบล/แขวง"
                    onClear={() =>
                      handleChange(
                        ["otherCreditorAddress", "subDistrictId"],
                        undefined
                      )
                    }
                    onOpen={() => {
                      if (
                        !selectedMachine?.otherCreditorAddress?.districtId
                      ) {
                        setSubDistrictDropDown([]);
                      } else {
                        AddressService.getSubDistrictByDistrictId(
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
                    required
                    submited={submited}
                  />
                </BaseForm>


                <BaseForm required={true} label="รหัสไปรษณีย์">
                  <InputText
                    placeholder="รหัสไปรษณีย์"
                    value={
                      selectedMachine?.otherCreditorAddress?.postalCode ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange(["otherCreditorAddress", "postalCode"], e)
                    }
                    maxLength={5}
                    required
                    submited={submited}
                  />
                </BaseForm>

                {/* ================= ข้อมูลการจดทะเบียน ================= */}

                <BaseForm
                  label="เลขที่หนังสือสำคัญแสดงการจดทะเบียนเครื่องจักร (ร.2/1)"
                  required={true}
                >
                  <InputText
                    placeholder="เลขที่หนังสือสำคัญแสดงการจดทะเบียนเครื่องจักร (ร.2/1)"
                    value={
                      selectedMachine?.referenceMachineDocumentNumber ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange("referenceMachineDocumentNumber", e)
                    }
                    required
                    submited={submited}
                  />
                </BaseForm>


                <BaseForm label="วันที่จดทะเบียนเครื่องจักรกับสจก. " required>
                  <InputText
                    placeholder="วันที่จดทะเบียนเครื่องจักรกับสจก."
                    value={formatThaiDate(
                      selectedMachine?.referenceMachineDocumentDate
                    )}
                    disabled
                  />
                </BaseForm>


                <div className="col-span-2">
                  <DataTable
                    header="ข้อมูลผู้ให้หลักประกัน"
                    data={selectedMachine?.collacteralOwnerInfos ?? []}
         columns={[
                { header: "ประเภทผู้ให้หลักประกัน", key: "", render: (data) => {
                return data.personType?.personTypeTh
              },},
                { header: "ชื่อผู้ให้หลักประกัน", key: "", render: (data) => {
                return data.individualInfo?.firstNameTh + ' ' +data.individualInfo?.lastNameTh
              }, },
                { header: "หมายเลขบัตรประจำตัวประชาชน/เลขขทะเบียนนิติบุคคล", key: "" , render: (data) => {
                return data.individualInfo?.identificationDocumentValue
              },},
                { header: "CIF", key: "" , render: (data) => {
                return data.cifNumber
              },},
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
                      {!showForm && (
                        <div className="w-[120px] h-[40px]">
                          <Button
                            text="เพิ่มเจ้าหนี้"
                            outline
                            onClick={() => setShowForm(true)}
                          />
                        </div>
                      )}
                      {showForm && (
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
                          onChange={(e) =>
                            setCreditorType(e.target.value as "PERSON" | "JURISTIC")
                          }
                        />
                        <SingleRadio
                          id="juristic"
                          value="JURISTIC"
                          label="นิติบุคคล"
                          selectedValue={creditorType}
                          onChange={(e) =>
                            setCreditorType(e.target.value as "PERSON" | "JURISTIC")
                          }
                        />
                      </div>
                    </BaseForm>
                  </div>
                  {creditorType === "PERSON" && (<>
                    <div></div>
                    <BaseForm className="col-span-2" label="สัญชาติ">
                      <Dropdown
                        data={[]}
                        labelKey="label"
                        valueKey="value"
                        onChange={() => { }}
                      />
                    </BaseForm>
                    <div></div>
                    <BaseForm label="หลักฐานแสดงตัวตน">
                      <Dropdown
                        data={[]}
                        labelKey="label"
                        valueKey="value"
                        onChange={() => { }}
                      />
                    </BaseForm>


                    <BaseForm label="ระบุหลักฐานแสดงตัวตนอื่นๆ">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="เลขหลักฐานแสดงตัวตน">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="วันหมดอายุหลักฐานแสดงตัวตน">
                      <DatePickerComponent
                        pickerType="date"
                        placeholder="วันหมดอายุหลักฐานแสดงตัวตน"
                        onChange={() => { }}
                      />
                    </BaseForm>



                    <BaseForm label="คำนำหน้า">
                      <Dropdown
                        data={[]}
                        labelKey="label"
                        valueKey="value"
                        onChange={() => { }}
                      />
                    </BaseForm>
                    <div></div>

                    <BaseForm label="ชื่อ">
                      <InputText />
                    </BaseForm>

                    <BaseForm label="นามสกุล">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="เลขที่">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="หมู่">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="อาคาร">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="เลขที่ห้อง">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="ชั้น">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="หมู่บ้าน">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="ตรอก/ซอย">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="ถนน">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="จังหวัด">
                      <Dropdown
                        data={[]}
                        labelKey="label"
                        valueKey="value"
                        onChange={() => { }}
                      />
                    </BaseForm>



                    <BaseForm label="อำเภอ/เขต">
                      <Dropdown
                        data={[]}
                        labelKey="label"
                        valueKey="value"
                        onChange={() => { }}
                      />
                    </BaseForm>



                    <BaseForm label="ตำบล/แขวง">
                      <Dropdown
                        data={[]}
                        labelKey="label"
                        valueKey="value"
                        onChange={() => { }}
                      />
                    </BaseForm>


                    <BaseForm label="รหัสไปรษณีย์">
                      <InputText />
                    </BaseForm>


                    <BaseForm label="โทรศัพท์">
                      <InputText />
                    </BaseForm>

                  </>)}
                  {creditorType === "JURISTIC" && (<>
                    {/* ================= ข้อมูลนิติบุคคล ================= */}
                    <div></div>

                    <BaseForm label="ประเภทนิติบุคคล" >
                      <Dropdown
                        data={[]}
                        labelKey="label"
                        valueKey="value"
                        onChange={() => { }}
                      />
                    </BaseForm>



                    <BaseForm label="ระบุประเภทนิติบุคคลอื่นๆ">
                      <InputText disabled />
                    </BaseForm>


                    <BaseForm label="ประเทศที่จดทะเบียนนิติบุลคล" >
                      <InputText />
                    </BaseForm>



                    <BaseForm label="เลขทะเบียนนิติบุคคล" >
                      <InputText />
                    </BaseForm>



                    <BaseForm label="ชื่อนิติบุคคล" >
                      <InputText />
                    </BaseForm>



                    <BaseForm label="เลขที่" >
                      <InputText />
                    </BaseForm>



                    <BaseForm label="หมู่ที่">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="อาคาร">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="เลขที่ห้อง">
                      <InputText />
                    </BaseForm>



                    <BaseForm label="ชั้นที่">
                      <InputText />
                    </BaseForm>


                    <BaseForm label="หมู่บ้าน">
                      <InputText />
                    </BaseForm>


                    <BaseForm label="ตรอก/ซอย">
                      <InputText />
                    </BaseForm>


                    <BaseForm label="ถนน">
                      <InputText />
                    </BaseForm>

                    <BaseForm label="จังหวัด" >
                      <Dropdown
                        data={[]}
                        labelKey="label"
                        valueKey="value"
                        onChange={() => { }}
                      />
                    </BaseForm>

                    <BaseForm label="อำเภอ/เขต" >
                      <Dropdown
                        data={[]}
                        labelKey="label"
                        valueKey="value"
                        onChange={() => { }}
                      />
                    </BaseForm>

                    <BaseForm label="ตำบล/แขวง" >
                      <Dropdown
                        data={[]}
                        labelKey="label"
                        valueKey="value"
                        onChange={() => { }}
                      />
                    </BaseForm>

                    <BaseForm label="รหัสไปรษณีย์" >
                      <InputText />
                    </BaseForm>

                    <BaseForm label="โทรศัพท์">
                      <InputText />
                    </BaseForm>
                  </>)}
                </>)}
              </>
            )}

            {registerType === "NO" && (
              <>
                {/* ================= ข้อมูลเครื่องจักร ================= */}

                <BaseForm label="ชื่อเครื่องจักร" required={true}>
                  <InputText
                    placeholder="ชื่อเครื่องจักร"
                    value={selectedMachine?.machineName ?? undefined}
                    maxLength={51}
                    onChange={(val) => handleChange("machineName", val)}
                    required
                    submited={submited}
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
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="รุ่น" required={true}>
                  <InputText
                    placeholder="รุ่น"
                    value={selectedMachine?.machineModel ?? undefined}
                    maxLength={51}
                    onChange={(val) => handleChange("machineModel", val)}
                    required
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="ปีผลิต" required={true}>
                  <InputText
                    placeholder="ปีผลิต"
                    value={
                      selectedMachine?.yearOfManufacture?.toString() ?? ""
                    }
                    onChange={(val) =>
                      handleChange("yearOfManufacture", Number(val) || 0)
                    }
                    required
                    submited={submited}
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
                    submited={submited}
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
                    submited={submited}
                  />
                </BaseForm>

                <div></div>
                {/* ================= มูลค่าหลักประกัน ================= */}


                <BaseForm label="มูลค่าหลักประกัน (บาท)" required={true}>
                  <InputText
                    placeholder="จำนวนเครื่อง"
                    value={selectedMachine?.assetBahtAmount?.toString() ?? ""}
                    onChange={(val) =>
                      handleChange("assetBahtAmount", Number(val) || 0)
                    }
                    required
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)" required>
                  <InputText placeholder="มูลค่าหลักประกัน (ตัวอักษร)"
                    value={numberToThaiText(selectedMachine?.assetBahtAmount ?? 0)} disabled />
                </BaseForm>


                <BaseForm
                  label="จำนวนเงินได้รับเป็นหลักประกัน (บาท)"
                  required={true}
                >
                  <InputText
                    placeholder="จำนวนเงินได้รับเป็นหลักประกัน (บาท)"
                    value={
                      selectedMachine?.guaranteeBahtAmount?.toString() ?? ""
                    }
                    onChange={(val) =>
                      handleChange("guaranteeBahtAmount", Number(val) || 0)
                    }
                    required
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="จำนวนเงินได้รับเป็นหลักประกัน (ตัวอักษร)" required>
                  <InputText placeholder="จำนวนเงินได้รับเป็นหลักประกัน (ตัวอักษร)"
                    value={numberToThaiText(selectedMachine?.guaranteeBahtAmount ?? 0)} disabled />
                </BaseForm>


                {/* ================= ที่ตั้งเครื่องจักร ================= */}

                <BaseForm label="เลขที่ตั้งเครื่องจักร" required={true}>
                  <InputText
                    placeholder="เลขที่ตั้งเครื่องจักร"
                    value={
                      selectedMachine?.otherCreditorAddress?.addressNumber ??
                      ""
                    }
                    onChange={(val) =>
                      handleChange(
                        ["otherCreditorAddress", "addressNumber"],
                        val
                      )
                    }
                    required
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="หมู่ที่" required={true}>
                  <InputText
                    placeholder="หมู่ที่"
                    value={
                      selectedMachine?.otherCreditorAddress?.moo ?? undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(["otherCreditorAddress", "moo"], val)
                    }
                    required
                    submited={submited}
                  />
                </BaseForm>



                <BaseForm label="อาคาร">
                  <InputText
                    placeholder="อาคาร"
                    value={
                      selectedMachine?.otherCreditorAddress?.building ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(["otherCreditorAddress", "building"], val)
                    }
                  />
                </BaseForm>



                <BaseForm label="เลขที่ห้อง">
                  <InputText
                    placeholder="เลขที่ห้อง"
                    value={
                      selectedMachine?.otherCreditorAddress?.roomNumber ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(
                        ["otherCreditorAddress", "roomNumber"],
                        val
                      )
                    }
                  />
                </BaseForm>



                <BaseForm label="ชั้นที่">
                  <InputText
                    placeholder="ชั้นที่"
                    value={
                      selectedMachine?.otherCreditorAddress?.floor ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(val) =>
                      handleChange(["otherCreditorAddress", "floor"], val)
                    }
                  />
                </BaseForm>


                <BaseForm label="หมู่บ้าน">
                  <InputText
                    placeholder="หมู่บ้าน"
                    value={
                      selectedMachine?.otherCreditorAddress?.village ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(e) =>
                      handleChange(["otherCreditorAddress", "village"], e)
                    }
                  />
                </BaseForm>


                <BaseForm label="ตรอก/ซอย">
                  <InputText
                    placeholder="ตรอก/ซอย"
                    value={
                      selectedMachine?.otherCreditorAddress?.alley ??
                      undefined
                    }
                    maxLength={51}
                    onChange={(e) =>
                      handleChange(["otherCreditorAddress", "alley"], e)
                    }
                  />
                </BaseForm>


                <BaseForm label="ถนน">
                  <InputText
                    placeholder="ถนน"
                    value={
                      selectedMachine?.otherCreditorAddress?.road ?? undefined
                    }
                    maxLength={51}
                    onChange={(e) =>
                      handleChange(["otherCreditorAddress", "road"], e)
                    }
                  />
                </BaseForm>

                <BaseForm required={true} label="จังหวัด">
                  <Dropdown
                    data={provinceDropDown}
                    value={
                      selectedMachine?.otherCreditorAddress?.provinceId ??
                      undefined
                    }
                    onChange={(val, data) => {
                      if (data) {
                        handleChange(
                          ["otherCreditorAddress", "provinceId"],
                          data.provinceId
                        );
                        if (
                          data.provinceId !==
                          selectedMachine?.otherCreditorAddress?.provinceId
                        ) {
                          handleChange(
                            ["otherCreditorAddress", "districtId"],
                            undefined
                          );
                          setDistrictTypeDropDown([]);
                        }
                      } else {
                        handleChange(
                          ["otherCreditorAddress", "provinceId"],
                          undefined
                        );
                        handleChange(
                          ["otherCreditorAddress", "districtId"],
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
                    }}
                    required
                    submited={submited}
                  />
                </BaseForm>


                <BaseForm required={true} label="อำเภอ/เขต">
                  <Dropdown
                    data={districtDropDown}
                    value={
                      selectedMachine?.otherCreditorAddress?.districtId ??
                      undefined
                    }
                    onChange={(val) =>
                      handleChange(
                        ["otherCreditorAddress", "districtId"],
                        val
                      )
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
                    }}
                    onOpen={() => {
                      if (
                        !selectedMachine?.otherCreditorAddress?.provinceId
                      ) {
                        setDistrictTypeDropDown([]);
                        setSubDistrictDropDown([]);
                      } else {
                        AddressService.getDistrictMasterByProvinceId(
                          selectedMachine?.otherCreditorAddress?.provinceId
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
                      selectedMachine?.otherCreditorAddress?.subDistrictId ??
                      undefined
                    }
                    onChange={(val) =>
                      handleChange(
                        ["otherCreditorAddress", "subDistrictId"],
                        val
                      )
                    }
                    labelKey="dbdSubDistrictName"
                    valueKey="subDistrictId"
                    placeholder="เลือกตำบล/แขวง"
                    onClear={() =>
                      handleChange(
                        ["otherCreditorAddress", "subDistrictId"],
                        undefined
                      )
                    }
                    onOpen={() => {
                      if (
                        !selectedMachine?.otherCreditorAddress?.districtId
                      ) {
                        setSubDistrictDropDown([]);
                      } else {
                        AddressService.getSubDistrictByDistrictId(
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
                    required
                    submited={submited}
                  />
                </BaseForm>

                <BaseForm required={true} label="รหัสไปรษณีย์">
                  <InputText
                    placeholder="รหัสไปรษณีย์"
                    value={
                      selectedMachine?.otherCreditorAddress?.postalCode ??
                      undefined
                    }
                    onChange={(e) =>
                      handleChange(["otherCreditorAddress", "postalCode"], e)
                    }
                    maxLength={5}
                    required
                    submited={submited}
                  />
                </BaseForm>

                {/* ================= ข้อมูลการจดทะเบียน ================= */}

                <BaseForm label="ประเภทเอกสารสิทธิอ้างอิง" required={true}>
                  <InputText
                    placeholder="ประเภทเอกสารสิทธิอ้างอิง"
                    // value={
                    //   selectedMachine?.referenceMachineDocumentNumber ??
                    //   undefined
                    // }
                    // onChange={(e) =>
                    //   handleChange("referenceMachineDocumentNumber", e)
                    // }
                    required
                    submited={submited}
                  />
                </BaseForm>


                <BaseForm label="ชนิด/ประเภทเครื่องจักร" required={true}>
                  <InputText
                    placeholder="ชนิด/ประเภทเครื่องจักร"
                    // value={
                    //   selectedMachine?.referenceMachineDocumentNumber ??
                    //   undefined
                    // }
                    // onChange={(e) =>
                    //   handleChange("referenceMachineDocumentNumber", e)
                    // }
                    required
                    submited={submited}
                  />
                </BaseForm>

                <div className="col-span-2">
                  <DataTable
                    header="ข้อมูลผู้ให้หลักประกัน"
                    data={selectedMachine?.collacteralOwnerInfos ?? []}
         columns={[
                { header: "ประเภทผู้ให้หลักประกัน", key: "", render: (data) => {
                return data.personType?.personTypeTh
              },},
                { header: "ชื่อผู้ให้หลักประกัน", key: "", render: (data) => {
                return data.individualInfo?.firstNameTh + ' ' +data.individualInfo?.lastNameTh
              }, },
                { header: "หมายเลขบัตรประจำตัวประชาชน/เลขขทะเบียนนิติบุคคล", key: "" , render: (data) => {
                return data.individualInfo?.identificationDocumentValue
              },},
                { header: "CIF", key: "" , render: (data) => {
                return data.cifNumber
              },},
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
        </div>

        {/* ปุ่มด้านล่าง */}
        <div className="flex mt-6 space-x-4 mx-8 mb-4">
          <div className="ml-auto flex space-x-4">
            <Button
              text="ยกเลิก"
              bgColor={`${COLORS.BLACK[500]}`}
              textColor="white"
              className="p-[12px] text-[16px]"
              onClick={() => {
                popupRef.current?.closePopup();
              }}
            />
            <Button
              text="บันทึก"
              className="p-[12px] text-[16px]  min-w-[100px]"
              onClick={handleSave}
            />
          </div>
        </div>
      </PopupDialog>
    </>
  );
};
