import { useEffect, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import MasterService from "../../../service/master.service";
import { CountryMaster } from "./countrymaster.component";
import { ProvinceMaster } from "./provincemaster.component";
import { DistrictMaster } from "./districtmaster.component";
import { SubDistrictMaster } from "./subdistrictmaster.component";

interface IFormData {}
const AddressData: React.FC = () => {
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState<IFormData>({});

  useEffect(() => {
    MasterService.getAssetTypeMaster({
      page: 0,
      size: 0
    })
      .then((res) => {
        console.log(res);
        setFormData(res.data);
      })
      .catch((err) => {})
      .finally(() => {
        setLoading(false);
      });
  }, []);

  console.log(formData);
  return (
    <div>
      <Layout header="การจัดการ Master Data | ข้อมูลที่อยู่">
        {!loading && (
          <>
            <div className="space-y-8">
              <Panel header="ประเทศ">
                <CountryMaster />
              </Panel>

              <Panel header="จังหวัด">
                <ProvinceMaster />
              </Panel>

              <Panel header="อำเภอ/เขต">
                <DistrictMaster />
              </Panel>

              <Panel header="ตำบล/แขวง และรหัสไปรษณีย์ ***">
                <SubDistrictMaster/>
              </Panel>
            </div>
          </>
        )}
      </Layout>
    </div>
  );
};

export default AddressData;
