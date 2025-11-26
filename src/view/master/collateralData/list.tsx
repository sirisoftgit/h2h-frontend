import { useEffect, useRef, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import LoadingPopup from "../../../component/ui/loading.component";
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

const CollateralData: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    setLoading(false)
  }, []);

  return (
    <div>
      <LoadingPopup open={loading} />
      <Layout header="การจัดการ Master Data | ข้อมูลหลักประกัน">
        {!loading && (
          <>
            <div className="space-y-8">
              {/* finished */}
              <Panel header="ประเภทหลักประกัน">
                <AssetTypeMaster />
              </Panel>

              {/* finished */}
              <Panel header="ประเภทบัญชีเงินฝาก***">
                <DepositAccountType />
              </Panel>

              {/* finished */}
              <Panel header="ประเภทลัญชีพันธุ์ไม้">
                <TreeTypeMaster />
              </Panel>

              {/* finished */}
              <Panel header="ประเภทบัญชีสินค้าคงคลัง">
                <InventoryGoodsTypeMaster />
              </Panel>

              {/* finished */}
              <Panel header="หน่วยนับสินค้าคงคลัง">
                <InventoryGoodsUnitMaster />
              </Panel>

              {/* don't have */}
              <Panel header="ประเภทสินค้าการเช่า">
               <RentalTypeMaster />
              </Panel>

              {/* finished */}
              <Panel header="ประเภทรถ">
                <CarTypeMaster />
              </Panel>

              <Panel header="ประเภทสิ่งปลูกสร้าง"><PropertyBuildingTypeMaster /></Panel>

              {/* finished */}
              <Panel header="ประเภทสัตว์พาหนะ">
                <BeastOfBurdenTypeMaster />
              </Panel>

              {/* finished */}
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
