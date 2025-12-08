import { useEffect, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";

import { HolidayMaster } from "./holidaymaster.component";
import { DebtControlMaster } from "./debtcontrolmaster.component";
import { DebtDescriptionMaster } from "./debtdescription.component";
import { BaacProvinceMaster } from "./baacprovincemaster.component";
import { BaacBranchMaster } from "./baacbranchmaster.component";
import { BaacRegionMaster } from "./baacregionmaster.component";

const ManageDataMaster = () => {
  const [accessItem, setAccessItem] = useState<number[]>([]);

  useEffect(() => {
    const accessibleItem = localStorage.getItem("accessItem");
    const accessibleItemArray: number[] = JSON.parse(accessibleItem ?? "[]");
    setAccessItem(accessibleItemArray);
  }, [])

  return (
    <div>
      <Layout header="ข้อมูลระบบ">
        <>
          <div className="space-y-8">
            {accessItem.includes(3) &&
              <Panel header="ข้อมูลวันหยุดประจำปี">
                <HolidayMaster />
              </Panel>
            }

            {accessItem.includes(4) &&
              <Panel header="ข้อมูลเหตุบังคับหลักประกัน">
                <DebtControlMaster />
              </Panel>
            }

            {accessItem.includes(5) &&
              <Panel header="ข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ">
              <DebtDescriptionMaster />
            </Panel>
            }

            {accessItem.includes(7) &&
              <Panel header="ข้อมูล ฝสข., สนจ., และ สาขา">
                <BaacRegionMaster />
                <h3 className="text-[16px] font-bold p-4 mt-7">ข้อมูล สนจ.</h3>
                <BaacProvinceMaster />
                <h3 className="text-[16px] font-bold p-4 mt-7">ข้อมูล สาขา</h3>
                <BaacBranchMaster />
              </Panel>
            }
          </div>
        </>
      </Layout>
    </div>
  );
};

export default ManageDataMaster;
