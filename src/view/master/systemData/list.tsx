import { useEffect, useRef, useState } from "react";
import LoadingPopup from "../../../component/ui/loading.component";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";

import { HolidayMaster } from "./holidaymaster.component";
import { DebtControlMaster } from "./debtcontrolmaster.component";
import { DebtDescriptionMaster } from "./debtdescription.component copy";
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
      <LoadingPopup open={loading} />
      <Layout header="การจัดการ Master Data | ข้อมูลระบบ">
        {!loading && (
          <>
            <div className="space-y-8">
              <Panel header="ข้อมูลวันหยุดประจำปี">
                <HolidayMaster />
              </Panel>

              <Panel header="ข้อมูลเหตุบังคับคดี">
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
                <BaacProvinceMaster />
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
