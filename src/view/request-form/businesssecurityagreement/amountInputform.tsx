import { useEffect, useState } from "react";
import InputText from "../../../component/ui/inputtext.component";
import BaseForm from "../../../component/ui/baseform.component";
import InputNumberFormat from "../../../component/ui/inputnumber.component";
import { IAssetItemAircraft, IAssetItemBeastOfBurden, IAssetItemBussiness, IAssetItemCar, IAssetItemClaimRight, IAssetItemDepositAccount, IAssetItemIntellectualProperty, IAssetItemInventoryGoods, IAssetItemMachine, IAssetItemOtherAsset, IAssetItemProperty, IAssetItemRentalRight, IAssetItemShip, IAssetItemTotal, IAssetItemTree } from "../../../model/request-form/insuranceregistration/assetitem.model";
import CurrencyTextService from "../../../service/currencytext.service";

interface IFormData {
  assetItemClaimRight?: IAssetItemClaimRight[];
  assetItemDepositAccount?: IAssetItemDepositAccount[];
  assetItemInventoryGoods?: IAssetItemInventoryGoods[];
  assetItemMachine?: IAssetItemMachine[];
  assetItemRentalRight?: IAssetItemRentalRight[];
  assetItemTree?: IAssetItemTree[];
  assetItemAircraft?: IAssetItemAircraft[];
  assetItemBeastOfBurden?: IAssetItemBeastOfBurden[];
  assetItemBussiness?: IAssetItemBussiness[];
  assetItemCar?: IAssetItemCar[];
  assetItemIntellectualProperty?: IAssetItemIntellectualProperty[];
  assetItemOtherAsset?: IAssetItemOtherAsset[];
  assetItemProperty?: IAssetItemProperty[];
  assetItemShip?: IAssetItemShip[];
  assetItemTotal?: IAssetItemTotal[];
}
interface IErrorMessage {
  totalAmount?: string;
}
interface Props {
  value?: Partial<IFormData>;
  onChange?: (data: any) => void;
  lps?: boolean
}
export const Amountinputform: React.FC<Props> = ({ onChange, value, lps = false }) => {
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
                + (value?.assetItemTree?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemAircraft?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemBeastOfBurden?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemBussiness?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemCar?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemIntellectualProperty?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemOtherAsset?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemTotal?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemShip?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemProperty?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)}
              required
              lpssubmited={lps}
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
                + (value?.assetItemTree?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemAircraft?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemBeastOfBurden?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemBussiness?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemCar?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemIntellectualProperty?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemOtherAsset?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemTotal?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemShip?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0)
                + (value?.assetItemProperty?.reduce((acc, cur) => acc + (cur.guaranteeBahtAmount ?? 0), 0) ?? 0))}
              required
              lpssubmited={lps}
              disabled
            />
          </div>
        </BaseForm>
      </div>

    </>
  );
};
