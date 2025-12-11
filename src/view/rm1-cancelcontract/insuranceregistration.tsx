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
import { COLORS } from "../../const/color.const";

const InsuranceregistrationPage: React.FC = () => {
  
  const [guarantorType, setGuarantorType] = useState<"personal"|"corporate">("personal");
  const [debtorType, setDebtorType] = useState<"personal"|"corporate">("personal");

  const popupRef = useRef<IPopupRef>(null);

  return (
    <Layout header="สัญญาหลักประกันทางธุรกิจ">
      <>
        <div className="space-y-8 mt-8 px-4">

          <Panel header="ผลการตอบกลับจาก DBD" defaultOpen={true}>
            <DBDresponseform />
          </Panel>

          <Panel header="รายละเอียดสัญญาหลักประกันทางธุรกิจ" defaultOpen={true}>
            <Approvalrequestform />
         
          </Panel>

          {/* ---------------- ผู้ให้หลักประกัน ---------------- */}
          <Panel header="ข้อมูลผู้ให้หลักประกัน" defaultOpen={true}>
            {guarantorType === "personal" ? (
              <PersonalGuarantorForm />
            ) : (
              <CorporateGuarantorForm />
            )}
          </Panel>

          {/* ---------------- ลูกหนี้ ---------------- */}
          <Panel header="ข้อมูลลูกหนี้" defaultOpen={true}>
            {debtorType === "personal" ? (
              <PersonalDebtorForm />
            ) : (
              <CorporateDebtorForm />
            )}
          </Panel>

          <Panel header="ข้อมูลสัญญาเงินกู้" defaultOpen={true}>
            <Customercreditform />
          </Panel>

          <Panel header="รายละเอียดหลักประกัน" defaultOpen={true}>
            <Policydetailsform />
          </Panel>

          <Panel header="จำนวนเงินที่ใช้เป็นหลักประกันทุนทรัพย์" defaultOpen={true}>
            <Amountinputform />
          </Panel>

          <Panel header="ผู้ลงนาม" defaultOpen={true}>
            <Insuranceform />
          </Panel>
        </div>

        {/* ปุ่มด้านล่าง */}
        <div className="flex items-center justify-end gap-3 mt-8 flex-nowrap">
          <div className="w-[90px] h-[40px]"> 
            <Button text="ย้อนกลับ" bgColor={`${COLORS.BLACK[500]}`} textColor="#ffffffff"  className="w-[140px] h-[34px]"/>
          </div>
          <div className="w-[90px] h-[40px]">
            <Button text="ดูตัวอย่าง" bgColor={`${COLORS.BLUE[300]}`} textColor="#1565c0" />
          </div>
          <div className="w-[90px] h-[40px]">
            <Button text="ดาวน์โหลด" bgColor={`${COLORS.BLACK[400]}`} textColor="#ffffffff" />
          </div>
          <div className="w-[90px] h-[40px]">
            <Button text="แบบฟอร์ม" bgColor={`${COLORS.BLACK[400]}`} textColor="#ffffffff" />
          </div>
          <div className="w-[90px] h-[40px]">
            <Button text="บันทึกร่าง" bgColor={`${COLORS.YELLOWW[200]}`} textColor="#f17e1c" />
          </div>

        
          <div className="w-[90px] h-[40px]">
            <Button 
              text="บันทึก" 
              bgColor={`${COLORS.GREEN[600]}`}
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
