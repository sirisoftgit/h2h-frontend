import React from "react";

import { MachineWithRegister } from "./machinewithregister";
import { MachineNoRegister } from "./machinenoregister";
import BaseForm from "../../../../../component/ui/baseform.component";
import SingleRadio from "../../../../../component/ui/radiobutton.component";
import { IAssetItemMachine } from "../../../../../model/request-form/insuranceregistration/assetitem.model";

export interface IMachineProps {
  value?: IAssetItemMachine | null;
  onChange?: (data: IAssetItemMachine) => void;
}

export const MachineregistrationformUI: React.FC<IMachineProps> = ({
  value,
  onChange,
}) => {
  const [registerType, setRegisterType] = React.useState<"YES" | "NO">("YES");

  return (
    <div className="w-full">
      <div className="flex gap-4 mx-8 flex-wrap">
        <div className="w-[calc(100%-8px)]">
          <BaseForm label="ประเภทการจดทะเบียน" required>
            <div className="flex">
              <SingleRadio
                id="hasRegister"
                value="YES"
                label="มีทะเบียน"
                selectedValue={registerType}
                onChange={(e) => setRegisterType(e.target.value as "YES")}
              />
              <SingleRadio
                id="noRegister"
                value="NO"
                label="ไม่มีทะเบียน"
                selectedValue={registerType}
                onChange={(e) => setRegisterType(e.target.value as "NO")}
              />
            </div>
          </BaseForm>
        </div>

        {registerType === "YES" && (
          <MachineWithRegister value={value} onChange={onChange} />
        )}

        {registerType === "NO" && (
          <MachineNoRegister value={value} onChange={onChange} />
        )}
      </div>
    </div>
  );
};
