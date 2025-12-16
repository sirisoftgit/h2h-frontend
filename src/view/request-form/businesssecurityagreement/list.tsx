import { useState, useRef, useEffect } from "react";

import { Link, useParams } from "react-router-dom";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { DBDresponseform } from "./dbdresponseform";
import { Approvalrequestform } from "./approvalrequestform";
import PersonalGuarantorForm from "./personalhguarantorform";
import CorporateGuarantorForm from "./corporateguarantorform";
import PersonalDebtorForm from "./personaldebtorForm";
import CorporateDebtorForm from "./corporatedebtorform";
import { Customercreditform } from "./customercreditform";
import { Policydetailsform } from "./policydetailsform";
import { Amountinputform } from "./amountInputform";
import { Insuranceform } from "./insuranceform";
import { Button } from "../../../component/ui/button.component";
import { COLORS } from "../../../const/color.const";
import RequestFormService from "../../../service/requestform.service";
import {
  IRegistrationGetEditResponse,
  IRegistrationPayload,
} from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useLoading } from "../../../component/ui/loading.component";

type Params = {
  mode?: string;
  id?: string;
};
interface ICreditData {
  loanContractDate?: string;
  loanContractNumber?: string;
  requestFormId?: number;
  branchId?: number;
}

const InsuranceregistrationPage: React.FC = () => {
  const { mode, id } = useParams<Params>();
  const [guarantorType, setGuarantorType] = useState<"personal" | "corporate">(
    "personal"
  );
  const [debtorType, setDebtorType] = useState<"personal" | "corporate">(
    "personal"
  );

  const [popupMode, setPopupMode] = useState("");
  const popupRef = useRef<IPopupRef>(null);

  const [dbdData, setDbdData] = useState({});
  const [approvalData, setApprovalData] =
    useState<IRegistrationGetEditResponse | null>(null);
  const [guarantorData, setGuarantorData] = useState({});
  const [debtorData, setDebtorData] = useState({});
  const [creditData, setCreditData] = useState<ICreditData | {}>({});
  const [policyData, setPolicyData] = useState({});
  const [amountData, setAmountData] = useState({});
  const [insuranceData, setInsuranceData] = useState({});

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  useEffect(() => {
    showLoading();
    if (mode !== "add") {
      RequestFormService.getRegistrationById(Number(id))
        .then((res) => {
          setApprovalData(res);
          setCreditData(res);
          setDebtorData(res.debtorInfo);
          setGuarantorData(res.collacteralOwnerInfo);
          setPolicyData(res.assetItem);
          hideLoading();
        })
        .catch((err) => {
          error({ title: err.error });
          hideLoading();
        });
    }
  }, [mode, id]);

  const handleDraftConfirm = (mode: string) => {
    setPopupMode(mode);
    popupRef.current?.openPopup();
  };

  const handleSaveConfirm = (mode: string) => {
    setPopupMode(mode);
    popupRef.current?.openPopup();
  };

  const handleSave = () => {
    console.log("save: ", policyData);
    if (!popupMode) return;

    if (popupMode === "draft") {
      const payload: IRegistrationPayload = {
        request: {
          requestForm: {
            requestFormId: (creditData as ICreditData)?.requestFormId ?? 0,
            branchId: (creditData as ICreditData)?.branchId ?? 0,
            createDate: approvalData?.createDate ?? "",
            loanContractDate:
              (creditData as ICreditData)?.loanContractDate ?? "",
            loanContractNumber:
              (creditData as ICreditData)?.loanContractNumber ?? "",

            assetItem: policyData,

            debtorInfo: debtorData,
            collacteralOwnerInfo: guarantorData,
          },
        },
      };

      console.log("payload:", payload);
      showLoading();
      RequestFormService.putRegistrationMode(popupMode, payload)
        .then(() => {
          popupRef.current?.closePopup();
          success({ title: "บันทึกร่างข้อมูลสำเร็จ" });
          hideLoading();
        })
        .catch((err) => {
          popupRef.current?.closePopup();
          error({ title: err.error });
          hideLoading();
        });
    } else if (popupMode === "edit") {
      const payload = {
        dbd: dbdData,
        approval: approvalData,
        guarantor: guarantorData,
        debtor: debtorData,
        credit: creditData,
        amount: amountData,
        insurance: insuranceData,
      };

      console.log("Payload: ", payload);
    }

    popupRef.current?.closePopup();
  };
  console.log(mode);

  return (
    <Layout header="สัญญาหลักประกันทางธุรกิจ">
      <>
        <div className="space-y-8 mt-8 px-4">
          <Panel header="ผลการตอบกลับจาก DBD" defaultOpen={true}>
            <DBDresponseform onChange={setDbdData} />
          </Panel>

          <Panel header="รายละเอียดสัญญาหลักประกันทางธุรกิจ" defaultOpen={true}>
            <Approvalrequestform
              onChange={setApprovalData}
              value={approvalData}
              mode={mode}
            />
          </Panel>

          {/* ---------------- ผู้ให้หลักประกัน ---------------- */}
          <Panel header="ข้อมูลผู้ให้หลักประกัน" defaultOpen={true}>
            {guarantorType === "personal" ? (
              <PersonalGuarantorForm
                onChange={setGuarantorData}
                value={guarantorData}
                mode={mode}
              />
            ) : (
              <CorporateGuarantorForm />
            )}
          </Panel>

          {/* ---------------- ลูกหนี้ ---------------- */}
          <Panel header="ข้อมูลลูกหนี้" defaultOpen={true}>
            {debtorType === "personal" ? (
              <PersonalDebtorForm
                onChange={setDebtorData}
                value={debtorData}
                mode={mode}
              />
            ) : (
              <CorporateDebtorForm />
            )}
          </Panel>

          <Panel header="ข้อมูลสัญญาเงินกู้" defaultOpen={true}>
            <Customercreditform
              onChange={setCreditData}
              value={creditData}
              mode={mode}
            />
          </Panel>

          <Panel header="รายละเอียดหลักประกัน" defaultOpen={true}>
            <Policydetailsform value={policyData} onChange={setPolicyData} />
          </Panel>

          <Panel
            header="จำนวนเงินที่ใช้เป็นหลักประกันทุนทรัพย์"
            defaultOpen={true}
          >
            <Amountinputform onChange={setAmountData} />
          </Panel>

          <Panel header="ผู้ลงนาม" defaultOpen={true}>
            <Insuranceform onChange={setInsuranceData} />
          </Panel>
        </div>

        {/* ปุ่มด้านล่าง */}
        <div className="flex justify-end gap-3 mt-8 px-4">
          <div className="w-[90px] h-[40px]">
            <Link to={"/request-form"}>
              <Button
                text="ย้อนกลับ"
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="#ffffffff"
                className="w-[140px] h-[34px]"
              />
            </Link>
          </div>
          <div className="w-[90px] h-[40px]">
            <Button
              text="ดูตัวอย่าง"
              bgColor={`${COLORS.BLUE[300]}`}
              textColor="#1565c0"
            />
          </div>
          <div className="w-[90px] h-[40px]">
            <Button
              text="ดาวน์โหลด"
              bgColor={`${COLORS.BLACK[400]}`}
              textColor="#ffffffff"
            />
          </div>
          <div className="w-[90px] h-[40px]">
            <Button
              text="แบบฟอร์ม"
              bgColor={`${COLORS.BLACK[400]}`}
              textColor="#ffffffff"
            />
          </div>
          <div className="w-[90px] h-[40px]">
            <Button
              text="บันทึกร่าง"
              bgColor="#ffe0b2"
              textColor="#f17e1c"
              onClick={() => handleDraftConfirm("draft")}
            />
          </div>

          <div className="w-[90px] h-[40px]">
            <Button
              text="บันทึก"
              bgColor={`${COLORS.GREEN[600]}`}
              textColor="#ffffff"
              onClick={() => handleSaveConfirm("edit")}
            />
          </div>
        </div>

        <PopupDialog ref={popupRef} header="ยืนยันการบันทึกสัญญาหลักประกัน">
          <div className="flex mt-3 space-x-4 mx-8">
            {popupMode === "draft" ? (
              <p>ยืนยันการบันทึกร่างหลักประกันสัญญาใช่หรือไม่</p>
            ) : (
              <p>ยืนยันการบันทึกหลักประกันสัญญาใช่หรือไม่</p>
            )}
          </div>
          <div className="flex mt-6 space-x-4 mx-8 mb-4">
            <div className="ml-auto flex space-x-4">
              <Button
                text="ยกเลิก"
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="white"
                className="p-[12px] text-[16px]"
                onClick={() => popupRef.current?.closePopup()}
              />
              <Button
                text="บันทึก"
                className="p-[12px] text-[16px]  min-w-[100px]"
                onClick={handleSave}
              />
            </div>
          </div>
        </PopupDialog>
      </>
    </Layout>
  );
};

export default InsuranceregistrationPage;
