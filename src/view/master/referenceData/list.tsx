import { useEffect, useState } from "react";

import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import { MachineDocumentTypeMaster } from "./machinedocumenttypemaster.component";
import { PropertyDocumentTypeMaster } from "./propertydocumenttypemaster.componenet";
import { AircraftDocumentTypeMaster } from "./aircraftdocumenttypemaster.component";
import { CarDocumentTypeMaster } from "./cardocumenttypemaster.component";
import { ShipDocumentTypeMaster } from "./shipdocumenttypemaster.component";
import { RentalAssetTypeMaster } from "../collateralData/rentalassettypemaster.component";
import { ClaimSpecificDebtorMaster } from "./claimspecificdebtormaster.component";
import { TitleDeedTypeMaster } from "./titledeedtypemaster.component";

const ReferenceData: React.FC = () => {
  const [accessItem, setAccessItem] = useState<number[]>([]);

  useEffect(() => {
    const accessibleItem = localStorage.getItem("accessItem");
    const accessibleItemArray: number[] = JSON.parse(accessibleItem ?? "[]");
    setAccessItem(accessibleItemArray);
  }, [])
  return (
    <div>
      <Layout header="ข้อมูลประเภทเอกสารอ้างอิง">
        <>
          <div className="space-y-8">
            {accessItem.includes(25) &&
              <Panel header="ข้อมูลประเภทเอกสารสิทธิที่ดิน">
                <TitleDeedTypeMaster />
              </Panel>
            }
            {accessItem.includes(26) &&
              <Panel header="ข้อมูลประเภทเอกสารสิทธิเรียกร้อง">
                <ClaimSpecificDebtorMaster />
              </Panel>
            }
            {accessItem.includes(28) &&
              <Panel header="ข้อมูลประเภทเอกสารอ้างอิงเรือ">
                <ShipDocumentTypeMaster />
              </Panel>
            }
            {accessItem.includes(29) &&
              <Panel header="ข้อมูลประเภทเอกสารอ้างอิงรถยนต์">
                <CarDocumentTypeMaster />
              </Panel>
            }
            {accessItem.includes(30) &&
              <Panel header="ข้อมูลประเภทเอกสารอ้างอิงเครื่องบิน">
                <AircraftDocumentTypeMaster />
              </Panel>
            }
            {accessItem.includes(31) &&
              <Panel header="ข้อมูลประเภทเอกสารอ้างอิงอสังหาริมทรัพย์">
                <PropertyDocumentTypeMaster />
              </Panel>
            }
            {accessItem.includes(32) &&
              <Panel header="ข้อมูลประเภทเอกสารอ้างอิงเครื่องจักร">
                <MachineDocumentTypeMaster />
              </Panel>
            }
            {/* <Panel header="ข้อมูลประเภทเอกสารสิทธิการเช่า">
              <RentalAssetTypeMaster />
            </Panel> */}
          </div>
        </>
      </Layout>
    </div>
  );
};

export default ReferenceData;
