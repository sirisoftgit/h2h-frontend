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
  IinsuranceProps,
} from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useLoading } from "../../../component/ui/loading.component";
import { useDialog } from "../../../component/ui/dialog.component";
import { IAssetItem } from "../../../model/request-form/insuranceregistration/assetitem.model";
import { api } from "../../../service/http.service";

type Params = {
  id?: string;
};

const InsuranceregistrationPage: React.FC = () => {
  const { id } = useParams<Params>();

  const [assetId, setAssetId] = useState<number[]>([]);

  const [cbsLoanProductSubTypeId, setCbsLoanProductSubTypeId] = useState<number>();
  const [cbsLoanProductTypeId, setCbsLoanProductTypeId] = useState<number>();
  const [errorInputList, setErrorInputList] = useState<string[]>([])


  const [mode, setMode] = useState<"edit" | "view">("view");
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
  const [insuranceData, setInsuranceData] = useState<IinsuranceProps>({}); //ผู้ลงนาม
  const [submited, setSubmited] = useState<boolean>(false);
  const [status, setStatus] = useState<number>(); //doc status id 
  const [downloadUrl, setDownloadUrl] = useState<string>("");

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  useEffect(() => {
    showLoading();
    RequestFormService.getRegistrationById(Number(id))
      .then((res) => {
        setStatus(res.statusId)
        setApprovalData(res);
        setCreditData(res);
        setDebtorData(res.debtorInfo || {});
        setGuarantorData(
          res.collacteralOwnerInfos ||
          []
        );
        setInsuranceData({
          assignedRM1: res.assignedRM1,
          assignedRM2: res.assignedRM2,
          // payarn: ... (ถ้ามีใน res ก็ใส่)
        });
        setPolicyData(res.assetItem || {});
        setCbsLoanProductSubTypeId(res.cbsLoanProductSubTypeId)
        setCbsLoanProductTypeId(res.cbsLoanProductTypeId)
        setAssetId(res.assetItem?.assetTypeId || [])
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

  }, [mode, id]);


  const { openConfirmDialog } = useDialog();
  const handleSave = (saveMode: "save" | "draft" | "cancel") => {
    openConfirmDialog({
      title: saveMode === "save" ? "ยืนยันการบันทึกสัญญาหลักประกัน" :
        saveMode === "draft" ? "ยืนยันการบันทึกร่างสัญญาหลักประกัน" :
          "ยืนยันการยกเลิกบันทึกร่างสัญญาหลักประกัน",
      message: saveMode === "save" ? "ยืนยันการบันทึกสัญญาหลักประกันใช่หรือไม่ ?" :
        saveMode === "draft" ? "ยืนยันการบันทึกร่างสัญญาหลักประกันใช่หรือไม่ ?" :
          "ยืนยันการยกเลิกบันทึกร่างสัญญาหลักประกันใช่หรือไม่ ?",

      onConfirm: () => {
        showLoading();
        if (!saveMode) return;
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
        console.log("what is mode:", saveMode);
        if (saveMode === "draft" || saveMode === "cancel") {
          console.log("payload:", payload);
          RequestFormService.putRegistrationMode(saveMode, payload)
            .then(() => {
              popupRef.current?.closePopup();
              if (saveMode === "draft") success({ title: "บันทึกร่างข้อมูลสำเร็จ" });
              else {
                success({ title: "ยกเลิกบันทึกร่างข้อมูลสำเร็จ" });
              }
              hideLoading();
              window.location.reload();
            })
            .catch((err) => {
              popupRef.current?.closePopup();
              error({ title: err.error });
              hideLoading();
            });
        } else if (saveMode === "save") {
          //---

          console.log("what is modeadsadas:", approvalData);
          setSubmited(true)
          const errorInput: string[] = []
          if (!approvalData.branchId) {
            errorInput.push("branchId")
          }

          if (!approvalData.dateOfIssue) {
            errorInput.push("dateOfIssue")
          }

          if (!approvalData.createAt) {
            errorInput.push("createAt")
          }

          if (!approvalData.guaranteeOfficer) {
            errorInput.push("guaranteeOfficer")
          }
          if (approvalData.collacteralOwnerInfos) {
            approvalData.collacteralOwnerInfos.forEach((data, index) => {
              if (!data) {
                errorInput.push(`collacteralOwnerInfos[${index}]`)
                return
              }

              if (!data.address?.addressNumber) {
                errorInput.push(
                  `collacteralOwnerInfos[${index}].address.addressNumber`
                )
              }

              if (!data.address?.provinceId) {
                errorInput.push(
                  `collacteralOwnerInfos[${index}].address.provinceId`
                )
              }

              if (!data.address?.districtId) {
                errorInput.push(
                  `collacteralOwnerInfos[${index}].address.districtId`
                )
              }

              if (!data.address?.subDistrictId) {
                errorInput.push(
                  `collacteralOwnerInfos[${index}].address.subDistrictId`
                )
              }

              if (!data.address?.postalCode) {
                errorInput.push(
                  `collacteralOwnerInfos[${index}].address.postalCode`
                )
              }

              if (!data.individualInfo?.phoneNumber) {
                errorInput.push(
                  `collacteralOwnerInfos[${index}].individualInfo.phoneNumber`
                )
              }

            })
          }
          if (errorInput.length > 0) {
            hideLoading();
            return
          }
          //---
          console.log("payload:", payload);
          RequestFormService.putRegistrationMode(saveMode, payload)
            .then(() => {
              popupRef.current?.closePopup();
              success({ title: "บันทึกข้อมูลสำเร็จ" });
              hideLoading();
              window.location.reload();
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
              id={assetId}
              submited={submited}
            />
          </Panel>

          {/* ---------------- ผู้ให้หลักประกัน ---------------- */}
          <Panel header="ข้อมูลผู้ให้หลักประกัน" defaultOpen={true}>
            {guarantorType === "personal" ? (
              <PersonalGuarantorForm
                onChange={setGuarantorData}
                value={guarantorData || []}
                mode={mode}
                id={assetId}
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
                id={assetId}
                submited={submited}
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
              cbsLoanProductTypeId={cbsLoanProductTypeId}
              cbsLoanProductSubTypeId={cbsLoanProductSubTypeId}
              submited={submited}
            />
          </Panel>



          <Panel header="รายละเอียดหลักประกัน" defaultOpen={true}>
            <Policydetailsform value={policyData} onChange={setPolicyData} id={assetId} />
          </Panel>

          <Panel
            header="จำนวนเงินที่ใช้เป็นหลักประกันทุนทรัพย์"
            defaultOpen={true}
          >
            <Amountinputform value={policyData} onChange={setAmountData} />
          </Panel>

          <Panel header="ผู้ลงนาม" defaultOpen={true}>
            <Insuranceform onChange={setInsuranceData} value={insuranceData} id={assetId}
              cbsLoanProductTypeId={cbsLoanProductTypeId}
              cbsLoanProductSubTypeId={cbsLoanProductSubTypeId} />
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
          {([2, 3, 5, 10].includes(status ?? 0)) && <>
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

            <div className="w-[100px] h-[40px]">
              <Button
                text="ยกเลิกร่าง"
                bgColor={`#FFA4A7`}
                textColor="#CF171D"
                onClick={() => handleSave("cancel")}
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
