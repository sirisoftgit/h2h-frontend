import { useEffect, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import LoadingPopup from "../../../component/ui/loading.component";
import Panel from "../../../component/ui/panel.component";
import MasterService from "../../../service/master.service";
import { CountryMaster } from "./countrymaster.component";
import { ProvinceMaster } from "./provincemaster.component";
import { DistrictMaster } from "./districtmaster.component";

interface IFormData {}
const AddressData: React.FC = () => {
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState<IFormData>({});

  useEffect(() => {
    MasterService.getAssetTypeMaster()
      .then((res) => {
        console.log(res);
        setFormData(res);
      })
      .catch((err) => {})
      .finally(() => {
        setLoading(false);
      });
  }, []);

  console.log(formData);
  return (
    <div>
      <LoadingPopup open={loading} />
      <Layout header="การจัดการ Master Data | ข้อมูลที่อยู่">
        {!loading && (
          <>
            <div className="space-y-8">
              <Panel header="ตำบล/แขวง และรหัสไปรษณีย์ ***">???</Panel>

              <Panel header="อำเภอ/เขต">
                <DistrictMaster />
              </Panel>

              <Panel header="จังหวัด">
                <ProvinceMaster />
              </Panel>

              <Panel header="ประเทศ">
                <CountryMaster />
              </Panel>
            </div>
          </>
        )}
      </Layout>
    </div>
  );
};

export default AddressData;
