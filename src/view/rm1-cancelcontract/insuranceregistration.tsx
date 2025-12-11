import { useEffect, useState, useRef } from "react";
import Layout from "../../component/ui/layout.component";
import Panel from "../../component/ui/panel.component";
import PopupDialog, { IPopupRef } from "../../component/ui/popupdialog.component";
import { DBDresponseform } from "../rm1-cancelcontract/dbdresponseform";
import { Approvalrequestform } from "../rm1-cancelcontract/approvalrequestform";
import { Customercreditform } from "../rm1-cancelcontract/customercreditform";
import { Policydetailsform } from "../rm1-cancelcontract/policydetailsform";
import { Amountinputform } from "../rm1-cancelcontract/amountInputform";
import { Insuranceform } from "../rm1-cancelcontract/insuranceform";
import { Button } from "../../component/ui/button.component";

import PersonalGuarantorForm from "../rm1-cancelcontract/personalhguarantorform";
import CorporateGuarantorForm from "../rm1-cancelcontract/corporateguarantorform";
import PersonalDebtorForm from "../rm1-cancelcontract/personaldebtorForm";
import CorporateDebtorForm from "../rm1-cancelcontract/corporatedebtorform";

const InsuranceregistrationPage: React.FC = () => {
  
  const [guarantorType, setGuarantorType] = useState<"personal"|"corporate">("personal");
  const [debtorType, setDebtorType] = useState<"personal"|"corporate">("personal");

  const popupRef = useRef<IPopupRef>(null);

  return (
    <Layout header="สัญญาหลักประกันทางธุรกิจ">
      <>
        <div className="space-y-8 mt-8 px-4">

          <Panel header="ผลการตอบกลับจาก DBD">
            <DBDresponseform />
          </Panel>

          <Panel header="รายละเอียดสัญญาหลักประกันทางธุรกิจ">
            <Approvalrequestform />
         
          </Panel>

          {/* ---------------- ผู้ให้หลักประกัน ---------------- */}
          <Panel header="ข้อมูลผู้ให้หลักประกัน">
            {guarantorType === "personal" ? (
              <PersonalGuarantorForm />
            ) : (
              <CorporateGuarantorForm />
            )}
          </Panel>

          {/* ---------------- ลูกหนี้ ---------------- */}
          <Panel header="ข้อมูลลูกหนี้">
            {debtorType === "personal" ? (
              <PersonalDebtorForm />
            ) : (
              <CorporateDebtorForm />
            )}
          </Panel>

          <Panel header="ข้อมูลสัญญาเงินกู้">
            <Customercreditform />
          </Panel>

          <Panel header="รายละเอียดหลักประกัน">
            <Policydetailsform />
          </Panel>

          <Panel header="จำนวนเงินที่ใช้เป็นหลักประกันทุนทรัพย์">
            <Amountinputform />
          </Panel>

          <Panel header="ผู้ลงนาม">
            <Insuranceform />
          </Panel>
        </div>

        {/* ปุ่มด้านล่าง */}
        <div className="flex items-center justify-end gap-3 mt-8 flex-nowrap">
          <div className="w-[140px] h-[55px]"> 
            <Button text="ย้อนกลับ" bgColor="#e0e0e0" textColor="#757575" />
          </div>
          <div className="w-[140px] h-[55px]">
            <Button text="ดูตัวอย่าง" bgColor="#b3e5fc" textColor="#1565c0" />
          </div>
          <div className="w-[140px] h-[55px]">
            <Button text="ดาวน์โหลด" bgColor="#e0e0e0" textColor="#757575" />
          </div>
          <div className="w-[140px] h-[55px]">
            <Button text="แบบฟอร์ม" bgColor="#e0e0e0" textColor="#757575" />
          </div>
          <div className="w-[140px] h-[55px]">
            <Button text="บันทึกร่าง" bgColor="#ffe0b2" textColor="#f17e1c" />
          </div>

        
          <div className="w-[140px] h-[55px]">
            <Button 
              text="บันทึก" 
              bgColor="#4caf50" 
              textColor="#ffffff" 
              onClick={() => popupRef.current?.openPopup()}
            />
          </div>
        </div>

        <PopupDialog 
          ref={popupRef}
          header="ยืนยันการบันทึกสัญญาหลักประกัน"
        >
          <div className="p-6 text-center">
            ต้องการบันทึกข้อมูลใช่หรือไม่?
          </div>
          <div className="flex justify-end gap-3 mt-6">
             <div className="w-[120px] h-[35px]">
                    <Button 
                        text="ยกเลิก" 
                        bgColor="#e0e0e0" 
                        textColor="#757575" 
                    />
                </div>
                     <div className="w-[120px] h-[35px]">
                    <Button 
                        text="บันทึก" 
                        bgColor="#4CAF50" 
                        textColor="#FFFFFF" 
                    />
          </div>
          </div>
        </PopupDialog>

      </>
    </Layout>
  );
};

export default InsuranceregistrationPage;
