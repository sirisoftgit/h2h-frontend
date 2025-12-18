import { useEffect, useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { ClaimRightsForm } from "../dataform/allclaimrightsform/claimrightsform";
import { IAssetItemClaimRight } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import { IClaimSpecificDebtorMaster, IContractTypeMaster } from "../../../../model/master/masterdata.model";
import BaseForm from "../../../../component/ui/baseform.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import InputText from "../../../../component/ui/inputtext.component";
import DatePicker from "../../../../component/ui/datepicker.component";
import { ClaimRightsRadio } from "../dataform/allclaimrightsform/claimrightradio";
import { Dayjs } from "dayjs";
import { ConsentForm } from "../dataform/consentform";
import InputTextArea from "../../../../component/ui/inputtextarea.component";
import CurrencyTextService from "../../../../service/currencytext.service";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import { useLoading } from "../../../../component/ui/loading.component";
import ClaimRightsService from "../../../../service/claimrights.service";
interface IClaimRightsProps {
  value?: IAssetItemClaimRight[];
  onChange?: (data: IAssetItemClaimRight[]) => void;
}

export const ClaimRights: React.FC<IClaimRightsProps> = ({
  value,
  onChange,
}) => {
  const [submited, setSubmited] = useState<boolean>(false);
  const popupRef = useRef<IPopupRef>(null);
  const [selectedClaimRight, setSelectedClaimRight] =
    useState<IAssetItemClaimRight | null>(null);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const handleEdit = (row: any, index: number) => {
    setSelectedClaimRight(row);
    setEditIndex(index);
    popupRef.current?.openPopup();
  };
  const [showForm, setShowForm] = useState(false);
  const { showLoading, hideLoading } = useLoading();
  const handleGetData = () => {
    showLoading();

    ClaimRightsService.getDropDownContractType().then((res) => {
      setContractTypeDropDown(res);
    });

    ClaimRightsService.getDropDownClaimSpecificDebtor().then((res) => {
      setClaimSpecificDebtorropDown(res);
    });

  };

  useEffect(() => {
    handleGetData();

  }, []);

  const handleChange = (path: string | string[], value: any) => {

    setSelectedClaimRight((prev) => {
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

  const [contractTypeDropDown, setContractTypeDropDown] = useState<
    IContractTypeMaster[]
  >([]);

  const [ClaimSpecificDebtorDropDown, setClaimSpecificDebtorropDown] = useState<
    IClaimSpecificDebtorMaster[]
  >([]);


  const handleSave = () => {
    setSubmited(true)

    if (!selectedClaimRight?.guaranteeBahtAmount || !selectedClaimRight?.contractDate
      || !selectedClaimRight?.clainRightAssetQuantity || !selectedClaimRight?.assetBahtAmount
    ) {
      return
    }

    if (!selectedClaimRight || editIndex === null || !value) return;

    const newClaimRight = [...value];
    newClaimRight[editIndex] = selectedClaimRight;

    onChange?.(newClaimRight);

    console.log("test: ", newClaimRight);
    popupRef.current?.closePopup();
  };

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

  return (
    <>
      <div className="w-full mt-4 border rounded-lg">
        <DataTable
          header="หลักทรัพย์ประเภทสิทธิเรียกร้อง"
          data={value ?? []}
          columns={[
            { header: "ชนิด/ประเภทเอกสารสิทธิเรียกร้อง", key: "contractName" },
            {
              header: "ชนิด/ประเภทสิทธิเรียกร้อง แบบเจาะจง/ไม่เจาะจง",
              key: "snapDbdClaimSpecificDebtorCode",
            },
            { header: "เลขที่สัญญา/เอกสารสิทธิ", key: "contractNumber" },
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


      <PopupDialog ref={popupRef} header="สิทธิเรียกร้อง">
        <div className="w-full">
          <div className="grid grid-cols-2 gap-4 px-6">
            <BaseForm label="Collateral Number (สินค้าคงคลัง)" >
              <InputText
                placeholder="Collateral Number (สินค้าคงคลัง)"
                value={
                  selectedClaimRight?.collateralOwnerId?.toString() ?? undefined
                }
                maxLength={51}
                onChange={(e) =>
                  handleChange("collateralOwnerId", Number(e) || 0)
                }
                disabled
              />
            </BaseForm>

            <div></div>
            <BaseForm label="ชนิด/ประเภทเอกสารสิทธิเรียกร้อง" required={true}>
              <Dropdown
                data={contractTypeDropDown}
                value={selectedClaimRight?.contractTypeId ?? undefined}
                onChange={(val) => handleChange("contractTypeId", val)}
                labelKey="dbdContractTypeName"
                valueKey="contractTypeId"
                placeholder="ชนิด/ประเภทสิทธิเรียกร้อง"
                required
                submited={submited}
              />
            </BaseForm>

            <BaseForm
              label="ระบุชนิด/ประเภทเอกสาร สิทธิเรียกร้อง กรณีอื่นๆ"
            >
              <InputText
                placeholder="ระบุชนิด/ประเภทเอกสาร สิทธิเรียกร้อง กรณีอื่นๆ"
                value={selectedClaimRight?.contractTypeOtherDetail ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("contractTypeOtherDetail", e)}
                disabled
              />
            </BaseForm>

            <BaseForm label="ชนิด/ประเภทเรียกร้อง แบบเจาะจง/ไม่เจาะจง" required={true}>
              <Dropdown
                data={ClaimSpecificDebtorDropDown}
                value={selectedClaimRight?.claimSpecificDebtorId}
                onChange={(val) => handleChange("claimSpecificDebtorId", val)}
                labelKey="dbdClaimSpecificDebtorName"
                valueKey="claimSpecificDebtorId"
                placeholder="ชนิด/ประเภทเรียกร้อง แบบเจาะจง/ไม่เจาะจง"
                required
                submited={submited}
              />
            </BaseForm>

            <div></div>

            <BaseForm label="เลขที่สัญญา/เอกสารสิทธิ" >
              <InputText
                placeholder="เลขที่สัญญา/เอกสารสิทธิ"
                value={selectedClaimRight?.contractNumber ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("contractNumber", e)}
              />
            </BaseForm>

            <BaseForm label="ชื่อลูกหนี้แห่งสิทธิ" required={true}>
              <InputText
                placeholder="ชื่อลูกหนี้แห่งสิทธิ"
                value={""}
                maxLength={51}
                onChange={(e) => { }}
                required
                submited={submited}
              />
            </BaseForm>

            <BaseForm label="วันที่ทำสัญญา/เอกสารสิทธิ" required={true}>
              <DatePicker
                pickerType="date"
                value={selectedClaimRight?.contractDate}
                onChange={(val: Dayjs | null) =>
                  handleChange("contractDate", val?.format("YYYY-MM-DD") ?? "")
                }
                placeholder="วันที่ทำสัญญา/เอกสารสิทธิ"
                onClear={() => {
                  handleChange("contractDate", undefined);
                }}
                required
                submited={submited}

              />
            </BaseForm>

            <BaseForm label="ชื่อสัญญา/เอกสารสิทธิ" required={true}>
              <InputText
                placeholder="การจดทะเบียนกับสำนักงานที่ดิน"
                value={""}
                maxLength={51}
                onChange={(e) => { }}
                required
                submited={submited}
              />
            </BaseForm>


            <BaseForm label="จำนวน/ ปริมาณ" required={true}>
              <InputText
                placeholder="จำนวน/ ปริมาณ"
                value={selectedClaimRight?.clainRightAssetQuantity ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("clainRightAssetQuantity", e)}
                required
                submited={submited}
              />
            </BaseForm>

            <div></div>

            <BaseForm label="มูลค่าทรัพย์สิน (บาท)" required={true}>
              <InputNumberFormat
                placeholder="มูลค่าทรัพย์สิน (บาท)"
                value={
                  selectedClaimRight?.assetBahtAmount
                }
                onChange={(e) =>
                  handleChange("assetBahtAmount", Number(e) || 0)
                }
                required
                submited={submited}
              />
            </BaseForm>

            <BaseForm label="มูลค่าทรัพย์สิน (ตัวอักษร)" required={true}>
              <InputText placeholder="มูลค่าทรัพย์สิน (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(selectedClaimRight?.assetBahtAmount ?? 0)}
                disabled />
            </BaseForm>

            <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (บาท)" required={true}>
              <InputText
                placeholder="จำนวนเงินที่เป็นหลักประกัน (บาท)"
                value={
                  selectedClaimRight?.guaranteeBahtAmount?.toString() ??
                  undefined
                }
                maxLength={51}
                onChange={(e) =>
                  handleChange("guaranteeBahtAmount", Number(e) || 0)
                }
              />
            </BaseForm>

            <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (ตัวอักษร)" required={true}>
              <InputText placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
                value={CurrencyTextService.numberToThaiText(selectedClaimRight?.guaranteeBahtAmount ?? 0)}
                disabled />
            </BaseForm>

            <ClaimRightsRadio check={false} />

            <div className="col-span-2">
              <DataTable
                header="ข้อมูลผู้ให้หลักประกัน"
                data={selectedClaimRight?.collacteralOwnerInfos ?? []}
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

        <div className="flex gap-4">
          <div className="mt-5 ml-6">
            <label>หนังสือยินยอมของผู้อนุญาติให้ใช้สิทธิ</label>
          </div>

          {!showForm && (
            <div className="w-[120px] h-[40px] mt-3">
              <Button
                text="หนังสือยินยอม"
                outline
                onClick={() => setShowForm(true)}
              />
            </div>
          )}
          {showForm && (
            <>
              <div className="w-[43px] h-[34px] mt-3">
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

        {showForm && (
          <>
            <div className="grid grid-cols-2 gap-4 px-6">
              <BaseForm label="ชื่อหน่วยงาน">
                <InputText placeholder="ชื่อหน่วยงาน" />
              </BaseForm>

              <BaseForm label="ชื่อหนังสือ">
                <InputText placeholder="ชื่อหนังสือ" />
              </BaseForm>

              <BaseForm label="เลขที่หนังสือ">
                <InputText placeholder="เลขที่หนังสือ" />
              </BaseForm>

              <BaseForm label="วันที่หนังสือ">
                <DatePicker pickerType="date" />
              </BaseForm>
            </div>
            <div className="px-6">
              <BaseForm label="รายละเอียดอื่น">
                <InputTextArea placeholder="รายละเอียดอื่น" />
              </BaseForm>
            </div>
          </>
        )}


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
