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

const CollateralData: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  return (
    <div>
      <Layout header="ข้อมูลหลักประกัน">
        {!loading && (
          <>
            <div className="space-y-8">
              <Panel header="ข้อมูลประเภทหลักประกัน">
                <AssetTypeMaster />
              </Panel>

              <Panel header="ข้อมูลประเภทบัญชีเงินฝาก**Tables**">
                <DepositAccountType />
              </Panel>

              <Panel header="ข้อมูลประเภทพันธุ์ไม้">
                <TreeTypeMaster />
              </Panel>

              <Panel header="ข้อมูลประเภทสินค้าคงคลัง">
                <h3 className="text-[16px] font-bold p-4 mt-7">ข้อมูลประเภทสินค้าคงคลัง</h3>
                <InventoryGoodsTypeMaster />
                <h3 className="text-[16px] font-bold p-4 mt-7">ข้อมูลหน่วยนับสินค้าคงคลัง</h3>
                <InventoryGoodsUnitMaster />
              </Panel>

              <Panel header="ข้อมูลประเภทสิทธิการเช่า">
                <h3 className="text-[16px] font-bold p-4 mt-7">ข้อมูลประเภทสิทธิการเช่า</h3>
                <RentalTypeMaster />
                <h3 className="text-[16px] font-bold p-4 mt-7">ข้อมูลประเภททรัพย์การเช่า</h3>
                <RentalAssetTypeMaster />
              </Panel>

              <Panel header="ข้อมูลประเภทรถ">
                <CarTypeMaster />
              </Panel>

              <Panel header="ข้อมูลประเภทสิ่งปลูกสร้าง">
                <PropertyBuildingTypeMaster />
              </Panel>

              <Panel header="ข้อมูลประเภทสัตว์พาหนะ">
                <BeastOfBurdenTypeMaster />
              </Panel>

              {/* <Panel header="ข้อมูลหน่วยนับสินค้าคงคลัง">
                <InventoryGoodsUnitMaster />
              </Panel> */}

              <Panel header="ประเภททรัพย์สินทางปัญญา">
                <IntellectualPropertyTypeMaster />
              </Panel>
            </div>
          </>
        )}
      </Layout>
    </div>
  );
};

export default CollateralData;
