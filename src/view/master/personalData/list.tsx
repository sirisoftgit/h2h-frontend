import { useEffect, useState } from "react";

import Layout from "../../../component/ui/layout.component";
import LoadingPopup from "../../../component/ui/loading.component";
import Panel from "../../../component/ui/panel.component";
import { PrefixMaster } from "./prefixmaster.component";
import { IdentificationDocumentType } from "./identificationdocumenttype.component";

const PersonalData: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
    // const timer = setTimeout(() => {
    //   setLoading(false);
    // }, 0);
  }, []);
  return (
    <div>
      <LoadingPopup open={loading} />
      <Layout header="การจัดการ Master Data | ข้อมูลบุคคลธรรมดา">
        {!loading && (
          <>
            <div className="space-y-8">
              <Panel header="คำนำหน้าชื่อ">
                <PrefixMaster />
              </Panel>

              <Panel header="ประเภทเอกสารยืนยันตัวตน***">
                <IdentificationDocumentType />
              </Panel>
            </div>
          </>
        )}
      </Layout>
    </div>
  );
};

export default PersonalData;
