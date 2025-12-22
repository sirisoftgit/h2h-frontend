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
