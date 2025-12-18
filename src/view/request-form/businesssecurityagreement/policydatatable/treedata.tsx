import { useEffect, useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import {
  IAssetItemMachine,
  IAssetItemTree,
} from "../../../../model/request-form/insuranceregistration/assetitem.model";
import BaseForm from "../../../../component/ui/baseform.component";
import SingleRadio from "../../../../component/ui/radiobutton.component";
import { MachineNoRegister } from "../dataform/allmachineform/machinenoregister";
import React from "react";
import InputText from "../../../../component/ui/inputtext.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import AddressService from "../../../../service/address.service";
import {
  IDistrictMaster,
  IProvinceMaster,
  ISubDistrictMaster,
} from "../../../../model/master/masterdata.model";
import { useToast } from "../../../../component/ui/toastnotify.component";
import { useLoading } from "../../../../component/ui/loading.component";
import RequestFormService from "../../../../service/requestform.service";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";

interface ITreeProps {
  value?: IAssetItemTree[];
  onChange?: (data: IAssetItemTree[]) => void;
}

export const TreeData: React.FC<ITreeProps> = ({ value, onChange }) => {
  const popupRef = useRef<IPopupRef>(null);
  const [selectedTree, setSelectedTree] = useState<IAssetItemTree | null>(null);

  const [submited, setSubmited] = useState<boolean>(false);

  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleEdit = (row: any, index: number) => {
    setSelectedTree(row);
    setEditIndex(index);
    popupRef.current?.openPopup();
  };

  console.log("Tree: ", value);

  useEffect(() => {
    handleGetData();
  }, []);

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

  const handleChange = (path: string | string[], value: any) => {

    setSelectedTree((prev) => {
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

    if (!selectedTree?.guaranteeBahtAmount || !selectedTree?.raiQuantity
      || !selectedTree?.squareWaQuantity || !selectedTree?.assetBahtAmount
      || !selectedTree?.nganQuantity || !selectedTree?.provinceId
      || !selectedTree?.districtId || !selectedTree?.subDistrictId
      || !selectedTree?.treeQuantity
    ) {
      return
    }
    if (!selectedTree || editIndex === null || !value) return;

    const newTrees = [...value];
    newTrees[editIndex] = selectedTree;

    onChange?.(newTrees);

    console.log("test: ", newTrees);
    popupRef.current?.closePopup();
  };

  //ฟังชั่นคิดเงินเป็นตัวอักษร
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
  //จบฟังชั่นคิดเงินเป็นตัวอักษร

  const isTitleDeedOther = selectedTree?.titleDeedTypeId === 7;

  return (
    <>
      <div className="w-full mt-4">
        <DataTable
          header="หลักทรัพย์ประเภทไม้ยืนต้น"
          data={value ?? []}
          columns={[
            { header: "ประเภทเอกสารสิทธิ", key: "snapDbdTitleDeedTypeName" },
            { header: "เลขที่เอกสารสิทธิ", key: "snapDbdTitleDeedTypeCode" },
            { header: "ไร่", key: "raiQuantity" },
            { header: "งาน", key: "nganQuantity" },
            { header: "ตารางวา", key: "squareWaQuantity" },
            { header: "ชนิดพันธุ์ไม้", key: "snapDbdTreeTypeName" },
            { header: "มูลค่าหลักประกัน (บาท)", key: "assetBahtAmount" },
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

      <PopupDialog ref={popupRef} header="ไม้ยืนต้น">
        <div className="w-full">
          <div className="grid grid-cols-2 gap-4 px-6">

            <BaseForm label="ประเภทเอกสารสิทธิ" required={true}>
              <Dropdown
                data={[]}
                labelKey="label"
                valueKey="value"
                onChange={() => { }}
                required
                submited={submited}
              />
            </BaseForm>



            <BaseForm label="ประเภทเอกสารสิทธิอื่นๆ">
              <InputText
                placeholder="ประเภทเอกสารสิทธิอื่นๆ"
                value={selectedTree?.titleDeedTypeOtherDetail ?? ""}
                onChange={(val) =>
                  handleChange("titleDeedTypeOtherDetail", val)
                }
                disabled={!isTitleDeedOther}
              />
            </BaseForm>



            <BaseForm label="เลขที่เอกสารสิทธิ" required={true}>
              <InputText
                placeholder="เลขที่เอกสารสิทธิ"
                value={selectedTree?.titleDeedNumber ?? ""}
                onChange={(val) => handleChange("titleDeedNumber", val)}
                required
                submited={submited}
              />
            </BaseForm>


            <div></div>

            <BaseForm label="ไร่" required={true}>
              <InputText
                placeholder="ไร่"
                value={selectedTree?.raiQuantity?.toString() ?? ""}
                onChange={(val) =>
                  handleChange("raiQuantity", Number(val) || 0)
                }
                required
                submited={submited}
              />
            </BaseForm>


            <BaseForm label="งาน" required={true}>
              <InputText
                placeholder="งาน"
                value={selectedTree?.nganQuantity?.toString() ?? ""}
                onChange={(val) =>
                  handleChange("nganQuantity", Number(val) || 0)
                }
                required
                submited={submited}
              />
            </BaseForm>


            <BaseForm label="ตารางวา" required={true}>
              <InputText
                placeholder="ตารางวา"
                value={selectedTree?.squareWaQuantity?.toString() ?? ""}
                onChange={(val) =>
                  handleChange("squareWaQuantity", Number(val) || 0)
                }
                required
                submited={submited}
              />
            </BaseForm>

            <div></div>

            {/* ================= ที่ตั้งไม้ยืนต้น ================= */}

            <BaseForm label="ชื่อหมู่บ้าน">
              <InputText />
            </BaseForm>

            <BaseForm label="หมู่ที่">
              <InputText />
            </BaseForm>


            <BaseForm required={true} label="จังหวัด">
              <Dropdown
                data={provinceDropDown}
                value={selectedTree?.provinceId ?? undefined}
                onChange={(val, data) => {
                  if (data) {
                    handleChange("provinceId", data.provinceId);
                    if (data.provinceId !== selectedTree?.provinceId) {
                      handleChange("districtId", 0);
                      setDistrictTypeDropDown([]);
                    }
                  } else {
                    handleChange("provinceId", 0);
                    handleChange("districtId", 0);
                    setDistrictTypeDropDown([]);
                  }
                }}
                labelKey="dbdProvinceName"
                valueKey="provinceId"
                placeholder="เลือกจังหวัด"
                onClear={() => {
                  handleChange("provinceId", 0);
                  handleChange("districtId", 0);
                  handleChange("subDistrictId", 0);
                }}
                required
                submited={submited}
              />
            </BaseForm>


            <BaseForm required={true} label="อำเภอ/เขต">
              <Dropdown
                data={districtDropDown}
                value={selectedTree?.districtId ?? undefined}
                onChange={(val, data) =>
                  handleChange("districtId", data ? data.districtId : 0)
                }
                labelKey="dbdDistrictName"
                valueKey="districtId"
                placeholder="เลือกอำเภอ/เขต"
                onClear={() => {
                  handleChange("districtId", 0);
                  handleChange("subDistrictId", 0);
                }}
                onOpen={() => {
                  if (!selectedTree?.provinceId) {
                    setDistrictTypeDropDown([]);
                    setSubDistrictDropDown([]);
                  } else {
                    AddressService.getDistrictMasterByProvinceId(
                      selectedTree?.provinceId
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
                value={selectedTree?.subDistrictId ?? undefined}
                onChange={(val, data) =>
                  handleChange("subDistrictId", data?.subDistrictId ?? 0)
                }
                labelKey="dbdSubDistrictName"
                valueKey="subDistrictId"
                placeholder="เลือกตำบล/แขวง"
                onClear={() => handleChange("subDistrictId", 0)}
                onOpen={() => {
                  if (!selectedTree?.districtId) {
                    setSubDistrictDropDown([]);
                  } else {
                    AddressService.getSubDistrictByDistrictId(
                      selectedTree?.districtId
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


            <div></div>
            {/* ================= ข้อมูลไม้ ================= */}

            <BaseForm label="ชนิดพันธุ์ไม้" required={true}>
              <Dropdown
                data={[]}
                labelKey="label"
                valueKey="value"
                onChange={() => { }}
                required
                submited={submited}
              />
            </BaseForm>


            <BaseForm label="รายละเอียดชนิดพันธุ์ไม้">
              <InputText
                placeholder="รายละเอียดชนิดพันธุ์ไม้"
                value={selectedTree?.treeTypeOtherDetail ?? ""}
                onChange={(val) => handleChange("treeTypeOtherDetail", val)}
              />
            </BaseForm>


            <BaseForm label="จำนวน (ต้น)" required={true}>
              <InputText
                placeholder="จำนวน (ต้น)"
                value={selectedTree?.treeQuantity?.toString() ?? ""}
                onChange={(val) =>
                  handleChange("treeQuantity", Number(val) || 0)
                }
                required
                submited={submited}
              />
            </BaseForm>


            <BaseForm label="มูลค่าไม้ยืนต้นรวม (บาท)">
              <InputText disabled />
            </BaseForm>


            {/* ================= มูลค่าหลักประกัน ================= */}

            <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required={true}>
              <InputText
                placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                value={selectedTree?.guaranteeBahtAmount?.toString() ?? ""}
                onChange={(val) =>
                  handleChange("guaranteeBahtAmount", Number(val) || 0)
                }
                required
                submited={submited}
              />
            </BaseForm>


            <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
              <InputText
                placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                value={numberToThaiText(selectedTree?.guaranteeBahtAmount ?? 0)} disabled />
            </BaseForm>


            <BaseForm label="มูลค่าหลักประกันรวม (บาท)" required={true}>
              <InputText
                placeholder="มูลค่าหลักประกันรวม (บาท) "
                value={selectedTree?.assetBahtAmount?.toString() ?? ""}
                onChange={(val) =>
                  handleChange("assetBahtAmount", Number(val) || 0)
                }
                required
                submited={submited}
              />
            </BaseForm>


            <BaseForm
              label="มูลค่าหลักประกันรวม (ตัวอักษร)"
              required
            >
              <InputText placeholder="มูลค่าหลักประกันรวม (ตัวอักษร)"
                value={numberToThaiText(selectedTree?.assetBahtAmount ?? 0)} disabled />
            </BaseForm>

            <div className="col-span-2">
              <DataTable
                header="ข้อมูลผู้ให้หลักประกัน"
               data={selectedTree?.collacteralOwnerInfos ?? []}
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

          </div>



        </div>
        {/* <div className="gap-4 px-6">
          <DataTable
            header="ข้อมูลผู้ให้หลักประกัน"
            data={value ?? []}
            columns={[
              { header: "ประเภทผู้ให้หลักประกัน", key: "a" },
              { header: "ชื่อผู้ให้หลักประกัน", key: "b" },
              { header: "หมายเลขบัตรประจำตัวประชาชน/เลขทะเบียนนิติบุลคล", key: "c" },
              { header: "CIF", key: "d" },

            ]}
            showNo
            showAction={false}
            showEdit={false}
            showPagging={false}
          />
        </div> */}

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
