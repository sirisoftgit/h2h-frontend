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

interface IMachineProps {
  value?: IAssetItemMachine[];
  onChange?: (data: IAssetItemMachine[]) => void;
}

export const Machine: React.FC<IMachineProps> = ({ value, onChange }) => {
  const popupRef = useRef<IPopupRef>(null);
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

  console.log(registerType)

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
      const n = parseInt(digits[i]);
      if (n !== 0) {
        if (i === 1 && n === 1) str = "สิบ" + str;
        else if (i === 1 && n === 2) str = "ยี่สิบ" + str;
        else if (i === 0 && n === 1 && digits.length > 1) str = "เอ็ด" + str;
        else str = thNum[n] + thUnit[i] + str;
      }
    }
    return str;
  }

  function numberToThaiText(num: number): string {
    if (!num) return "ศูนย์บาท";

    let result = "";
    let unitCount = 0;

    while (num > 0) {
      const block = num % 1000000; // แบ่งเป็น block ละล้าน
      if (block > 0) {
        const text = convertUnderMillion(block);
        if (unitCount === 0) result = text + result;
        else result = text + "ล้าน".repeat(unitCount) + result;
      }
      num = Math.floor(num / 1000000);
      unitCount++;
    }

    return result + "บาท";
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

  const handleSave = () => {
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

      <PopupDialog ref={popupRef} header="เครื่องจักร">
        <div className="w-full">
          <div className="flex gap-4 mx-8 flex-wrap">
            <div className="w-[calc(100%-8px)]">
              <BaseForm label="ประเภทการจดทะเบียน" required>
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
            </div>

            {registerType === "YES" && (
              <>
                {/* ================= ข้อมูลเครื่องจักร ================= */}
                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="ชื่อเครื่องจักร" required>
                    <InputText
                      placeholder="ชื่อเครื่องจักร"
                      value={selectedMachine?.machineName ?? undefined}
                      maxLength={51}
                      onChange={(val) => handleChange("machineName", val)}
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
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
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="ยี่ห้อ" required>
                    <InputText
                      placeholder="ยี่ห้อ"
                      value={selectedMachine?.machineBrand ?? undefined}
                      maxLength={51}
                      onChange={(val) => handleChange("machineBrand", val)}
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="รุ่น" required>
                    <InputText
                      placeholder="รุ่น"
                      value={selectedMachine?.machineModel ?? undefined}
                      maxLength={51}
                      onChange={(val) => handleChange("machineModel", val)}
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="ปีผลิต" required>
                    <InputText
                      placeholder="ปีผลิต"
                      value={
                        selectedMachine?.yearOfManufacture?.toString() ?? ""
                      }
                      onChange={(val) =>
                        handleChange("yearOfManufacture", Number(val) || 0)
                      }
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="หมายเลขเครื่อง (Serial Number)" required>
                    <InputText
                      placeholder="หมายเลขเครื่อง"
                      value={selectedMachine?.machineSerialNumber ?? undefined}
                      maxLength={51}
                      onChange={(val) =>
                        handleChange("machineSerialNumber", val)
                      }
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="จำนวนเครื่อง" required>
                    <InputText
                      placeholder="จำนวนเครื่อง"
                      value={selectedMachine?.machineQuantity?.toString() ?? ""}
                      onChange={(val) =>
                        handleChange("machineQuantity", Number(val) || 0)
                      }
                    />
                  </BaseForm>
                </div>

                {/* ================= มูลค่าหลักประกัน ================= */}

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="มูลค่าหลักประกัน (บาท)" required>
                    <InputText
                      placeholder="มูลค่าหลักประกัน (บาท)"
                      value={selectedMachine?.assetBahtAmount?.toString() ?? ""}
                      onChange={(val) =>
                        handleChange("assetBahtAmount", Number(val) || 0)
                      }
                    />
                  </BaseForm>
                </div>


                <div className="w-[calc(50%-8px)]">
                  <BaseForm
                    label="จำนวนเงินได้รับเป็นหลักประกัน (บาท)"
                    required
                  >
                    <InputText
                      placeholder="จำนวนเงินได้รับเป็นหลักประกัน (บาท)"
                      value={
                        selectedMachine?.guaranteeBahtAmount?.toString() ?? ""
                      }
                      onChange={(val) =>
                        handleChange("guaranteeBahtAmount", Number(val) || 0)
                      }
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="จำนวนเงินได้รับเป็นหลักประกัน (ตัวอักษร)">
                    <InputText
                      placeholder="จำนวนเงินได้รับเป็นหลักประกัน (ตัวอักษร)"
                      value={
                        numberToThaiText(selectedMachine?.guaranteeBahtAmount ?? 0)
                      }
                      disabled />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="หน่วยงานที่ออกเลขทะเบียน" required>
                    <InputText
                      placeholder="หน่วยงานที่ออกเลขทะเบียน"
                      value={selectedMachine?.registraName ?? undefined}
                      maxLength={51}
                      onChange={(val) => handleChange("registraName", val)}
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="ประเภทกรรมสิทธิ์">
                    <InputText
                      placeholder="ประเภทกรรมสิทธิ์"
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
                </div>

                {/* ================= ที่ตั้งเครื่องจักร ================= */}
                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="เลขที่ตั้งเครื่อง" required>
                    <InputText
                      placeholder="เลขที่ตั้งเครื่อง"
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
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="หมู่" required>
                    <InputText
                      placeholder="หมู่"
                      value={
                        selectedMachine?.otherCreditorAddress?.moo ?? undefined
                      }
                      maxLength={51}
                      onChange={(val) =>
                        handleChange(["otherCreditorAddress", "moo"], val)
                      }
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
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
                </div>

                <div className="w-[calc(50%-8px)]">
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
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="ชั้น">
                    <InputText
                      placeholder="ชั้น"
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
                </div>
                <div className="w-[calc(50%-8px)]">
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
                </div>
                <div className="w-[calc(50%-8px)]">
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
                </div>
                <div className="w-[calc(50%-8px)]">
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
                </div>
                <div className="w-[calc(50%-8px)]">
                  <BaseForm required label="จังหวัด">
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
                    />
                  </BaseForm>
                </div>
                <div className="w-[calc(50%-8px)]">
                  <BaseForm required label="อำเภอ/เขต">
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
                    />
                  </BaseForm>
                </div>
                <div className="w-[calc(50%-8px)]">
                  <BaseForm required label="ตำบล/แขวง">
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
                    />
                  </BaseForm>
                </div>
                <div className="w-[calc(50%-8px)]">
                  <BaseForm required label="รหัสไปรษณีย์">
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
                    />
                  </BaseForm>
                </div>
                {/* ================= ข้อมูลการจดทะเบียน ================= */}
                <div className="w-[calc(50%-8px)]">
                  <BaseForm
                    label="เลขที่หนังสือสำคัญแสดงการจดทะเบียนเครื่องจักร (ร.2/1)"
                    required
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
                    />
                  </BaseForm>
                </div>
                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="วันที่จดทะเบียนเครื่องจักร " required>
                    <InputText
                      placeholder="วันที่จดทะเบียนเครื่องจักร"
                      value={formatThaiDate(
                        selectedMachine?.referenceMachineDocumentDate
                      )}
                      disabled
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(100%-8px)]"></div>
                <div className="w-[calc(50%-8px)] flex items-center gap-2">
                  <label>เจ้าหนี้บุริมสิทธิรายอื่น</label>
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
                <div className="w-[calc(50%-8px)]"></div>
                {showForm && <PriorityCreditorForm />}
              </>
            )}

            {registerType === "NO" && (
              <>
                {/* ================= ข้อมูลเครื่องจักร ================= */}
                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="ชื่อเครื่องจักร" required>
                    <InputText
                      placeholder="ชื่อเครื่องจักร"
                      value={selectedMachine?.machineName ?? undefined}
                      maxLength={51}
                      onChange={(val) => handleChange("machineName", val)}
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]"></div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="ยี่ห้อ" required>
                    <InputText
                      placeholder="ยี่ห้อ"
                      value={selectedMachine?.machineBrand ?? undefined}
                      maxLength={51}
                      onChange={(val) => handleChange("machineBrand", val)}
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="รุ่น" required>
                    <InputText
                      placeholder="รุ่น"
                      value={selectedMachine?.machineModel ?? undefined}
                      maxLength={51}
                      onChange={(val) => handleChange("machineModel", val)}
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="ปีผลิต" required>
                    <InputText
                      placeholder="ปีผลิต"
                      value={
                        selectedMachine?.yearOfManufacture?.toString() ?? ""
                      }
                      onChange={(val) =>
                        handleChange("yearOfManufacture", Number(val) || 0)
                      }
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="หมายเลขเครื่อง (Serial Number)" required>
                    <InputText
                      placeholder="หมายเลขเครื่อง"
                      value={selectedMachine?.machineSerialNumber ?? undefined}
                      maxLength={51}
                      onChange={(val) =>
                        handleChange("machineSerialNumber", val)
                      }
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="จำนวนเครื่อง" required>
                    <InputText
                      placeholder="จำนวนเครื่อง"
                      value={selectedMachine?.machineQuantity?.toString() ?? ""}
                      onChange={(val) =>
                        handleChange("machineQuantity", Number(val) || 0)
                      }
                    />
                  </BaseForm>
                </div>

                {/* ================= มูลค่าหลักประกัน ================= */}

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="มูลค่าหลักประกัน (บาท)" required>
                    <InputText
                      placeholder="จำนวนเครื่อง"
                      value={selectedMachine?.assetBahtAmount?.toString() ?? ""}
                      onChange={(val) =>
                        handleChange("assetBahtAmount", Number(val) || 0)
                      }
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm
                    label="จำนวนเงินได้รับเป็นหลักประกัน (บาท)"
                    required
                  >
                    <InputText
                      placeholder="จำนวนเงินได้รับเป็นหลักประกัน (บาท)"
                      value={
                        selectedMachine?.guaranteeBahtAmount?.toString() ?? ""
                      }
                      onChange={(val) =>
                        handleChange("guaranteeBahtAmount", Number(val) || 0)
                      }
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="จำนวนเงินได้รับเป็นหลักประกัน (ตัวอักษร)">
                    <InputText
                      placeholder="จำนวนเงินได้รับเป็นหลักประกัน (ตัวอักษร)"
                      value={
                        numberToThaiText(selectedMachine?.guaranteeBahtAmount ?? 0)
                      }
                      disabled
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="หน่วยงานที่ออกเลขทะเบียน" required>
                    <InputText
                      placeholder="หน่วยงานที่ออกเลขทะเบียน"
                      value={selectedMachine?.registraName ?? undefined}
                      maxLength={51}
                      onChange={(val) => handleChange("registraName", val)}
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="ประเภทกรรมสิทธิ์">
                    <InputText
                      placeholder="ประเภทกรรมสิทธิ์"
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
                </div>

                {/* ================= ที่ตั้งเครื่องจักร ================= */}
                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="เลขที่ตั้งเครื่อง" required>
                    <InputText
                      placeholder="เลขที่ตั้งเครื่อง"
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
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="หมู่" required>
                    <InputText
                      placeholder="หมู่"
                      value={
                        selectedMachine?.otherCreditorAddress?.moo ?? undefined
                      }
                      maxLength={51}
                      onChange={(val) =>
                        handleChange(["otherCreditorAddress", "moo"], val)
                      }
                    />
                  </BaseForm>
                </div>

                <div className="w-[calc(50%-8px)]">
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
                </div>

                <div className="w-[calc(50%-8px)]">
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
                </div>

                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="ชั้น">
                    <InputText
                      placeholder="ชั้น"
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
                </div>
                <div className="w-[calc(50%-8px)]">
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
                </div>
                <div className="w-[calc(50%-8px)]">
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
                </div>
                <div className="w-[calc(50%-8px)]">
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
                </div>
                <div className="w-[calc(50%-8px)]">
                  <BaseForm required label="จังหวัด">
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
                    />
                  </BaseForm>
                </div>
                <div className="w-[calc(50%-8px)]">
                  <BaseForm required label="อำเภอ/เขต">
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
                    />
                  </BaseForm>
                </div>
                <div className="w-[calc(50%-8px)]">
                  <BaseForm required label="ตำบล/แขวง">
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
                    />
                  </BaseForm>
                </div>
                <div className="w-[calc(50%-8px)]">
                  <BaseForm required label="รหัสไปรษณีย์">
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
                    />
                  </BaseForm>
                </div>
                {/* ================= ข้อมูลการจดทะเบียน ================= */}
                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="ประเภทเอกสารสิทธิอ้างอิง" required>
                    <InputText
                      placeholder="ประเภทเอกสารสิทธิอ้างอิง"
                    // value={
                    //   selectedMachine?.referenceMachineDocumentNumber ??
                    //   undefined
                    // }
                    // onChange={(e) =>
                    //   handleChange("referenceMachineDocumentNumber", e)
                    // }
                    />
                  </BaseForm>
                </div>
                <div className="w-[calc(50%-8px)]">
                  <BaseForm label="ชนิด/ประเภทเครื่องจักร" required>
                    <InputText
                      placeholder="ชนิด/ประเภทเครื่องจักร"
                    // value={
                    //   selectedMachine?.referenceMachineDocumentNumber ??
                    //   undefined
                    // }
                    // onChange={(e) =>
                    //   handleChange("referenceMachineDocumentNumber", e)
                    // }
                    />
                  </BaseForm>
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
