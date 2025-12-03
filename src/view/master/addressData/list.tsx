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
  return (
    <div>
      <Layout header="ข้อมูลที่อยู่">
          <>
            <div className="space-y-8">
              <Panel header="ข้อมูลจังหวัด">
                <ProvinceMaster />
              </Panel>

              <Panel header="ข้อมูลอำเภอ/เขต">
                <DistrictMaster />
              </Panel>

              <Panel header="ข้อมูลตำบล/แขวงและรหัสไปรษณีย์">
                <SubDistrictMaster />
              </Panel>

              <Panel header="ข้อมูลประเทศ">
                <CountryMaster />
              </Panel>
            </div>
          </>
      </Layout>
    </div>
  );
};

export default AddressData;
