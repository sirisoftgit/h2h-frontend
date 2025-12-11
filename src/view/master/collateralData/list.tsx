import { useEffect, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";

import { InventoryGoodsTypeMaster } from "./inventorygoodstypemaster.component";
import { TreeTypeMaster } from "./treetypemaster.component";
import { CarTypeMaster } from "./cartypemaster.component";
import { InventoryGoodsUnitMaster } from "./inventorygoodsunitmaster.component";

import { DepositAccountType } from "./depositaccounttype.component";
import { IntellectualPropertyTypeMaster } from "./intellectualpropertytypemaster.component";
import { BeastOfBurdenTypeMaster } from "./beastofburdentypemaster.component";
import { AssetTypeMaster } from "./assettypemaster.component";
import { PropertyBuildingTypeMaster } from "./propertybuildingtypemaster.component";
import { RentalTypeMaster } from "./rentaltypemaster.component";
import { RentalAssetTypeMaster } from "./rentalassettypemaster.component";
import { DbdAccountTypeMaster } from "./dbdaccounttypemaster.component";
import { DepositAccountMapping } from "./depositaccountmapping.component";

const CollateralData: React.FC = () => {
  const [accessItem, setAccessItem] = useState<number[]>([]);

  useEffect(() => {
    const accessibleItem = localStorage.getItem("accessItem");
    const accessibleItemArray: number[] = JSON.parse(accessibleItem ?? "[]");
    setAccessItem(accessibleItemArray);
  }, [])

  return (
    <div>
      <Layout header="ข้อมูลหลักประกัน">
        <>
          <div className="space-y-8">
            {accessItem.includes(15) &&
              <Panel header="ข้อมูลประเภทหลักประกัน">
                <AssetTypeMaster />
              </Panel>
            }
            {accessItem.includes(16) &&
              <Panel header="ข้อมูลประเภทบัญชีเงินฝาก">
                <h3 className="text-[16px] font-bold p-4">ข้อมูลประเภทบัญชีเงินฝาก (CBS)</h3>
                <DepositAccountType />
                <h3 className="text-[16px] font-bold p-4 mt-7">ข้อมูลประเภทบัญชีเงินฝาก (DBD)</h3>
                <DbdAccountTypeMaster />
                <h3 className="text-[16px] font-bold p-4 mt-7">ข้อมูลประเภทบัญชีเงินฝาก (Mapping)</h3>
                <DepositAccountMapping />
              </Panel>
            }
            {accessItem.includes(17) &&
              <Panel header="ข้อมูลประเภทพันธุ์ไม้">
                <TreeTypeMaster />
              </Panel>
            }
            {accessItem.includes(18) &&
              <Panel header="ข้อมูลประเภทสินค้าคงคลัง">
                <h3 className="text-[16px] font-bold p-4">ข้อมูลประเภทสินค้าคงคลัง</h3>
                <InventoryGoodsTypeMaster />
                <h3 className="text-[16px] font-bold p-4 mt-7">ข้อมูลหน่วยนับสินค้าคงคลัง</h3>
                <InventoryGoodsUnitMaster />
              </Panel>
            }
            {accessItem.includes(20) &&
              <Panel header="ข้อมูลประเภทสิทธิการเช่า">
                <h3 className="text-[16px] font-bold p-4">ข้อมูลประเภทสิทธิการเช่า</h3>
                <RentalTypeMaster />
                <h3 className="text-[16px] font-bold p-4 mt-7">ข้อมูลประเภททรัพย์การเช่า</h3>
                <RentalAssetTypeMaster />
              </Panel>
            }
            {accessItem.includes(21) &&
              <Panel header="ข้อมูลประเภทรถยนต์">
                <CarTypeMaster />
              </Panel>
            }
            {accessItem.includes(22) &&
              <Panel header="ข้อมูลประเภทสิ่งปลูกสร้าง">
                <PropertyBuildingTypeMaster />
              </Panel>
            }
            {accessItem.includes(23) &&
              <Panel header="ข้อมูลประเภทสัตว์พาหนะ">
                <BeastOfBurdenTypeMaster />
              </Panel>
            }
            {accessItem.includes(24) &&
              <Panel header="ข้อมูลประเภททรัพย์สินทางปัญญา">
                <IntellectualPropertyTypeMaster />
              </Panel>
            }

            {/* <Panel header="ข้อมูลหน่วยนับสินค้าคงคลัง">
                <InventoryGoodsUnitMaster />
              </Panel> */}


          </div>
        </>
      </Layout>
    </div>
  );
};

export default CollateralData;
