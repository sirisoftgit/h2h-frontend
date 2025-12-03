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
  useEffect(() => { }, []);
  return (
    <div>
      <Layout header="ข้อมูลประเภทเอกสารอ้างอิง">
        <>
          <div className="space-y-8">
            <Panel header="ข้อมูลประเภทเอกสารสิทธิที่ดิน">
              <TitleDeedTypeMaster />
            </Panel>

            <Panel header="ข้อมูลประเภทเอกสารสิทธิเรียกร้อง">
              <ClaimSpecificDebtorMaster />
            </Panel>

            <Panel header="ข้อมูลประเภทเอกสารอ้างอิงเรือ">
              <ShipDocumentTypeMaster />
            </Panel>

            <Panel header="ข้อมูลประเภทเอกสารอ้างอิงรถ">
              <CarDocumentTypeMaster />
            </Panel>

            <Panel header="ข้อมูลประเภทเอกสารอ้างอิงเครื่องบิน">
              <AircraftDocumentTypeMaster />
            </Panel>

            {/* <Panel header="ข้อมูลประเภทเอกสารสิทธิการเช่า">
              <RentalAssetTypeMaster />
            </Panel> */}

            <Panel header="ข้อมูลประเภทเอกสารอ้างอิงอสังหาริมทรัพย์">
              <PropertyDocumentTypeMaster />
            </Panel>

            <Panel header="ข้อมูลประเภทเอกสารอ้างอิงเครื่องจักร">
              <MachineDocumentTypeMaster />
            </Panel>
          </div>
        </>
      </Layout>
    </div>
  );
};

export default ReferenceData;
