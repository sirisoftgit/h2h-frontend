import React, { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import DatePicker from "../../../component/ui/datepicker.component";
import dayjs, { Dayjs } from "dayjs";
import { ICreditProps } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { IAssetItem } from "../../../model/request-form/insuranceregistration/assetitem.model";
import InputNumberFormat from "../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../service/currencytext.service";
import { INPUT_CONTROL } from "../../../const/requestform.const";

interface IErrorMessage {
  DebtorName?: string;
  guaranteeOfficer?: string;
  loanContractDate?: string;
  loanContractNumber?: string;
  creditLimit?: number;
  interestRate?: string;
  checked?: undefined;
}
interface Props {
  assetChecked?: IAssetItem;
  value: Partial<ICreditProps>;
  mode?: "edit" | "view" | undefined;
  onChange?: (data: ICreditProps) => void;
  cbsLoanProductSubTypeId?: number
  cbsLoanProductTypeId?: number
  submited?: boolean
  isEdit: boolean
  status?: number
  lps?: boolean
}
export const Customercreditform: React.FC<Props> = ({
  assetChecked,
  onChange,
  mode,
  value,
  cbsLoanProductSubTypeId,
  cbsLoanProductTypeId,
  submited,
  isEdit,
  status = 0,
  lps = false
}) => {
  // const [formData, setFormData] = useState<Partial<ICreditProps>>({});


  // const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  const handleChange = (key: keyof ICreditProps, valueInput: any) => {
    // setFormData((prev) => ({ ...prev, [key]: value }));
    onChange?.({ ...value, [key]: valueInput })
  };

  const isSyncingFromParent = useRef(false);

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
  //   onChange?.(formData as ICreditProps);
  // }, [formData]);

  const Is = cbsLoanProductTypeId === 10 && cbsLoanProductSubTypeId === 46 || cbsLoanProductTypeId === 3 && cbsLoanProductSubTypeId === 23


  return (

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 mx-3">
      {Is && (
        <BaseForm required={true} label="เจ้าหนี้ตามหนังสือค้ำประกัน">
          <div className="w-full">
            <InputText
              placeholder="เจ้าหนี้ตามหนังสือค้ำประกัน"
              value={value.guaranteeOfficer ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("guaranteeOfficer", e)}
              required
              submited={submited}
              lpssubmited={lps}
              disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
            />
          </div>
        </BaseForm>
      )}
      {Is && (
        <BaseForm></BaseForm>
      )}
      {!Is && (
        <BaseForm required={true} label="ชื่อหนังสือสัญญาเงินกู้">
          <div className="w-full">
            <InputText
              placeholder="ชื่อหนังสือสัญญาเงินกู้"
              value={value.loanContractDocumentName ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("loanContractDocumentName", e)}
              required
              submited={submited}
              lpssubmited={lps}
              disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
            />
          </div>
        </BaseForm>

      )}

      {!Is && (
        <div></div>
      )}

      {/* <BaseForm required label="เจ้าหนี้ตามหนังสือค้ำประกัน">
        <div className="w-full">
          <InputText
            placeholder="เจ้าหนี้ตามหนังสือค้ำประกัน"
            value={formData.guaranteeOfficer ?? undefined}
            maxLength={51}
            onChange={(e) => handleChange("guaranteeOfficer", e)}
          />
        </div>
      </BaseForm> */}
      <BaseForm required label="เลขบัญชีเงินกู้">
        <div className="w-full">
          <InputText
            placeholder="เลขบัญชีเงินกู้"
            value={value.loanContractNumber ?? undefined}
            maxLength={51}
            required
            lpssubmited={lps}
            onChange={(e) => handleChange("loanContractNumber", e)}
            disabled
          />
        </div>
      </BaseForm>

      <BaseForm required={true} label="วันที่เปิดบัญชีเงินกู้">
        <div className="w-full">
          <DatePicker
            pickerType="date"
            value={value.loanContractDate}
            onChange={(val: Dayjs | null) =>
              handleChange(
                "loanContractDate",
                val ? val.format("YYYY-MM-DDTHH:mm:ssZ") : undefined
              )
            }
            placeholder="วันที่เปิดบัญชีเงินกู้"
            onClear={() => {
              handleChange("loanContractDate", undefined);
            }}
            required
            submited={submited}
            lpssubmited={lps}
            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
            maxDate={dayjs()}
          />
        </div>
      </BaseForm>
      <BaseForm label="Credit Limit (บาท)">
        <div className="w-full">
          <InputNumberFormat
            placeholder="Credit Limit (บาท)"
            value={value.creditLimit}
            onChange={(e) => handleChange("creditLimit", e)}
            disabled
          />
        </div>
      </BaseForm>
      <BaseForm label="Credit Limit (ตัวอักษร)">
        <div className="w-full">
          <InputText
            placeholder="Credit Limit (ตัวอักษร)"
            value={CurrencyTextService.numberToThaiText(value.creditLimit || 0)}
            maxLength={51}
            onChange={(e) => handleChange("creditLimit", e)}
            disabled
          />
        </div>
      </BaseForm>
      {Is && (
        <BaseForm required label="อัตราดอกเบี้ย">
          <div className="w-full">
            <InputNumberFormat
              placeholder="อัตราดอกเบี้ย"
              value={value.interestRate ?? undefined}
              maxDecimal={2}
              suffix=" %"
              required
              lpssubmited={lps}
              onChange={(e) => handleChange("interestRate", e)}
              disabled
            />
          </div>
        </BaseForm>
      )}
      {Is && (
        <BaseForm required label="อัตราดอกเบี้ย (กรณีผิดนัดชำระ)">
          <div className="w-full">
            <InputNumberFormat
              placeholder="อัตราดอกเบี้ย"
              value={
                value.interestRate != null
                  ? value.interestRate + 3
                  : undefined
              }
              suffix=" %"
              required
              lpssubmited={lps}
              maxDecimal={2}
              onChange={(e) => handleChange("interestRate", e)}
              disabled
            />
          </div>
        </BaseForm>
      )}
    </div>
  );
};
