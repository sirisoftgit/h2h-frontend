import BaseForm from "../../../component/ui/baseform.component";
import Checkbox from "../../../component/ui/checkbox.component";
import { useEffect, useRef, useState } from "react";
import { COLORS } from "../../../const/color.const";
import { Deposits } from "./policydatatable/deposits";
import { Inventory } from "./policydatatable/inventory";
import { Leasehold } from "./policydatatable/leasehold";
import { ClaimRights } from "./policydatatable/claimrights";
import { Machine } from "./policydatatable/machine";
import {
  IAssetItemClaimRight,
  IAssetItemDepositAccount,
  IAssetItemInventoryGoods,
  IAssetItemMachine,
  IAssetItemRentalRight,
  IAssetItemTree,
  IAssetItemAircraft,
  IAssetItemBeastOfBurden,
  IAssetItemBussiness,
  IAssetItemCar,
  IAssetItemIntellectualProperty,
  IAssetItemOtherAsset,
  IAssetItemProperty,
  IAssetItemShip,
  IAssetItemTotal
} from "../../../model/request-form/insuranceregistration/assetitem.model";
import { TreeData } from "./policydatatable/treedata";
import InputText from "../../../component/ui/inputtext.component";
import InputNumberFormat from "../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../service/currencytext.service";
import { Aircraft } from "./policydatatable/aircraft";
import { BeastOfBurden } from "./policydatatable/beastofburden";
import { Bussiness } from "./policydatatable/bussiness";
import { Car } from "./policydatatable/car";
import { IntellectualProperty } from "./policydatatable/intellectualproperty";
import { OtherAsset } from "./policydatatable/otherasset";
import { Property } from "./policydatatable/property";
import { Ship } from "./policydatatable/ship";
import { Total } from "./policydatatable/total";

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
interface Props {
  modeChange?: boolean
  value?: Partial<IFormData>;
  id?: number[]
  isEdit?: boolean
  onChange?: (data: any) => void;
  status?: number
  submitedlist?: boolean
  lps?: boolean
}
export const Policydetailsform: React.FC<Props> = ({ onChange, value, submitedlist, id, isEdit, status = 0, modeChange = undefined, lps = false }) => {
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

  const handleChange = <K extends keyof IFormData>(key: K, data: IFormData[K]) => {

    const nextValue: Partial<IFormData> = {
      ...value,
      [key]: data,
    };


    const inventory =
      key === "assetItemInventoryGoods"
        ? ((data as IAssetItemInventoryGoods[]) ?? [])
        : (nextValue.assetItemInventoryGoods ?? []);


    let x = nextValue.assetItemClaimRight ?? [];

    if (inventory.length > 0) {
      const invSumasset = inventory.reduce(
        (acc, cur) => acc + (Number(cur.assetBahtAmount) || 0),
        0
      );

      const invSumguarantee = inventory.reduce(
        (acc, cur) => acc + (Number(cur.guaranteeBahtAmount) || 0),
        0
      );

      if (x.length > 0) {
        x = x.map((item, idx) =>
          idx === 0
            ? { ...item, assetBahtAmount: invSumasset, guaranteeBahtAmount: invSumguarantee }
            : item
        );
      }
    }

    // 4) ส่งออก
    onChange?.({
      ...nextValue,
      assetItemClaimRight: x,
    });
  };





  const items = [
    "เงินฝาก",
    "เครื่องจักร",
    "ไม้ยืนต้น",
    "สินค้าคงคลัง",
    "สิทธิเรียกร้อง",
    "สิทธิการเช่า",
    "กิจการ",
    "รถยนต์",
    "เรือ",
    "อสังหาริมทรัพย์",
    "ทรัพย์สินทางปัญญา",
    "เครื่องบิน",
    "สัตว์พาหนะ",
    "ทรัพย์สินอื่น",
    "ทรัพย์สินรวม",
  ];

  const hasInventory =
    assetsHasData.includes("assetItemInventoryGoods");

  const hasClaimRight =
    assetsHasData.includes("assetItemClaimRight");

  const hasInventoryWithClaim = hasInventory && hasClaimRight;




  const labelToAssetKeyMap: Record<string, keyof IFormData> = {
    เงินฝาก: "assetItemDepositAccount",
    เครื่องจักร: "assetItemMachine",
    ไม้ยืนต้น: "assetItemTree",
    สินค้าคงคลัง: "assetItemInventoryGoods",
    สิทธิเรียกร้อง: "assetItemClaimRight",
    สิทธิการเช่า: "assetItemRentalRight",
    เครื่องบิน: "assetItemAircraft",
    สัตว์พาหนะ: "assetItemBeastOfBurden",
    กิจการ: "assetItemBussiness",
    รถยนต์: "assetItemCar",
    ทรัพย์สินทางปัญญา: "assetItemIntellectualProperty",
    ทรัพย์สินอื่น: "assetItemOtherAsset",
    อสังหาริมทรัพย์: "assetItemProperty",
    เรือ: "assetItemShip",
    ทรัพย์สินรวม: "assetItemTotal"
  };

  // const isAssetChecked = (label: string) => {
  //   const assetKey = labelToAssetKeyMap[label];
  //   if (!assetKey) return false;


  //   return assetsHasData.includes(assetKey);
  // };

  const isAssetChecked = (label: string) => {
    // case รวม
    if (label === "สินค้าคงคลัง - สิทธิเรียกร้อง") {
      return hasInventoryWithClaim;
    }

    // ถ้าเป็นสิทธิเรียกร้องเดี่ยว และมันถูก merge แล้ว → ไม่ให้ติ๊ก
    if (label === "สิทธิเรียกร้อง" && hasInventoryWithClaim) {
      return false;
    }

    // ปกติ
    const assetKey = labelToAssetKeyMap[label];
    if (!assetKey) return false;

    return assetsHasData.includes(assetKey);
  };


  return (
    <>
      <div className=" lg:grid-cols-2 gap-6 mt-3 mx-3">
        {/* เช็คบ็อกซ์ด้านซ้าย */}
        <BaseForm required label="ประเภทหลักประกัน">
          <div className="border rounded-lg p-4">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {/* {items.map((label) => {
                var checked = isAssetChecked(label);
                if (label === "สินค้าคงคลัง - สิทธิเรียกร้อง") {
                  const toggleIndex = items?.findIndex(
                    item => item === "สินค้าคงคลัง"
                  )
                  if (toggleIndex !== undefined && toggleIndex !== -1) {
                    checked = false
                  }
                }
                return (
                  <Checkbox
                    key={label}
                    label={label === "สินค้าคงคลัง" ? "สินค้าคงคลัง - สิทธิเรียกร้อง" : label}
                    checked={checked}
                    disabled={true}
                    bgColor={`${COLORS.GREEN[600]}`}
                    bgColorDisabled={
                      checked ? `${COLORS.GREEN[600]}` : undefined
                    }

                  />
                );

              })} */}
              {items.map((label) => (
                <Checkbox
                  key={label}
                  label={
                    label === "สินค้าคงคลัง"
                      ? "สินค้าคงคลัง - สิทธิเรียกร้อง"
                      : label
                  }
                  checked={isAssetChecked(
                    label === "สินค้าคงคลัง"
                      ? "สินค้าคงคลัง - สิทธิเรียกร้อง"
                      : label
                  )}
                  disabled={true}
                  bgColor={COLORS.GREEN[600]}
                  bgColorDisabled={
                    isAssetChecked(label) ? COLORS.GREEN[600] : undefined
                  }
                />
              ))}

            </div>
          </div>
        </BaseForm>

        {/* ตารางข้อมูลด้านขวา */}
        {assetsHasData.includes("assetItemDepositAccount") && (
          <Deposits
            value={value?.assetItemDepositAccount}
            onChange={(data) => handleChange("assetItemDepositAccount", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
            lpssubmit={lps}
          />
        )}
        {assetsHasData.includes("assetItemInventoryGoods") && (
          <Inventory
            value={value?.assetItemInventoryGoods}
            onChange={(data) => handleChange("assetItemInventoryGoods", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
            lpssubmit={lps}
          />
        )}
        {assetsHasData.includes("assetItemRentalRight") && (
          <Leasehold
            value={value?.assetItemRentalRight}
            onChange={(data) => handleChange("assetItemRentalRight", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
            lpssubmit={lps}
          />
        )}
        {assetsHasData.includes("assetItemClaimRight") && (
          <ClaimRights
            value={value?.assetItemClaimRight}
            onChange={(data) => handleChange("assetItemClaimRight", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
            lpssubmit={lps}
          />
        )}
        {assetsHasData.includes("assetItemMachine") && (
          <Machine
            value={value?.assetItemMachine}
            onChange={(data) => handleChange("assetItemMachine", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
            lpssubmit={lps}
          />
        )}

        {assetsHasData.includes("assetItemTree") && (
          <TreeData
            value={value?.assetItemTree}
            onChange={(data) => handleChange("assetItemTree", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
            lpssubmit={lps}
          />
        )}

        {assetsHasData.includes("assetItemAircraft") && (
          <Aircraft
            value={value?.assetItemAircraft}
            onChange={(data) => handleChange("assetItemAircraft", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
          />
        )}
        {assetsHasData.includes("assetItemBeastOfBurden") && (
          <BeastOfBurden
            value={value?.assetItemBeastOfBurden}
            onChange={(data) => handleChange("assetItemBeastOfBurden", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
          />
        )}
        {assetsHasData.includes("assetItemBussiness") && (
          <Bussiness
            value={value?.assetItemBussiness}
            onChange={(data) => handleChange("assetItemBussiness", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
          />
        )}
        {assetsHasData.includes("assetItemCar") && (
          <Car
            value={value?.assetItemCar}
            onChange={(data) => handleChange("assetItemCar", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
          />
        )}
        {assetsHasData.includes("assetItemIntellectualProperty") && (
          <IntellectualProperty
            value={value?.assetItemIntellectualProperty}
            onChange={(data) => handleChange("assetItemIntellectualProperty", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
          />
        )}
        {assetsHasData.includes("assetItemOtherAsset") && (
          <OtherAsset
            value={value?.assetItemOtherAsset}
            onChange={(data) => handleChange("assetItemOtherAsset", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
          />
        )}
        {assetsHasData.includes("assetItemProperty") && (
          <Property
            value={value?.assetItemProperty}
            onChange={(data) => handleChange("assetItemProperty", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
          />
        )}
        {assetsHasData.includes("assetItemShip") && (
          <Ship
            value={value?.assetItemShip}
            onChange={(data) => handleChange("assetItemShip", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
          />
        )}
        {assetsHasData.includes("assetItemTotal") && (
          <Total
            value={value?.assetItemTotal}
            onChange={(data) => handleChange("assetItemTotal", data)}
            id={id}
            isEdit={isEdit || false}
            status={status}
            submitedlist={submitedlist}
            modeChange={modeChange}
          />
        )}

        {/* <ClaimRights /> */}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3 ml-[25px] mr-[25px]">
          <BaseForm required label="มูลค่าหลักประกันรวม (บาท)">
            <div className="w-full">
              <InputNumberFormat
                value={(value?.assetItemDepositAccount?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemInventoryGoods?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemRentalRight?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemClaimRight?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemMachine?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemTree?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemAircraft?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemBeastOfBurden?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemBussiness?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemCar?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemIntellectualProperty?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemOtherAsset?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemTotal?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemShip?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemProperty?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)}
                required
                lpssubmited={lps}
                disabled
              />
            </div>
          </BaseForm>
          <BaseForm required label="มูลค่าหลักประกันรวม (ตัวอักษร)">
            <div className="w-full">
              <InputText
                value={CurrencyTextService.numberToThaiText((value?.assetItemDepositAccount?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemInventoryGoods?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemRentalRight?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemClaimRight?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemMachine?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemTree?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemAircraft?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemBeastOfBurden?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemBussiness?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemCar?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemIntellectualProperty?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemOtherAsset?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemTotal?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemShip?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)
                  + (value?.assetItemProperty?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0))}
                disabled
              />
            </div>
          </BaseForm>
        </div>

      </div>

    </>
  );
};
