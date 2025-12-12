import { useState } from "react";
import SingleRadio from "../../../../../component/ui/radiobutton.component";
import BaseForm from "../../../../../component/ui/baseform.component";
import { IndividualForm } from "./individualform";
import { JuristicForm } from "./juristicform";

interface IClaimRightsRadioProps {
  check: boolean;
}
export const ClaimRightsRadio: React.FC<IClaimRightsRadioProps> = ({
  check,
}) => {
  const [selectedType, setSelectedType] = useState<string>("บุคคลธรรมดา");
  return (
    <>
      {!check ? (
        <>
          <div className="w-[calc(100%-8px)]">
            <BaseForm label="ประเภทลูกหนี้แห่งสิทธิ/ลูกหนี้การค้า">
              <div className="flex">
                <SingleRadio
                  label="บุคคลธรรมดา"
                  value="บุคคลธรรมดา"
                  selectedValue={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                />

                <SingleRadio
                  label="นิติบุคคล"
                  value="นิติบุคคล"
                  selectedValue={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                />
              </div>
            </BaseForm>
          </div>
          {selectedType === "บุคคลธรรมดา" && <IndividualForm />}

          {selectedType === "นิติบุคคล" && <JuristicForm />}
        </>
      ) : null}
    </>
  );
};
