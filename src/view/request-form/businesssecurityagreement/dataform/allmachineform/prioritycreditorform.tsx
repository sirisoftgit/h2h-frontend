"use client";

import React from "react";
import BaseForm from "../../../../../component/ui/baseform.component";
import SingleRadio from "../../../../../component/ui/radiobutton.component";

import { CreditorPersonForm } from "./creditorpersonform";
import { CreditorJuristicForm } from "./creditorjuristicform";

export const PriorityCreditorForm: React.FC = () => {
  const [creditorType, setCreditorType] = React.useState<"PERSON" | "JURISTIC">(
    "PERSON"
  );

  return (
    <>
      <div className="w-[calc(100%-8px)]">
        <BaseForm label="ประเภทเจ้าหนี้บุริมสิทธิ">
          <div className="flex gap-6 pl-2 pt-1">
            <SingleRadio
              id="person"
              value="PERSON"
              label="บุคคลธรรมดา"
              selectedValue={creditorType}
              onChange={(e) =>
                setCreditorType(e.target.value as "PERSON" | "JURISTIC")
              }
            />
            <SingleRadio
              id="juristic"
              value="JURISTIC"
              label="นิติบุคคล"
              selectedValue={creditorType}
              onChange={(e) =>
                setCreditorType(e.target.value as "PERSON" | "JURISTIC")
              }
            />
          </div>
        </BaseForm>
      </div>
      {creditorType === "PERSON" && <CreditorPersonForm />}
      {creditorType === "JURISTIC" && <CreditorJuristicForm />}{" "}
    </>
  );
};
