import { useEffect, useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import InputText from "../../component/ui/inputtext.component";
import InputDropdown from "../../component/ui/inputdropdown.component";

export const Insuranceform: React.FC = () => {
    return (
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 mx-3">
              <BaseForm  label="ชื่อผู้รับหลักประกัน">
        <div className="w-full">
          <InputDropdown options={[{ label: "ระบุชื่อผู้รับหลักประกัน", value: "6.295" }]} />
        </div>
      </BaseForm>
        <BaseForm label="ตำแหน่งผู้รับหลักประกัน">
          <div className="w-full">
            <InputText
              placeholder="ไม่ระบุ"
              value={""}
              maxLength={11}
              disabled={true}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>
         <BaseForm label="ชื่อพยามและผู้รับรอง (1)">
        <div className="w-full">
          <InputDropdown options={[{ label: "ระบุชื่อพยานและผู้รับรอง", value: "6.295" }]} />
        </div>
      </BaseForm>
      <BaseForm label="ชื่อพยานและผู้รับรอง (2)">
          <div className="w-full">
            <InputText
              placeholder="นางสาว สราวลี นันทภักดิ์"
              value={""}
              maxLength={11}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>
         </div>
    )

}