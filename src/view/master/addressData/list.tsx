import { useEffect, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import MasterService from "../../../service/master.service";
import { CountryMaster } from "./countrymaster.component";
import { ProvinceMaster } from "./provincemaster.component";
import { DistrictMaster } from "./districtmaster.component";
import { SubDistrictMaster } from "./subdistrictmaster.component";

interface IFormData { }
const AddressData: React.FC = () => {
  const [accessItem, setAccessItem] = useState<number[]>([]);

  useEffect(() => {
    const accessibleItem = localStorage.getItem("accessItem");
    const accessibleItemArray: number[] = JSON.parse(accessibleItem ?? "[]");
    setAccessItem(accessibleItemArray);
  }, [])

  return (
    <div>
      <Layout header="ข้อมูลที่อยู่">
        <>
          <div className="space-y-8">
            {accessItem.includes(10) &&
              <Panel header="ข้อมูลจังหวัด">
                <ProvinceMaster />
              </Panel>
            }
            {accessItem.includes(9) &&
              <Panel header="ข้อมูลอำเภอ/เขต">
                <DistrictMaster />
              </Panel>
            }
            {accessItem.includes(8) &&
              <Panel header="ข้อมูลตำบล/แขวงและรหัสไปรษณีย์">
                <SubDistrictMaster />
              </Panel>
            }
            {accessItem.includes(11) &&
              <Panel header="ข้อมูลประเทศ">
                <CountryMaster />
              </Panel>
            }
          </div>
        </>
      </Layout>
    </div>
  );
};

export default AddressData;
