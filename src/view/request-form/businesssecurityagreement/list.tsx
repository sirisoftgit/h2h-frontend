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
  ICreditProps,
  IPersonInfo,
  IRegistrationGetEditResponse,
  IRegistrationPayload,
} from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useLoading } from "../../../component/ui/loading.component";
import { useDialog } from "../../../component/ui/dialog.component";
import { IAssetItem } from "../../../model/request-form/insuranceregistration/assetitem.model";
import { api } from "../../../service/http.service";

type Params = {
  mode?: string;
  id?: string;
};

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

  const [dbdData, setDbdData] = useState({}); //ผลการตอบกลับจาก DBD
  const [approvalData, setApprovalData] =
    useState<IRegistrationGetEditResponse>({}); //รายละเอียดสัญญาหลักประกันทางธุรกิจ
  const [guarantorData, setGuarantorData] = useState<IPersonInfo[]>([]); //ข้อมูลผู้ให้หลักประกัน
  const [debtorData, setDebtorData] = useState<IPersonInfo>({}); //ข้อมูลลูกหนี้
  const [creditData, setCreditData] = useState<ICreditProps>({}); //ข้อมูลสัญญาเงินกู้
  const [policyData, setPolicyData] = useState<IAssetItem>({}); // รายละเอียดหลักประกัน
  const [amountData, setAmountData] = useState({}); //จำนวนเงินที่ใช้เป็นหลักประกันทุนทรัพย์
  const [insuranceData, setInsuranceData] = useState({}); //ผู้ลงนาม

  const [status, setStatus] = useState<number>(); //doc status id 
  const [downloadUrl, setDownloadUrl] = useState<string>("");

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  useEffect(() => {
    showLoading();
    if (mode !== "add") {
      RequestFormService.getRegistrationById(Number(id))
        .then((res) => {
          setStatus(res.statusId)
          setApprovalData(res);
          setCreditData(res);
          setDebtorData(res.debtorInfo || {});
          setGuarantorData(
            res.collacteralOwnerInfos ||
            [
              //             {
              //             individualInfo: {
              //   firstNameTh: "test",
              //   lastNameTh: "test",
              //   identificationDocumentValue: "test",
              //             },
              // },{
              //             individualInfo: {
              //   firstNameTh: "test2",
              //   lastNameTh: "test2",
              //   identificationDocumentValue: "test2",
              //             },
              // }
            ]
          );
          setPolicyData(res.assetItem || {});
          hideLoading();

          if ((res.statusId ?? 0) >= 2) {
            showLoading()
            api.downloadFile("/api/registeration/pdf/" + id).then(newlink => {
              setDownloadUrl(newlink)
              hideLoading()
            }).catch(error => {
              console.error(error)
              hideLoading()
            })
          }
        })
        .catch((err) => {
          error({ title: err.error });
          hideLoading();
        });
    }
  }, [mode, id]);


  const { openConfirmDialog } = useDialog();
  const handleSave = (mode: string) => {
    openConfirmDialog({
      title: "ยืนยันการบันทึกสัญญาหลักประกัน",
      message: "ยืนยันการบันทึกร่างหลักประกันสัญญาใช่หรือไม่?",
      onConfirm: () => {
        showLoading();
        if (!mode) return;
        const payload: IRegistrationPayload = {
          request: {
            requestForm: {
              requestFormId:
                (approvalData as IRegistrationGetEditResponse)?.requestFormId ??
                0,
              branchId:
                (approvalData as IRegistrationGetEditResponse)?.branchId ?? 0,
              createDate: approvalData?.dateOfIssue ?? "",
              loanContractDate:
                (approvalData as IRegistrationGetEditResponse)
                  ?.loanContractDate ?? "",
              loanContractNumber:
                (approvalData as IRegistrationGetEditResponse)
                  ?.loanContractNumber ?? "",

              assetItem: policyData,

              debtorInfo: debtorData,
              collacteralOwnerInfo: guarantorData || [],
            },
          },
        };
        console.log("what is mode:", mode);
        if (mode === "draft") {
          console.log("payload:", payload);
          RequestFormService.putRegistrationMode(mode, payload)
            .then(() => {
              popupRef.current?.closePopup();
              success({ title: "บันทึกร่างข้อมูลสำเร็จ" });
              hideLoading();
              window.location.reload();
            })
            .catch((err) => {
              popupRef.current?.closePopup();
              error({ title: err.error });
              hideLoading();
            });
        } else if (mode === "save") {
          console.log("payload:", payload);
          RequestFormService.putRegistrationMode(mode, payload)
            .then(() => {
              popupRef.current?.closePopup();
              success({ title: "บันทึกข้อมูลสำเร็จ" });
              hideLoading();
              //window.location.reload();
            })
            .catch((err) => {
              popupRef.current?.closePopup();
              error({ title: err.error });
              hideLoading();
            });
        }
      },
      onClose: () => { },
    });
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
                value={guarantorData || []}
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
              assetChecked={policyData}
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
            <Amountinputform value={policyData} onChange={setAmountData} />
          </Panel>

          <Panel header="ผู้ลงนาม" defaultOpen={true}>
            <Insuranceform onChange={setInsuranceData} value={insuranceData} />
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
          {(((status ?? 0) >= 2) && ((status ?? 0) <= 3)) && <>
            <div className="w-[90px] h-[40px]">
              <a href={downloadUrl} target="_blank">
                <Button
                  text="ดูตัวอย่าง"
                  bgColor={`#B3E5FC`}
                  textColor="#1565C0"
                />
              </a>
            </div>
            <div className="w-[90px] h-[40px]">
              {((status ?? 0) < 3) ?
                <Button
                  text="ดาวน์โหลด"
                  bgColor={COLORS.BLACK[400]}
                  textColor="#ffffffff"
                  disabled={(status ?? 0) < 3}
                /> :
                <a href={downloadUrl} target="_blank" rel="noopener noreferrer" download={"สัญญาหลักประกันทางธุรกิจ"}>
                  <Button
                    text="ดาวน์โหลด"
                    bgColor={"#D7FFD8"}
                    textColor="#006064"
                  />
                </a>
              }
            </div>
            <div className="w-[90px] h-[40px]">
              {(status ?? 0) < 3 ?
                <Button
                  text="แนบไฟล์"
                  bgColor={COLORS.BLACK[400]}
                  textColor="#ffffffff"
                  disabled={(status ?? 0) < 3}
                /> :
                <Link to={"/request-form/fileattachment/" + id}>
                  <Button
                    text="แนบไฟล์"
                    bgColor={"#FFEBAC"}
                    textColor="#404040"
                  />
                </Link>
              }
            </div>
            <div className="w-[90px] h-[40px]">
              <Button
                text="บันทึกร่าง"
                bgColor="#ffe0b2"
                textColor="#f17e1c"
                onClick={() => handleSave("draft")}
              />
            </div>

            <div className="w-[90px] h-[40px]">
              <Button
                text="บันทึก"
                bgColor={`${COLORS.GREEN[600]}`}
                textColor="#ffffff"
                onClick={() => handleSave("save")}
              />
            </div>
          </>}
        </div>
      </>
    </Layout>
  );
};

export default InsuranceregistrationPage;
