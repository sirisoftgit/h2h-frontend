import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import { Button } from "../../../component/ui/button.component";
import DataTable from "../../../component/ui/datatable.component";
import DatePickerComponent from "../../../component/ui/datepicker.component";
import InputText from "../../../component/ui/inputtext.component";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { JuristicType } from "./juristictypemaster.component";
import { CbsCustomerType } from "./cbscustomertypemaster.component";
import { CustomerJuristicMapping } from "./customerjuristictypemapping.component";

const CorporationData: React.FC = () => {
  const [accessItem, setAccessItem] = useState<number[]>([]);

  useEffect(() => {
    const accessibleItem = localStorage.getItem("accessItem");
    const accessibleItemArray: number[] = JSON.parse(accessibleItem ?? "[]");
    setAccessItem(accessibleItemArray);
  }, [])
  return (
    <div>
      <Layout header="ข้อมูลประเภทนิติบุคคล">
        <>
          <div className="space-y-8">
            {accessItem.includes(14) &&
              <Panel header="ข้อมูลประเภทนิติบุคคล (DBD)">
                <JuristicType />
              </Panel>
            }
            {accessItem.includes(14) &&
              <Panel header="ข้อมูลประเภทนิติบุคคล (CBS)">
                <CbsCustomerType />
              </Panel>
            }
            {accessItem.includes(14) &&
              <Panel header="ข้อมูลประเภทนิติบุคคล (Mapping)">
                <CustomerJuristicMapping />
              </Panel>
            }
          </div>
        </>
      </Layout>
    </div>
  );
};

export default CorporationData;
