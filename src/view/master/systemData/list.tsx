import { useEffect, useRef, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";

import { HolidayMaster } from "./holidaymaster.component";
import { DebtControlMaster } from "./debtcontrolmaster.component";
import { DebtDescriptionMaster } from "./debtdescription.component";
import { PayerInfoMaster } from "./payerinfo.component";
import { BaacProvinceMaster } from "./baacprovincemaster.component";
import { BaacBranchMaster } from "./baacbranchmaster.component";
import { BaacRegionMaster } from "./baacregionmaster.component";

const ManageDataMaster = () => {
  const [loading, setLoading] = useState(true);
  const popupRefUser = useRef<IPopupRef>(null);

  useEffect(() => {
    setLoading(false);
  }, []);

  return (
    <div>
      <Layout header="การจัดการ Master Data | ข้อมูลระบบ">
        {!loading && (
          <>
            <div className="space-y-8">
              <Panel header="ข้อมูลวันหยุดประจำปี">
                <HolidayMaster />
              </Panel>

              <Panel header="ข้อมูลเหตุบังคับหลักประกัน">
                <DebtControlMaster />
              </Panel>

              <Panel header="ข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ***">
                <DebtDescriptionMaster />
              </Panel>

              {/* <Panel header="ข้อมูลในใบเสร็จรับเงิน">
                <PayerInfoMaster />
              </Panel> */}

              <Panel header="ข้อมูล ฝสข., สนจ., และ สาขา">
                <BaacRegionMaster />
                <h3 className="text-[16px] font-bold p-4 mt-7">ข้อมูล สนจ.</h3>
                <BaacProvinceMaster />
                <h3 className="text-[16px] font-bold p-4 mt-7">ข้อมูล สาขา</h3>
                <BaacBranchMaster />
              </Panel>
            </div>
          </>
        )}
      </Layout>
    </div>
  );
};

export default ManageDataMaster;
