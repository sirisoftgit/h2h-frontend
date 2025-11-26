import { useEffect, useRef, useState } from "react";

import Layout from "../../../component/ui/layout.component";
import LoadingPopup from "../../../component/ui/loading.component";
import Panel from "../../../component/ui/panel.component";
import { IPopupRef } from "../../../component/ui/popupdialog.component";
import { MachineDocumentTypeMaster } from "./machinedocumenttypemaster.component";
import { PropertyDocumentTypeMaster } from "./propertydocumenttypemaster.componenet";
import { AircraftDocumentTypeMaster } from "./aircraftdocumenttypemaster.component";
import { CarDocumentTypeMaster } from "./cardocumenttypemaster.component";
import { ShipDocumentTypeMaster } from "./shipdocumenttypemaster.component";
import { RentalAssetTypeMaster } from "./rentalassettypemaster.component";
import { ContractTypeMaster } from "./contracttypemaster.component";
import { TitleDeedTypeMaster } from "./titledeedtypemaster.component";


const ReferenceData: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 0);
  }, []);
  return (
    <div>
      <LoadingPopup open={loading} />
      <Layout header="การจัดการ Master Data | ประเภทเอกสารสิทธิ">
        {!loading && (
          <>
            <div className="space-y-8">
              <Panel header="ประเภทเอกสารสิทธิที่ดิน">
             <TitleDeedTypeMaster />
              </Panel>

              <Panel header="ประเภทเอกสารสิทธิเรียกร้อง">
                <ContractTypeMaster />
              </Panel>

              <Panel header="ประเภทเอกสารสิทธิการเช่า">
                <RentalAssetTypeMaster />
              </Panel>

              <Panel header="ประเภทเอกสารอ้างอิงเรือ">
                <ShipDocumentTypeMaster />
              </Panel>

              <Panel header="ประเภทเอกสารอ้างอิงรถ">
                <CarDocumentTypeMaster />
              </Panel>

              <Panel header="ประเภทเอกสารอ้างอิงเครื่องบิน">
                <AircraftDocumentTypeMaster />
              </Panel>

              {/* api failed */}
              <Panel header="ประเภทเอกสารอ้างอิงอสังหาริมทรัพย์">
                <PropertyDocumentTypeMaster />
              </Panel>

              {/* finished */}
              <Panel header="ประเภทเอกสารอ้างอิงเครื่องจักร">
                <MachineDocumentTypeMaster />
              </Panel>
            </div>
          </>
        )}
      </Layout>
    </div>
  );
};

export default ReferenceData;
