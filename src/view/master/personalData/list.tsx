import { useEffect, useState } from "react";

import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import { PrefixMaster } from "./prefixmaster.component";
import { IdentificationDocumentType } from "./identificationdocumenttype.component";

const PersonalData: React.FC = () => {
  const [accessItem, setAccessItem] = useState<number[]>([]);

  useEffect(() => {
    const accessibleItem = localStorage.getItem("accessItem");
    const accessibleItemArray: number[] = JSON.parse(accessibleItem ?? "[]");
    setAccessItem(accessibleItemArray);
  }, [])

  return (
    <div>
      <Layout header="ข้อมูลบุคคลธรรมดา">
        <>
          <div className="space-y-8">
            {accessItem.includes(12) &&
              <Panel header="ข้อมูลคำนำหน้าชื่อ">
                <PrefixMaster />
              </Panel>
            }
            {accessItem.includes(13) &&
              <Panel header="ข้อมูลประเภทเอกสารยืนยันตัวตน">
                <IdentificationDocumentType />
              </Panel>
            }
          </div>
        </>
      </Layout>
    </div>
  );
};

export default PersonalData;
