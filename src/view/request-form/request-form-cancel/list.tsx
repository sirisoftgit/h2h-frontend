import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ICreditProps, IDbd, IinsuranceProps, IPersonInfo, IRegistrationGetCancelResponse, IRegistrationGetEditResponse } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { IFileAttachmentCancelReason, IFileAttachmentPersonReason, IFileAttachmentTemplate } from "../../../model/request-form/fileattachment.model";
import { IUploadSessionRef, UploadSession } from "../../../component/ui/uploadsession.component";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";
import PopupDialog, { IPopupRef } from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import BaseForm from "../../../component/ui/baseform.component";
import { COLORS } from "../../../const/color.const";
import { IAssetItem } from "../../../model/request-form/insuranceregistration/assetitem.model";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import { Insuranceform } from "../businesssecurityagreement/insuranceform";
import { Amountinputform } from "../businesssecurityagreement/amountInputform";
import { Policydetailsform } from "../businesssecurityagreement/policydetailsform";
import { Customercreditform } from "../businesssecurityagreement/customercreditform";
import PersonalDebtorForm from "../businesssecurityagreement/personaldebtorForm";
import PersonalGuarantorForm from "../businesssecurityagreement/personalhguarantorform";
import { Approvalrequestform } from "../businesssecurityagreement/approvalrequestform";
import { DBDresponseform } from "../businesssecurityagreement/dbdresponseform";
import dayjs, { Dayjs } from "dayjs";
import InputText from "../../../component/ui/inputtext.component";
import SingleRadio from "../../../component/ui/radiobutton.component";
import DataTableEdit from "../../../component/ui/datatableedit.component";
import RequestFormService from "../../../service/requestform.service";
import NullContent from "../../../component/nullcontent.component";
import { INPUT_CONTROL } from "../../../const/requestform.const";
import RequestFormFileAttachmentService from "../../../service/requestform-fileattachment.service";
import { api } from "../../../service/http.service";
import { IRegistrationPayloadForChange } from "../../../model/request-form/change/formchange.model";
import DateService from "../../../service/date.service";

type Params = {
    id?: string;
};

const InsuranceregistrationCancelPage: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<Params>();
    const [mode, setMode] = useState<"edit" | "view">("view");
    const [oldStatus, setOldStatus] = useState<number>(); //doc status id 
    const [status, setStatus] = useState<number>(); //doc status id
    const [isEdit, setIsEdit] = useState<boolean>(); //doc editable 
    const popupRef = useRef<IPopupRef>(null);
    //old data set
    const [assetId, setAssetId] = useState<number[]>([]);
    const [cbsLoanProductSubTypeId, setCbsLoanProductSubTypeId] = useState<number>();
    const [cbsLoanProductTypeId, setCbsLoanProductTypeId] = useState<number>();
    const [dbd, setDbd] = useState<IDbd>({});
    const [dbdData, setDbdData] = useState({}); //ผลการตอบกลับจาก DBD
    const [approvalData, setApprovalData] =
        useState<IRegistrationGetEditResponse>({}); //รายละเอียดสัญญาหลักประกันทางธุรกิจ
    const [guarantorData, setGuarantorData] = useState<IPersonInfo[]>([]); //ข้อมูลผู้ให้หลักประกัน
    const [debtorData, setDebtorData] = useState<IPersonInfo>({}); //ข้อมูลลูกหนี้
    const [creditData, setCreditData] = useState<ICreditProps>({}); //ข้อมูลสัญญาเงินกู้
    const [policyData, setPolicyData] = useState<IAssetItem>({}); // รายละเอียดหลักประกัน
    const [amountData, setAmountData] = useState({}); //จํานวนเงินที่ใช้เป็นหลักประกันทุกทรัพย์
    const [insuranceData, setInsuranceData] = useState<IinsuranceProps>({}); //ผู้ลงนาม

    const [template, setTemplate] = useState<IFileAttachmentTemplate[]>([])
    const uploadRefs = useRef<Record<string, IUploadSessionRef | null>>({});

    //new data set
    const [approvalDataChange, setApprovalDataChange] = useState<IRegistrationGetCancelResponse>({}); //รายละเอียดสัญญาหลักประกันทางธุรกิจ
    const [guarantorDataChange, setGuarantorDataChange] = useState<IPersonInfo[]>([]); //ข้อมูลผู้ให้หลักประกัน
    const [insuranceDataChange, setInsuranceDataChange] = useState<IinsuranceProps>({}); //ผู้ลงนาม

    const [submited, setSubmited] = useState<boolean>(false);

    const [cancelReason, setCancelReason] = useState<IFileAttachmentCancelReason[]>([])
    const [personTypes, setPersonTypes] = useState<IFileAttachmentPersonReason[]>([])
    const [selectCancelReason, setSelectCancelReason] = useState<number | undefined>(1)
    const [selectPersonReason, setSelectPersonReason] = useState<number | undefined>(1)
    const [templateChange, setTemplateChange] = useState<IFileAttachmentTemplate[]>([])
    const [errorTemplateName, setErrorTemplateName] = useState<string[]>([])
    const uploadRefsChange = useRef<Record<string, IUploadSessionRef | null>>({});


    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    const popupRejectRef = useRef<IPopupRef>(null);
    const popupRejectDraftRef = useRef<IPopupRef>(null);
    const [rejectReason, setRejectReason] = useState<string>()
    const [rejectDraftReason, setRejectDraftReason] = useState<string>()

    const location = useLocation();
    const [urlByRole, setUrlByRole] = useState("request-form")

    useEffect(() => {
        setTimeout(() => {
            window.scrollTo({ top: 0, left: 0 });
        }, 0);
        const currentPath = location.pathname;
        if (currentPath.includes("maker-checker-task")) {
            setUrlByRole("maker-checker-task")
        }
        else if (currentPath.includes("loan-officer")) {
            setUrlByRole("loan-officer")
        }
        else {
            setUrlByRole("request-form")
        }

        showLoading("จดยกเลิก");
        RequestFormService.getRegistrationChangeById(Number(id))
            .then((res) => {
                setStatus(res.statusId)
                setOldStatus(res.oldStatus)
                setDbd(res);
                setIsEdit(res.isEdit && currentPath.includes("loan-officer") == false)
                //forperson
                setGuarantorData(res.oldRequestForm.collacteralOwnerInfos || []);
                setDebtorData(res.oldRequestForm.debtorInfo || {});
                setApprovalData(res.oldRequestForm);
                setCreditData(res.oldRequestForm);
                setRejectReason(res.rejectReason || '')
                setInsuranceData({
                    assignedRM1: res.oldRequestForm.assignedRM1,
                    assignedRm2: res.oldRequestForm.assignedRm2,
                    witness1: res.oldRequestForm.witness1,
                    witness_1: res.oldRequestForm.witness_1,
                    assignedRM2: res.oldRequestForm.assignedRM2
                });
                setPolicyData(res.oldRequestForm.assetItem || {});
                hideLoading("จดยกเลิก")
                if (true) {//download old files
                    showLoading("จดยกเลิก");
                    RequestFormFileAttachmentService.getFileAttachmentTemplate(res.oldRequestForm.requestFormId ?? "").then(res => {
                        const convertLink = [...res.attachmentGroups]
                        const errorTemplates: string[] = []
                        hideLoading("จดยกเลิก")
                        const recursiveGroup = (group: IFileAttachmentTemplate[], groupIndex: number, templateIndex: number, fileIndex: number) => {
                            if (groupIndex < group.length) {
                                if (group[groupIndex].templates.length > 0) {
                                    if (templateIndex < group[groupIndex].templates.length) {
                                        if (group[groupIndex].templates[templateIndex].attachmentItems.length > 0) {
                                            if (fileIndex < group[groupIndex].templates[templateIndex].attachmentItems.length) {
                                                if (group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].isDelete === true) {
                                                    recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
                                                    return
                                                }
                                                // showLoading("จดยกเลิก")
                                                recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
                                                // api.downloadFile("/" + group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link,group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].name).then(newlink => {
                                                //     group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link = newlink
                                                //     recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
                                                //     hideLoading("จดยกเลิก")
                                                // }).catch(error => {
                                                //     console.error(error)
                                                //     recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
                                                //     hideLoading("จดยกเลิก")
                                                // })
                                            }
                                            else {
                                                recursiveGroup(group, groupIndex, templateIndex + 1, 0)
                                            }
                                        }
                                        else {
                                            if (group[groupIndex].templates[templateIndex].isRequired) {
                                                errorTemplates.push(group[groupIndex].templates[templateIndex].templateNameEn)
                                            }
                                            recursiveGroup(group, groupIndex, templateIndex + 1, 0)
                                        }
                                    }
                                    else {
                                        recursiveGroup(group, groupIndex + 1, 0, 0)
                                    }
                                }
                                else {
                                    recursiveGroup(group, groupIndex + 1, 0, 0)
                                }
                            }
                            else {
                                setTemplate(convertLink)
                            }
                        }
                        recursiveGroup(res.attachmentGroups, 0, 0, 0)
                    }).catch(err => {
                        error({ title: err.error })
                        hideLoading("จดยกเลิก")
                    })
                }
                //---------
                showLoading("จดยกเลิก")
                setCbsLoanProductSubTypeId(res.cbsLoanProductSubTypeId)
                setCbsLoanProductTypeId(res.cbsLoanProductTypeId)

                setApprovalDataChange(res)
                setGuarantorDataChange(res.collacteralOwnerInfos || []);
                setInsuranceDataChange({
                    assignedRM1: res.assignedRM1,
                    assignedRm2: res.assignedRm2,
                    witness1: res.witness1,
                    witness_1: res.witness_1,
                    assignedRM2: res.assignedRM2,
                });

                setAssetId(res.assetItem?.assetTypeId || [])
                hideLoading("จดยกเลิก");

                if ((res.statusId ?? 0) >= 2) {

                    //get new request template
                    if ((res.statusId ?? 0) >= 3) {
                        showLoading("จดยกเลิก");
                        RequestFormFileAttachmentService.getFileAttachmentTemplate(res.requestFormId ?? "").then(res => {

                            setCancelReason(res.cancelReasons)
                            setPersonTypes(res.personTypes || [])
                            setSelectCancelReason(res.cancelReasonId)
                            setSelectPersonReason(res.personReasonId ?? 1)
                            const convertLink = [...res.attachmentGroups]
                            const errorTemplates: string[] = []
                            hideLoading("จดยกเลิก")
                            const recursiveGroupChange = (group: IFileAttachmentTemplate[], groupIndex: number, templateIndex: number, fileIndex: number) => {
                                if (groupIndex < group.length) {
                                    if (group[groupIndex].templates.length > 0) {
                                        if (templateIndex < group[groupIndex].templates.length) {
                                            if (group[groupIndex].templates[templateIndex].attachmentItems.length > 0) {
                                                if (fileIndex < group[groupIndex].templates[templateIndex].attachmentItems.length) {
                                                    if (group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].isDelete === true) {
                                                        recursiveGroupChange(group, groupIndex, templateIndex, fileIndex + 1)
                                                        return
                                                    }
                                                    // showLoading("จดยกเลิก")
                                                    recursiveGroupChange(group, groupIndex, templateIndex, fileIndex + 1)
                                                    // api.downloadFile("/" + group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link,group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].name).then(newlink => {
                                                    //     group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link = newlink
                                                    //     recursiveGroupChange(group, groupIndex, templateIndex, fileIndex + 1)
                                                    //     hideLoading("จดยกเลิก")
                                                    // }).catch(error => {
                                                    //     console.error(error)
                                                    //     recursiveGroupChange(group, groupIndex, templateIndex, fileIndex + 1)
                                                    //     hideLoading("จดยกเลิก")
                                                    // })
                                                }
                                                else {
                                                    recursiveGroupChange(group, groupIndex, templateIndex + 1, 0)
                                                }
                                            }
                                            else {
                                                if ((group[groupIndex].templates[templateIndex].isRequired && group[groupIndex].templates[templateIndex].cancelType?.length === 0)
                                                    || (group[groupIndex].templates[templateIndex].isRequired && ((group[groupIndex].templates[templateIndex].cancelType?.length ?? 0) > 0) && ((group[groupIndex].templates[templateIndex].cancelType?.includes(res.cancelReasonId ?? 0))))) {
                                                    errorTemplates.push(group[groupIndex].templates[templateIndex].templateNameEn)
                                                }
                                                recursiveGroupChange(group, groupIndex, templateIndex + 1, 0)
                                            }
                                        }
                                        else {
                                            recursiveGroupChange(group, groupIndex + 1, 0, 0)
                                        }
                                    }
                                    else {
                                        recursiveGroupChange(group, groupIndex + 1, 0, 0)
                                    }
                                }
                                else {
                                    setTemplateChange(convertLink)
                                    if (errorTemplates.length) {
                                        setErrorTemplateName([...errorTemplates])
                                    }
                                }
                            }
                            recursiveGroupChange(res.attachmentGroups, 0, 0, 0)
                        }).catch(err => {
                            error({ title: err.error })
                            hideLoading("จดยกเลิก")
                        })
                    }
                }
            })
            .catch((err) => {
                error({ title: err.error });
                hideLoading("จดยกเลิก");
            });

    }, [mode, id]);

    const handleSave = (saveMode: "save" | "draft" | "cancel" | "reject" | "send approve" | "reject approve" | "save approve") => {
        if (saveMode === "reject") {
            setRejectReason(undefined)
            popupRejectRef.current?.openPopup()
            return
        }
        if (saveMode === "reject approve") {
            setRejectDraftReason(undefined)
            popupRejectDraftRef.current?.openPopup()
            return
        }
        openConfirmDialog({
            title: saveMode === "save" ? "ยืนยันการบันทึกสัญญาหลักประกัน" :
                saveMode === "draft" ? "ยืนยันการบันทึกร่างสัญญาหลักประกัน" :
                    saveMode === "cancel" ? "ยืนยันการยกเลิกบันทึกใบงานสัญญาหลักประกัน" :
                        saveMode === "send approve" ? INPUT_CONTROL.ENABLED_RM2_MAKER.includes(status ?? 0) ? "ยืนยันส่งคำขอการตรวจสอบสัญญาหลักประกัน" : "ยืนยันส่งสัญญาคำขอการตรวจสอบสัญญาหลักประกัน" :
                            saveMode === "save approve" ? "ยืนยันยกเลิกแบบร่างสัญญาหลักประกันทางธุรกิจ" : "",
            message: saveMode === "save" ? "ยืนยันการบันทึกสัญญาหลักประกันใช่หรือไม่ ?" :
                saveMode === "draft" ? "ยืนยันการบันทึกร่างสัญญาหลักประกันใช่หรือไม่ ?" :
                    saveMode === "cancel" ? "ยืนยันการยกเลิกบันทึกใบงานสัญญาหลักประกันใช่หรือไม่ ?" :
                        saveMode === "send approve" ? INPUT_CONTROL.ENABLED_RM2_MAKER.includes(status ?? 0) ? "ยืนยันส่งคำขอการตรวจสอบสัญญาหลักประกันใช่หรือไม่ ?" : "ยืนยันส่งสัญญาคำขอการตรวจสอบสัญญาหลักประกันใช่หรือไม่ ?" :
                            saveMode === "save approve" ? (
                                true/*pls logic is not legacy*/ ? "ยืนยันยกเลิกแบบร่างสัญญาหลักประกันทางธุรกิจใช่หรือไม่ ?" : '<p>ยืนยันยกเลิกแบบร่างสัญญาหลักประกันทางธุรกิจใช่หรือไม่ ?</p><p>หมายเหตุ : ร่างสัญญาที่ยกเลิกจะกลับไปอยู่สถานะ "รายการรอสร้างสัญญาหลักประกันทางธุรกิจ"</p>'
                            ) : "",
            onConfirm: () => {
                if (!saveMode) { console.error("Save Mode is missing"); return; }
                showLoading()
                const payload: IRegistrationPayloadForChange = {
                    requestFormId:
                        (approvalDataChange as IRegistrationGetEditResponse)?.requestFormId ??
                        0,
                    branchId:
                        (approvalData as IRegistrationGetEditResponse)?.branchId ?? 0,
                    createDate: approvalData?.dateOfIssue ?? "",
                    loanContractDate:
                        (creditData as ICreditProps)
                            ?.loanContractDate ?? "",
                    loanContractNumber:
                        (approvalData as IRegistrationGetEditResponse)
                            ?.loanContractNumber ?? "",
                    loanContractDocumentName:
                        (creditData as ICreditProps)
                            ?.loanContractDocumentName ?? "",
                    assetItem: policyData,
                    createAt:
                        (approvalData as IRegistrationGetEditResponse)
                            ?.createAt ?? "",
                    dateOfIssue:
                        (approvalData as IRegistrationGetEditResponse)
                            ?.dateOfIssue ?? "",
                    debtorInfo: debtorData,
                    collacteralOwnerInfos: (guarantorDataChange || []),
                    assignedRm2:
                        (insuranceDataChange as IinsuranceProps)
                            ?.assignedRm2,
                    witness1:
                        (insuranceDataChange as IinsuranceProps)
                            ?.witness1,
                    selectedChangeOptions: [],
                    cancelRegistrationDate: approvalDataChange.cancelRegistrationDate,
                    cancelRegistrationReason: approvalDataChange.cancelRegistrationReason,
                };

                if (saveMode === "draft" || saveMode === "cancel" || saveMode === "save approve") {
                    let forceMode: "save" | "draft" | "cancel" | "reject" = "draft";

                    if (saveMode === "save approve") forceMode = "save";
                    else if (saveMode === "cancel") forceMode = "cancel";
                    else if (saveMode === "draft") forceMode = "draft";

                    console.log("s", payload)
                    RequestFormService.putRegistrationModeCancel(forceMode, payload)
                        .then(() => {
                            if (saveMode === "draft") success({ title: "บันทึกร่างข้อมูลสำเร็จ" });
                            else {
                                success({ title: "ยกเลิกบันทึกร่างข้อมูลสำเร็จ" });
                            }
                            hideLoading();
                            setTimeout(() => {
                                window.location.reload();
                            }, 500)
                        })
                        .catch((err) => {
                            error({ title: err.error });
                            hideLoading();
                        });
                }
                else if (saveMode === "save" || saveMode === "send approve") {
                    const forceMode = "save"
                    setSubmited(true)

                    if (status === 3) {
                        const errorInput: string[] = []

                        if (!insuranceDataChange.assignedRm2) {
                            errorInput.push("assignedRm2")
                        }

                        if (!insuranceDataChange.witness1) {
                            errorInput.push("witness1")
                        }

                        /*if (!approvalDataChange.cancelRegistrationReason) {
                            errorInput.push(
                                `Required Cancel Registration Reason`
                            )
                        }*/
                        if (errorInput.length > 0) {
                            console.error(errorInput)
                            hideLoading();
                            return
                        }

                        RequestFormService.putRegistrationModeCancel("draft", payload)
                            .then(() => {
                                success({ title: "บันทึกข้อมูลสำเร็จ" });
                                hideLoading();
                                setTimeout(() => {
                                    window.location.reload();
                                }, 500)
                            })
                            .catch((err) => {
                                error({ title: err.error });
                                hideLoading();
                            });
                    } else {
                        const errorInput: string[] = []

                        if (!insuranceDataChange.assignedRm2) {
                            errorInput.push("assignedRm2")
                        }

                        if (!insuranceDataChange.witness1) {
                            errorInput.push("witness1")
                        }

                        /*if (!approvalDataChange.cancelRegistrationReason) {
                            errorInput.push(
                                `Required Cancel Registration Reason`
                            )
                        }*/

                        if (errorTemplateName.length > 0) {
                            errorInput.push(
                                `Required Files is missing`
                            )
                        }

                        if (errorInput.length > 0) {
                            console.error(errorInput)
                            popupRef.current?.closePopup();

                            const errorMessage = "กรุณากรอกข้อมูลให้ครบถ้วน";

                            error({
                                message: errorMessage,
                            });
                            hideLoading();
                            return
                        }

                        RequestFormService.putRegistrationModeCancel(forceMode, payload)
                            .then(() => {
                                if (forceMode === "save") success({ title: "บันทึกข้อมูลสำเร็จ" });
                                hideLoading();
                                if ((status ?? 0) < 3) {
                                    setTimeout(() => {
                                        window.location.reload();
                                    }, 500)
                                } else {
                                    navigate((forceMode == "save" || INPUT_CONTROL.ENABLED_RM2_APPROVE.includes(status ?? 0)) && !INPUT_CONTROL.ENABLED_RM2_MAKER.includes(status ?? 0) && !INPUT_CONTROL.ENABLED_RM2_CHECKER.includes(status ?? 0) ? '/request-form' : '/maker-checker-task');
                                }
                            })
                            .catch((err) => {
                                const errorMessage =
                                    err?.response?.data?.message ??
                                    err?.message ??
                                    "เกิดข้อผิดพลาดจากระบบ";

                                error({
                                    message: errorMessage,
                                });

                                hideLoading();
                            });
                    }

                }
            },
            onClose: () => { },
        });
    }
    const handelViewFile = () => {
        showLoading("จดยกเลิก")
        api.downloadFile("/api/registration/pdf/" + id, 'รายงาน')
            .then(res => {
                const link = document.createElement("a");
                link.href = res;
                link.target = "_blank";
                //link.download = "loan-officer-doc.pdf";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                URL.revokeObjectURL(res);
                hideLoading("จดยกเลิก")
            })
            .catch(err => {
                error({ title: err.error })
                hideLoading("จดยกเลิก")
            })
    }
    const handelDownloadFile = () => {
        showLoading("จดยกเลิก");

        api.downloadFile("/api/registration/pdf/" + id + "?type=download", "รายงาน")
            .then((res) => {
                const link = document.createElement("a");
                link.href = res;
                link.download = `หนังสือยินยอมการแก้ไขรายการจดทะเบียนหรือการยกเลิกการจดทะเบียนสัญญาหลักประกันทางธุรกิจ_${dayjs().format("YYYYMMDDHHmmss")}`; // ⭐ ใส่ชื่อไฟล์ที่ต้องการ
                link.style.display = "none";

                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                // เคลียร์ memory หลังโหลดเสร็จ
                setTimeout(() => {
                    URL.revokeObjectURL(res);
                }, 1000);
                hideLoading("จดยกเลิก")
            })
            .catch((err) => {
                error({ title: err?.error || "Download failed" });
                hideLoading("จดยกเลิก")
            });
    };
    const handleSaveReject = () => {
        if (rejectReason === undefined || rejectReason === "") return
        showLoading();
        const payload: IRegistrationPayloadForChange = {
            requestFormId:
                (approvalDataChange as IRegistrationGetEditResponse)?.requestFormId ??
                0,
            branchId:
                (approvalData as IRegistrationGetEditResponse)?.branchId ?? 0,
            createDate: approvalData?.dateOfIssue ?? "",
            loanContractDate:
                (creditData as ICreditProps)
                    ?.loanContractDate ?? "",
            loanContractNumber:
                (approvalData as IRegistrationGetEditResponse)
                    ?.loanContractNumber ?? "",
            loanContractDocumentName:
                (creditData as ICreditProps)
                    ?.loanContractDocumentName ?? "",
            assetItem: policyData,
            createAt:
                (approvalData as IRegistrationGetEditResponse)
                    ?.createAt ?? "",
            dateOfIssue:
                (approvalData as IRegistrationGetEditResponse)
                    ?.dateOfIssue ?? "",
            debtorInfo: debtorData,
            collacteralOwnerInfos: (guarantorDataChange || []),
            assignedRm2:
                (insuranceDataChange as IinsuranceProps)
                    ?.assignedRm2,
            witness1:
                (insuranceDataChange as IinsuranceProps)
                    ?.witness1,
            selectedChangeOptions: [],
            cancelRegistrationDate: approvalDataChange.cancelRegistrationDate,
            cancelRegistrationReason: approvalDataChange.cancelRegistrationReason,
            rejectReason: rejectReason
        };

        RequestFormService.putRegistrationModeCancel("reject", payload)
            .then(() => {
                popupRejectRef.current?.closePopup();
                success({ title: "ส่งคืนสำเร็จ" });
                hideLoading();
                setTimeout(() => {
                    window.location.reload();
                }, 500)
            })
            .catch((err) => {
                popupRejectRef.current?.closePopup();

                const errorMessage =
                    err?.response?.data?.message ??
                    err?.message ??
                    "เกิดข้อผิดพลาดจากระบบ";

                error({
                    message: errorMessage,
                });

                hideLoading();
            });
    }

    const handleSaveRejectDraft = () => {
        if (rejectDraftReason === undefined || rejectDraftReason === "") return
        showLoading();
        const payload: IRegistrationPayloadForChange = {
            requestFormId:
                (approvalDataChange as IRegistrationGetEditResponse)?.requestFormId ??
                0,
            branchId:
                (approvalData as IRegistrationGetEditResponse)?.branchId ?? 0,
            createDate: approvalData?.dateOfIssue ?? "",
            loanContractDate:
                (creditData as ICreditProps)
                    ?.loanContractDate ?? "",
            loanContractNumber:
                (approvalData as IRegistrationGetEditResponse)
                    ?.loanContractNumber ?? "",
            loanContractDocumentName:
                (creditData as ICreditProps)
                    ?.loanContractDocumentName ?? "",
            assetItem: policyData,
            createAt:
                (approvalData as IRegistrationGetEditResponse)
                    ?.createAt ?? "",
            dateOfIssue:
                (approvalData as IRegistrationGetEditResponse)
                    ?.dateOfIssue ?? "",
            debtorInfo: debtorData,
            collacteralOwnerInfos: (guarantorDataChange || []),
            assignedRm2:
                (insuranceDataChange as IinsuranceProps)
                    ?.assignedRm2,
            witness1:
                (insuranceDataChange as IinsuranceProps)
                    ?.witness1,
            selectedChangeOptions: [],
            cancelRegistrationDate: approvalDataChange.cancelRegistrationDate,
            cancelRegistrationReason: approvalDataChange.cancelRegistrationReason,
            rejectReason: rejectReason
        };
        RequestFormService.putRegistrationModeCancel("reject", payload)
            .then(() => {
                popupRejectRef.current?.closePopup();
                success({ title: "ส่งคืนสำเร็จ" });
                hideLoading();
                setTimeout(() => {
                    window.location.reload();
                }, 500)
            })
            .catch((err) => {
                popupRejectRef.current?.closePopup();

                const errorMessage =
                    err?.response?.data?.message ??
                    err?.message ??
                    "เกิดข้อผิดพลาดจากระบบ";

                error({
                    message: errorMessage,
                });

                hideLoading();
            });
    }
    const handleChange = (path: (string | number)[], index: number, value: any) => {
        setGuarantorDataChange((prev) => {
            const newData = structuredClone(prev);
            let current: any = newData[index];

            for (let i = 0; i < path.length - 1; i++) {
                const key = path[i];
                if (!current[key]) current[key] = {};
                current = current[key];
            }

            current[path[path.length - 1]] = value;
            return newData;
        });
    };

    const IsStatus =
        status === 5 ||
        status === 9 ||
        status === 10 ||
        status === 13 ||
        oldStatus === 18;

    return (
        <>
            <Layout header="จดยกเลิกสัญญาหลักประกันทางธุรกิจ" minHeightScreen={false}>
                <div className="space-y-8 mt-8 px-4">
                    {IsStatus && rejectReason && (
                        <div className="w-full bg-[#F7C1C3] px-5 py-4 rounded-md flex items-center">
                            <span className="font-semibold mr-1">
                                หมายเหตุการไม่อนุมัติ :
                            </span>
                            <span >{rejectReason}</span>
                        </div>
                    )}
                    <Panel header="ผลข้อมูลการพิจารณาคำขอจาก DBD" defaultOpen={true}>
                        <DBDresponseform onChange={setDbd} value={dbd} status={status} />
                    </Panel>
                    <Panel header="ยกเลิกสัญญาหลักประกันทางธุรกิจ" defaultOpen={true}>
                        <p className="font-bold">การยกเลิกการจดทะเบียนสัญญาหลักประกันทางธุรกิจ</p>
                        <div className="grid grid-cols-2">
                            <div>
                                <BaseForm>
                                    <div className="grid mt-4 gap-[1rem]">
                                        <SingleRadio
                                            selectedValue={approvalDataChange.cancelRegistrationReason} value={"หนี้ที่เป็นประกันระงับสิ้นไปด้วยเหตุชำระหนี้เสร็จสิ้นแล้ว"} label={"หนี้ที่เป็นประกันระงับสิ้นไปด้วยเหตุชำระหนี้เสร็จสิ้นแล้ว"}
                                            onChange={() => {
                                                setApprovalDataChange({ ...approvalDataChange, cancelRegistrationReason: "หนี้ที่เป็นประกันระงับสิ้นไปด้วยเหตุชำระหนี้เสร็จสิ้นแล้ว" })
                                            }}
                                            disabled={true}
                                        ></SingleRadio>
                                        <SingleRadio
                                            selectedValue={approvalDataChange.cancelRegistrationReason} value={"ขอไถ่ถอนทรัพย์สินที่เป็นหลักประกัน"} label={"ขอไถ่ถอนทรัพย์สินที่เป็นหลักประกัน"}
                                            onChange={() => {
                                                setApprovalDataChange({ ...approvalDataChange, cancelRegistrationReason: "ขอไถ่ถอนทรัพย์สินที่เป็นหลักประกัน" })
                                            }}
                                            disabled={true}
                                        ></SingleRadio>
                                    </div>
                                </BaseForm>
                            </div>
                            <div>
                                <BaseForm label="เมื่อวันที่">
                                    <div className="w-full">
                                        <InputText
                                            placeholder="เมื่อวันที่"
                                            value={
                                                approvalDataChange.cancelRegistrationReason === "หนี้ที่เป็นประกันระงับสิ้นไปด้วยเหตุชำระหนี้เสร็จสิ้นแล้ว" && approvalDataChange.cancelRegistrationDate != null ?
                                                    DateService.date(approvalDataChange.cancelRegistrationDate) :
                                                    ""
                                            }
                                            disabled={true}
                                        />
                                    </div>
                                </BaseForm>
                            </div>
                        </div>

                    </Panel>

                    {
                        guarantorDataChange.map((personInfo, index) => {
                            if (personInfo.personType?.personTypeId !== 2) return <NullContent key={index}></NullContent>
                            return <Panel header={"ผู้มีอำนาจลงนาม (CIF : " + personInfo.cifNumber + ")"} key={index} defaultOpen={true}>
                                <DataTableEdit
                                    addButtonText="เพิ่ม"
                                    showAdd={!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status!)) || (personInfo?.juristicInfo?.juristicSignatory?.length ?? 0) == 3)}
                                    showAction={!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status!)))}
                                    addFunction={() => {
                                        const prev = personInfo?.juristicInfo?.juristicSignatory ?? []

                                        if (prev.length >= 3) return

                                        handleChange(["juristicInfo", "juristicSignatory"], index, [
                                            ...prev,
                                            { juristicSignatoryID: 0, signatoryName: "", juristicInfoID: 0 },
                                        ])
                                    }}
                                    showDelete
                                    deleteFunction={(_, indexs) => {
                                        const prev = personInfo?.juristicInfo?.juristicSignatory ?? []
                                        const next = prev.slice()
                                        next.splice(indexs, 1)
                                        handleChange(["juristicInfo", "juristicSignatory"], index, next)
                                    }}
                                    onChange={(newRow, indexs) => {
                                        const prev = personInfo?.juristicInfo?.juristicSignatory ?? []
                                        const next = [...prev]
                                        next[indexs] = newRow
                                        handleChange(["juristicInfo", "juristicSignatory"], index, next)
                                    }}
                                    data={personInfo?.juristicInfo?.juristicSignatory ?? []}
                                    columns={[
                                        {
                                            header: "ชื่อผู้มีอำนาจลงนาม",
                                            key: "signatoryName",
                                            required: true,
                                            class: "font-medium whitespace-nowrap min-w-[800px]",
                                            placeHolder: "ชื่อผู้มีอำนาจลงนาม",
                                            maxLength: 51,
                                        },
                                    ]}
                                    submited={submited}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status!))}
                                />
                            </Panel>
                        })
                    }

                    <Panel header="ผู้ลงนาม" defaultOpen={true}>
                        <Insuranceform onChange={setInsuranceDataChange} value={insuranceDataChange} id={assetId}
                            cbsLoanProductTypeId={cbsLoanProductTypeId}
                            cbsLoanProductSubTypeId={cbsLoanProductSubTypeId} isEdit={isEdit || false}
                            status={status} submited={submited} />
                    </Panel>
                    {/*ไฟล์ที่แนบแล้ว*/}
                    {((status ?? 0) >= 3) && templateChange.map((templateGroup, index) => {
                        return <div key={index}>
                            <div className="space-y-[1.5rem]">
                                <Panel header={templateGroup.attachmentGroupName} defaultOpen={true}>
                                    {
                                        (index === (templateChange.length - 1)) && cancelReason.length > 0 && <BaseForm key={index}
                                            label={"กรณีลูกค้ามีเหตุผิดปกติ"}
                                            required={true}
                                        ><div className="flex gap-[2rem] mt-[0.5rem]">
                                                {
                                                    cancelReason.map((reason, index) => {
                                                        return <SingleRadio key={index}
                                                            selectedValue={selectCancelReason ?? undefined} value={reason.cancelReasonId} label={reason.cancelReasonTh}
                                                            disabled={true}
                                                            onChange={() => { }}
                                                        ></SingleRadio>
                                                    })
                                                }
                                            </div></BaseForm>
                                    }
                                    {templateGroup.templates.map((template, index) => {
                                        return <div key={index} className={`${((template.cancelType?.length !== 0) && !template.cancelType?.includes(selectCancelReason ?? 0)) ? "hidden" : ""}`}><BaseForm
                                            label={template.templateNameTh}
                                            required={template.isRequired}
                                        >
                                            <UploadSession ref={(el) => { uploadRefs.current[template.templateNameEn] = el; }}
                                                initialFiles={template.attachmentItems} disabled={true} hideUploadArea={true}
                                                required={template.isRequired} ignore={((template.cancelType?.length !== 0) && !template.cancelType?.includes(selectCancelReason ?? 0)) ? true : false} />
                                            {((template.isRequired && (errorTemplateName.includes(template.templateNameEn) ? true : false))) && (
                                                <div
                                                    className="mt-[5px] text-[14px] font-normal"
                                                    style={{ color: "#dc2626" }}
                                                >
                                                    กรุณาแนบไฟล์
                                                </div>
                                            )}
                                        </BaseForm></div>
                                    })}
                                </Panel>
                            </div>
                        </div>
                    })}
                </div>
            </Layout>
            <Layout header="ข้อมูลสัญญาหลักประกัน">
                <div className="space-y-8 mt-8 px-4">
                    <Panel header="รายละเอียดสัญญาหลักประกันทางธุรกิจ" defaultOpen={false}>
                        <Approvalrequestform isEdit={false}
                            onChange={(data) => { }}
                            value={approvalData}
                            mode={mode}
                            id={assetId}
                        />
                    </Panel>
                    <Panel header="ข้อมูลผู้ให้หลักประกัน" defaultOpen={false}>
                        <PersonalGuarantorForm
                            onChange={(data) => { }}
                            value={guarantorData || []}
                            id={assetId} isEdit={false}
                        />
                    </Panel>
                    <Panel header="ข้อมูลลูกหนี้" defaultOpen={false}>
                        <PersonalDebtorForm
                            onChange={(data) => { }}
                            value={debtorData}
                            id={assetId} isEdit={false}
                        />
                    </Panel>
                    <Panel header="ข้อมูลสัญญาเงินกู้" defaultOpen={false}>
                        <Customercreditform
                            assetChecked={policyData}
                            onChange={(data) => { }}
                            value={creditData}
                            mode={mode}
                            cbsLoanProductTypeId={cbsLoanProductTypeId} isEdit={false}
                            cbsLoanProductSubTypeId={cbsLoanProductSubTypeId}
                        />
                    </Panel>
                    <Panel header="รายละเอียดหลักประกัน" defaultOpen={false}>
                        <Policydetailsform value={policyData} id={assetId} />
                    </Panel>
                    <Panel
                        header="จํานวนเงินที่ใช้เป็นหลักประกันทุกทรัพย์"
                        defaultOpen={false}
                    >
                        <Amountinputform value={policyData} />
                    </Panel>
                    <Panel header="ผู้ลงนาม" defaultOpen={false}>
                        <Insuranceform onChange={(data) => { }} value={insuranceData} id={assetId} isEdit={false}
                            cbsLoanProductTypeId={cbsLoanProductTypeId}
                            cbsLoanProductSubTypeId={cbsLoanProductSubTypeId} />
                    </Panel>
                    {/*Old Files Upload */}
                    {
                        template.map((templateGroup, index) => {
                            return <div key={index}>
                                <div className="space-y-[1.5rem]">
                                    <Panel header={templateGroup.attachmentGroupName}>
                                        {templateGroup.templates.map((template, index) => {
                                            return <div key={index} className={`${(template.cancelType && template.cancelType.includes(selectCancelReason ?? 0)) ? "hidden" : ""}`}><BaseForm
                                                label={template.templateNameTh}
                                                required={template.isRequired}
                                            >
                                                <UploadSession ref={(el) => { uploadRefs.current[template.templateNameEn] = el; }}
                                                    initialFiles={template.attachmentItems} disabled={true} hideUploadArea={true}
                                                    required={template.isRequired} ignore={(template.cancelType && template.cancelType.includes(selectCancelReason ?? 0)) ? true : false} />
                                            </BaseForm></div>
                                        })}
                                        {
                                            (index === 0) && personTypes.length > 0 && <div className="flex gap-[2rem] mt-[0.5rem]">
                                                {
                                                    personTypes.map((reason, index) => {
                                                        return <SingleRadio key={index}
                                                            selectedValue={selectPersonReason ?? undefined} value={reason.personTypeId} label={reason.personTypeTh}
                                                            onChange={() => {
                                                                setSelectPersonReason(reason.personTypeId);
                                                            }}
                                                            disabled={true}
                                                        ></SingleRadio>
                                                    })
                                                }
                                            </div>
                                        }
                                    </Panel>
                                </div>
                            </div>
                        })
                    }
                </div>
                {/* ปุ่มด้านล่าง */}
                <div className="flex justify-between gap-3 mt-8 px-4">
                    {/* <div className="flex gap-3 ml-6"> */}
                    {/* <div className="w-[90px] h-[40px]">
                        <Link to={"/" + urlByRole + ""}>
                            <Button
                                text="ย้อนกลับ"
                                bgColor={`${COLORS.BLACK[500]}`}
                                textColor="#ffffffff"
                                className="w-[140px] h-[34px]"
                            />
                        </Link>
                    </div> */}
                    <div className="flex gap-3">
                        {(isEdit && INPUT_CONTROL.ENABLED_RM1.includes(status ?? 0)) && (
                            <>
                                <div className="w-[90px] h-[40px]">
                                    <Link to={`/${urlByRole}`}>
                                        <Button
                                            text="ย้อนกลับ"
                                            bgColor={COLORS.BLACK[500]}
                                            textColor="#ffffff"
                                            className="w-[140px] h-[34px]"
                                        />
                                    </Link>
                                </div>

                                <div className="w-[100px] h-[40px]">
                                    <Button
                                        text="ยกเลิกใบงาน"
                                        bgColor="#FFA4A7"
                                        textColor="#CF171D"
                                        onClick={() => handleSave("cancel")}
                                    />
                                </div>
                            </>
                        )}
                    </div>
                    {/* </div> */}
                    <div className="flex gap-3">

                        {(!INPUT_CONTROL.ENABLED_RM1.includes(status ?? 0)) && (
                            <div className="w-[90px] h-[40px]  ">
                                <Link to={"/" + urlByRole + ""}>
                                    <Button
                                        text="ย้อนกลับ"
                                        bgColor={`${COLORS.BLACK[500]}`}
                                        textColor="#ffffffff"
                                        className="w-[140px] h-[34px]"
                                    />
                                </Link>
                            </div>
                        )}

                        {(!isEdit && INPUT_CONTROL.ENABLED_RM1.includes(status ?? 0)) && (
                            <div className="w-[90px] h-[40px]  ">
                                <Link to={"/" + urlByRole + ""}>
                                    <Button
                                        text="ย้อนกลับ"
                                        bgColor={`${COLORS.BLACK[500]}`}
                                        textColor="#ffffffff"
                                        className="w-[140px] h-[34px]"
                                    />
                                </Link>
                            </div>
                        )}


                        {(isEdit && INPUT_CONTROL.ENABLED_RM1.includes(status ?? 0)) && (<>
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
                                    text="ดูตัวอย่าง"
                                    bgColor={`#B3E5FC`}
                                    textColor="#1565C0"
                                    onClick={handelViewFile}
                                />
                            </div>
                            <div className="w-[90px] h-[40px]">
                                {((status ?? 0) < 3) ?
                                    <Button
                                        text="ดาวน์โหลด"
                                        bgColor={COLORS.BLACK[400]}
                                        textColor="#ffffffff"
                                        disabled={(status ?? 0) < 3}
                                    /> :
                                    <Button
                                        text="ดาวน์โหลด"
                                        bgColor={"#D7FFD8"}
                                        textColor="#006064"
                                        onClick={handelDownloadFile}
                                    />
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
                                    <Link to={"/" + urlByRole + "/fileattachment/" + id}>
                                        <Button
                                            text="แนบไฟล์"
                                            bgColor={"#FFEBAC"}
                                            textColor="#404040"
                                        />
                                    </Link>
                                }
                            </div>


                            {/* <div className="w-[100px] h-[40px]">
                                <Button
                                    text="ยกเลิกใบงาน"
                                    bgColor={`#FFA4A7`}
                                    textColor="#CF171D"
                                    onClick={() => handleSave("cancel")}
                                />
                            </div> */}

                            <div className="w-[90px] h-[40px]">
                                <Button
                                    text="บันทึก"
                                    bgColor={`${COLORS.GREEN[600]}`}
                                    textColor="#ffffff"
                                    onClick={() => handleSave("save")}
                                />
                            </div>
                        </>)}



                        {(isEdit && INPUT_CONTROL.ENABLED_RM2_MAKER_CHECKER.includes(status ?? 0)) && (<>
                            <div className="w-[65px] h-[40px]">
                                <Button
                                    text="ส่งคืน"
                                    bgColor={"#FFE0B2"}
                                    textColor="#EF6C00"
                                    onClick={() => handleSave("reject")}
                                />
                            </div>
                            <div className="w-[100px] h-[40px]">
                                <Button
                                    text={INPUT_CONTROL.ENABLED_RM2_MAKER.includes(status ?? 0) ? "ส่งคำขอ" : INPUT_CONTROL.ENABLED_RM2_MAKER_CHECKER.includes(status ?? 0) ? "ยืนยันคำขอ" : "ส่งสัญญา"}
                                    bgColor={`${COLORS.GREEN[600]}`}
                                    textColor="#ffffff"
                                    onClick={() => { handleSave("send approve") }}
                                />
                            </div>
                        </>)}
                        {(isEdit && INPUT_CONTROL.ENABLED_RM2.includes(status ?? 0)) && (<>
                            <div className="w-[82px] h-[40px]">
                                <Button
                                    text="ไม่อนุมัติ"
                                    bgColor={"#ffe0b2"}
                                    textColor="#f17e1c"
                                    onClick={() => handleSave("reject approve")}
                                />
                            </div>
                            <div className="w-[100px] h-[40px]">
                                <Button
                                    text="อนุมัติ"
                                    bgColor={`${COLORS.GREEN[600]}`}
                                    textColor="#ffffff"
                                    onClick={() => handleSave("save approve")}
                                />
                            </div>
                        </>)}
                    </div>
                </div>
            </Layout>
            <PopupDialog ref={popupRejectRef} header="ยืนยันส่งคืนคำขอการตรวจสอบสัญญาหลักประกัน" width="w-[500px]">
                <div className="w-full px-4">
                    <BaseForm label="เหตุผลการส่งคืนคำขอการตรวจสอบสัญญาหลักประกัน" required>
                        <textarea value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} className="w-full p-[14px] rounded-[8px] border border-[#CED4DA] bg-[#ffffff] text-[14px] text-[#495057] focus:border-[#16a34a] outline-none"
                            placeholder="เหตุผลการส่งคืนคำขอการตรวจสอบสัญญาหลักประกัน" rows={4}>
                        </textarea>
                    </BaseForm>
                    <div className="flex mt-6 space-x-4 mb-4">
                        <div className="ml-auto flex space-x-4">
                            <Button
                                text="ยกเลิก"
                                bgColor={`${COLORS.BLACK[500]}`}
                                textColor="white"
                                className="p-[12px] text-[16px]"
                                onClick={() => {
                                    popupRejectRef.current?.closePopup()
                                }}
                            />
                            <Button
                                text="ยืนยัน"
                                className="p-[12px] text-[16px]  min-w-[100px]"
                                onClick={handleSaveReject}
                            />
                        </div>
                    </div>
                </div>
            </PopupDialog>
            <PopupDialog ref={popupRejectDraftRef} header="ยืนยันยกเลิกสัญญาหลักประกัน" width="w-[500px]">
                <div className="w-full px-4">
                    {
                        <>
                            <BaseForm label="เหตุผลการยกเลิกใบงานสัญญาหลักประกัน" required>
                                <textarea value={rejectDraftReason} onChange={(e) => setRejectDraftReason(e.target.value)} className="w-full p-[14px] rounded-[8px] border border-[#CED4DA] bg-[#ffffff] text-[14px] text-[#495057] focus:border-[#16a34a] outline-none"
                                    placeholder="เหตุผลการยกเลิกใบงานสัญญาหลักประกัน" rows={4}>
                                </textarea>
                            </BaseForm>
                            <p>
                                หมายเหตุ : ร่างสัญญาที่ไม่อนุมัติยกเลิกใบงานจะกลับไปอยู่สถานะ
                            </p>
                            <p>
                                "อยู่ระหว่างร่างสัญญาหลักประกันทางธุรกิจ"
                            </p>
                            <div className="flex mt-6 space-x-4 mb-4">
                                <div className="ml-auto flex space-x-4">
                                    <Button
                                        text="ยกเลิก"
                                        bgColor={`${COLORS.BLACK[500]}`}
                                        textColor="white"
                                        className="p-[12px] text-[16px]"
                                        onClick={() => {
                                            popupRejectDraftRef.current?.closePopup()
                                        }}
                                    />
                                    <Button
                                        text="ยืนยัน"
                                        className="p-[12px] text-[16px]  min-w-[100px]"
                                        onClick={handleSaveRejectDraft}
                                    />
                                </div>
                            </div>
                        </>
                    }
                </div>
            </PopupDialog>
        </>
    )
}

export default InsuranceregistrationCancelPage;