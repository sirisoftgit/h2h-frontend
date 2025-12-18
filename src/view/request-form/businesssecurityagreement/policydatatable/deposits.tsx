import { useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { IAssetItemDepositAccount } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import BaseForm from "../../../../component/ui/baseform.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import InputText from "../../../../component/ui/inputtext.component";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";

interface IDepositProps {
  value?: IAssetItemDepositAccount[];
  onChange?: (data: IAssetItemDepositAccount[]) => void;
}

export const Deposits: React.FC<IDepositProps> = ({ value, onChange }) => {
  const popupRef = useRef<IPopupRef>(null);
  const [selectedDeposit, setselectedDeposits] =
    useState<IAssetItemDepositAccount | null>(null);

  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleEdit = (row: any, index: number) => {
    setselectedDeposits(row);
    setEditIndex(index);
    popupRef.current?.openPopup();
  };

  console.log("Deposit: ", value);
  const tableData =
    value?.map((item) => ({
      accountNumber: item.accountName ?? "-",
      accountName: item.accountName ?? "-",
      branchName: item.branchName ?? "-",
      assetBahtAmount: item.assetBahtAmount ?? "-",
      guaranteeBahtAmount: item.guaranteeBahtAmount ?? "-",
    })) ?? [];

  const handleChange = <K extends keyof IAssetItemDepositAccount>(
    key: K,
    value: IAssetItemDepositAccount[K]
  ) => {
    setselectedDeposits((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const handleSave = () => {
    if (!selectedDeposit || editIndex === null || !value) return;

    const newDeposits = [...value];
    newDeposits[editIndex] = selectedDeposit;

    onChange?.(newDeposits);

    console.log("test: ", newDeposits);
    popupRef.current?.closePopup();
  };
//ฟังชั่นคิดเงินเป็นตัวอักษร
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

    return result + "บาทถ้วน";
  }
  return (
    <>
      <div className="w-full mt-4">
        <DataTable
          header="หลักทรัพย์ประเภทเงินฝาก"
          data={value ?? []}
          columns={[
            { header: "ประเภทของบัญชีเงินฝาก", key: "accountNumber" },
            { header: "เลขที่บัญชีเงินฝาก", key: "accountName" },
            { header: "ชื่อบัญชีเงินฝาก", key: "branchName" },
            { header: "มูลค่าหลักประกัน (บาท)", key: "assetBahtAmount" },
            {
              header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)",
              key: "guaranteeBahtAmount",
            },
            {
              header: "สถานะการกรอกข้อมูล",
              key: "status",
              render: (data) => {
                if ((data.assetBahtAmount || 0) == 0 || (data.guaranteeBahtAmount || 0) == 0) {
                  return <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>
                }else{
                  return <span className="text-[#00A371]">ข้อมูลครบถ้วน</span>
                }
              },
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
      <PopupDialog ref={popupRef} header="บัญชีเงินฝาก">
        <div className="w-full">
          <div className="flex gap-4 mx-8 flex-wrap">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ประเภทของบัญชีเงินฝาก" required>
                <InputText
                  placeholder="ประเภทของบัญชีเงินฝาก"
                  value={selectedDeposit?.depositAccountTypeId?.toString() ?? ""}
                  maxLength={51}
                  onChange={(val) => handleChange("depositAccountTypeId", Number(val) || 0)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="เลขที่บัญชีเงินฝาก" required>
                <InputText
                  placeholder="เลขที่บัญชีเงินฝาก"
                  value={selectedDeposit?.accountNumber ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("accountNumber", e)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่อผู้มีบัญชีร่วม" required>
                <InputText
                  placeholder="ชื่อผู้มีบัญชีร่วม"
                  value={selectedDeposit?.accountName ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("accountName", e)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="สาขาที่เปิดบัญชีเงินฝาก" required>
                <InputText
                  placeholder="สาขาที่เปิดบัญชีเงินฝาก"
                  value={selectedDeposit?.branchName ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("branchName", e)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าหลักประกัน (บาท)" required>
                <InputNumberFormat
                  placeholder="มูลค่าหลักประกัน"
                  value={selectedDeposit?.assetBahtAmount}
                  onChange={(val) =>
                    handleChange("assetBahtAmount", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)" required>
                <InputText
                  placeholder="มูลค่าหลักประกัน (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(selectedDeposit?.assetBahtAmount ?? 0)}
                disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required>
                <InputNumberFormat
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                  value={selectedDeposit?.guaranteeBahtAmount}
                  onChange={(val) =>
                    handleChange("guaranteeBahtAmount", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
                <InputText
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(selectedDeposit?.guaranteeBahtAmount ?? 0)}
                disabled
                />
              </BaseForm>
            </div>

         <div className="w-full mt-4">
        <DataTable
          header="ข้อมูลผู้ให้หลักประกัน"
          data={selectedDeposit?.collacteralOwnerInfos ?? []}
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
