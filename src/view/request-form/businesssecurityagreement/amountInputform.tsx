import { useEffect, useState } from "react";
import InputText from "../../../component/ui/inputtext.component";
import BaseForm from "../../../component/ui/baseform.component";
import InputNumberFormat from "../../../component/ui/inputnumber.component";
import { IAssetItemClaimRight, IAssetItemDepositAccount, IAssetItemInventoryGoods, IAssetItemMachine, IAssetItemRentalRight, IAssetItemTree } from "../../../model/request-form/insuranceregistration/assetitem.model";
import CurrencyTextService from "../../../service/currencytext.service";

interface IFormData {
  assetItemClaimRight?: IAssetItemClaimRight[];
  assetItemDepositAccount?: IAssetItemDepositAccount[];
  assetItemInventoryGoods?: IAssetItemInventoryGoods[];
  assetItemMachine?: IAssetItemMachine[];
  assetItemRentalRight?: IAssetItemRentalRight[];
  assetItemTree?: IAssetItemTree[];
}
interface IErrorMessage {
  totalAmount?: string;
}
interface Props {
  value?: Partial<IFormData>;
  onChange?: (data: any) => void;
}
export const Amountinputform: React.FC<Props> = ({ onChange, value }) => {
  const [assetsHasData, setAssetsHasData] = useState<(keyof IFormData)[]>([]);

  const getAssetKeysHasData = (value?: Partial<IFormData>) => {
    if (!value) return [];

    return (
      Object.entries(value) as [keyof IFormData, IFormData[keyof IFormData]][]
    )
      .filter(([, data]) => Array.isArray(data) && data.length > 0)
      .map(([key]) => key);
  };

  useEffect(() => {
    const result = getAssetKeysHasData(value);
    setAssetsHasData(result);
  }, [value]);
  const thNum = [
    "ศูนย์",
    "หนึ่ง",
    "สอง",
    "สาม",
    "สี่",
    "ห้า",
    "หก",
    "เจ็ด",
    "แปด",
    "เก้า",
  ];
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3">
        <BaseForm required label="จำนวนเงินที่ใช้เป็นหลักประกันรวม (บาท)">
          <div className="w-full">
            <InputNumberFormat
             value={(value?.assetItemDepositAccount?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
              + (value?.assetItemInventoryGoods?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
              + (value?.assetItemRentalRight?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
              + (value?.assetItemClaimRight?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
              + (value?.assetItemMachine?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
              + (value?.assetItemTree?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)}
              disabled
            />
          </div>
        </BaseForm>
        <BaseForm required label="จำนวนเงินที่ใช้เป็นหลักประกันรวม (ตัวอักษร)">
          <div className="w-full">
            <InputText
                value={CurrencyTextService.numberToThaiText((value?.assetItemDepositAccount?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
              + (value?.assetItemInventoryGoods?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
              + (value?.assetItemRentalRight?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
              + (value?.assetItemClaimRight?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
              + (value?.assetItemMachine?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
              + (value?.assetItemTree?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0))}
              disabled
            />
          </div>
        </BaseForm>
      </div>

    </>
  );
};
