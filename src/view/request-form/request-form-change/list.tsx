import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PopupDialog, { IPopupRef } from "../../../component/ui/popupdialog.component";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import Layout from "../../../component/ui/layout.component";
import { Button } from "../../../component/ui/button.component";
import Checkbox from "../../../component/ui/checkbox.component";
import ShareSection from "./share-section.component";
import { useDialog } from "../../../component/ui/dialog.component";
import Panel from "../../../component/ui/panel.component";
import { DBDresponseform } from "../businesssecurityagreement/dbdresponseform";
import { Insuranceform } from "../businesssecurityagreement/insuranceform";
import { ICreditProps, IinsuranceProps, IPersonInfo, IRegistrationGetEditResponse } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { RequestFormChangeForm } from "./requestformchangeform";
import { IAssetItem } from "../../../model/request-form/insuranceregistration/assetitem.model";
import { IFileAttachmentCancelReason, IFileAttachmentTemplate } from "../../../model/request-form/fileattachment.model";
import { IUploadSessionRef, UploadSession } from "../../../component/ui/uploadsession.component";
import { Approvalrequestform } from "../businesssecurityagreement/approvalrequestform";
import PersonalGuarantorForm from "../businesssecurityagreement/personalhguarantorform";
import CorporateGuarantorForm from "../businesssecurityagreement/corporateguarantorform";
import { Customercreditform } from "../businesssecurityagreement/customercreditform";
import { Policydetailsform } from "../businesssecurityagreement/policydetailsform";
import { Amountinputform } from "../businesssecurityagreement/amountInputform";
import BaseForm from "../../../component/ui/baseform.component";
import SingleRadio from "../../../component/ui/radiobutton.component";
import { COLORS } from "../../../const/color.const";
import PersonalAddressForm from "./address-section.component";
import PersonalInfoForm from "./personalinfo-section.component";
import RequestFormService from "../../../service/requestform.service";
import { api } from "../../../service/http.service";
import RequestFormFileAttachmentService from "../../../service/requestform-fileattachment.service";
import { IChangeRegistrationOption } from "../../../model/request-form/change/requestformchange.model";

type Params = {
    id?: string;
};

const InsuranceregistrationChangePage: React.FC = () => {
    const { id } = useParams<Params>();
    const [mode, setMode] = useState<"edit" | "view">("view");

    //edit popup ref
    const popupRef = useRef<IPopupRef>(null);

    //control prev or edit
    const [currentEditTarget, setCurrentEditTarget] = useState<number[]>([])
    const [currentEditTargetDialog, setCurrentEditTargetDialog] = useState<number[]>([])

    const [listCkeckBox, setCheckBox] = useState<IChangeRegistrationOption[]>([])

    const [status, setStatus] = useState<number>(); //doc status id

    //old data set
    const [assetId, setAssetId] = useState<number[]>([]);
    const [cbsLoanProductSubTypeId, setCbsLoanProductSubTypeId] = useState<number>();
    const [cbsLoanProductTypeId, setCbsLoanProductTypeId] = useState<number>();

    const [dbdData, setDbdData] = useState({}); //ผลการตอบกลับจาก DBD
    const [approvalData, setApprovalData] =
        useState<IRegistrationGetEditResponse>({}); //รายละเอียดสัญญาหลักประกันทางธุรกิจ
    const [guarantorData, setGuarantorData] = useState<IPersonInfo[]>([]); //ข้อมูลผู้ให้หลักประกัน
    const [debtorData, setDebtorData] = useState<IPersonInfo>({}); //ข้อมูลลูกหนี้
    const [creditData, setCreditData] = useState<ICreditProps>({}); //ข้อมูลสัญญาเงินกู้
    const [policyData, setPolicyData] = useState<IAssetItem>({}); // รายละเอียดหลักประกัน
    const [amountData, setAmountData] = useState({}); //จำนวนเงินที่ใช้เป็นหลักประกันทุนทรัพย์
    const [insuranceData, setInsuranceData] = useState<IinsuranceProps>({}); //ผู้ลงนาม

    const [template, setTemplate] = useState<IFileAttachmentTemplate[]>([])
    const uploadRefs = useRef<Record<string, IUploadSessionRef | null>>({});

    //new data set
    const [guarantorDataChange, setGuarantorDataChange] = useState<IPersonInfo[]>([]); //ข้อมูลผู้ให้หลักประกัน
    const [debtorDataChange, setDebtorDataChange] = useState<IPersonInfo>({}); //ข้อมูลลูกหนี้
    const [policyDataChange, setPolicyDataChange] = useState<IAssetItem>({}); // รายละเอียดหลักประกัน
    const [insuranceDataChange, setInsuranceDataChange] = useState<IinsuranceProps>({}); //ผู้ลงนาม

    const [templateChange, setTemplateChange] = useState<IFileAttachmentTemplate[]>([])
    const [cancelReason, setCancelReason] = useState<IFileAttachmentCancelReason[]>([])
    const [selectCancelReason, setSelectCancelReason] = useState<number | undefined>(1)
    const [errorTemplateName, setErrorTemplateName] = useState<string[]>([])
    const uploadRefsChange = useRef<Record<string, IUploadSessionRef | null>>({});

    const [downloadUrl, setDownloadUrl] = useState<string>("");
    const [submited, setSubmited] = useState<boolean>(false);

    const [policyDataChangeDetail,setPolicyDataChangeDetail]= useState<string>("");

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    useEffect(() => {
        showLoading();
        RequestFormService.getRegistrationChangeById(Number(id))
            .then((res) => {
                console.log(res)
                setCheckBox(res.changeRegistrationOptions)
                setCurrentEditTarget(res.selectedChangeOptions)

                setDebtorDataChange(res.debtorInfo || {});
                setDebtorData(res.debtorInfo || {});//for test
                setGuarantorDataChange(
                    res.collacteralOwnerInfos ||
                    []
                );
                setInsuranceDataChange({
                    assignedRM1: res.assignedRM1,
                    assignedRM2: res.assignedRM2,
                });
                setPolicyDataChange(res.assetItem || {});

                setAssetId(res.assetItem?.assetTypeId || [])
                hideLoading();

                if ((res.statusId ?? 0) >= 2) { }
            })
            .catch((err) => {
                error({ title: err.error });
                hideLoading();
            });

    }, [mode, id]);

    const handleConfirmDelete = (section: number) => {
        openConfirmDialog({
            title: "ยืนยันการลบข้อมูล",
            message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
            onClose: () => { },
            onConfirm: () => {
                const removeTarget = listCkeckBox.find((target) => (target.changeRegistrationOptionId === section))
                if (removeTarget) {
                    const removeArray: number[] = []
                    removeArray.push(section)
                    removeTarget.subChangeRegistrationOptions?.forEach((child) => {
                        removeArray.push(child.changeRegistrationOptionId)
                    })
                    setCurrentEditTarget(currentEditTarget.filter((item) => { return !removeArray.includes(item) }))
                }
            },
        })
    }

    const handleSave = (saveMode: "save" | "draft" | "cancel") => { }

    const handleResetField = (checkBoxId: number) => {
        //reset logic here
    }

    return (
        <>
            <Layout header="จดแก้ไข/เปลี่ยนแปลงสัญญาหลักประกัน">
                <PopupDialog ref={popupRef} header="รายการแก้ไขสัญญาหลักประกัน" width={"min-w-[500px]"}>
                    <div className="px-[1.5rem] pb-[1.5rem] grid grid-cols-1 gap-[0.7rem]">
                        {listCkeckBox.map((list, index) => {
                            return <div key={index}>
                                <Checkbox
                                    label={list.optionName}
                                    checked={currentEditTargetDialog.includes(list.changeRegistrationOptionId)} bgColor="#009640"
                                    onChange={() => {
                                        if (currentEditTargetDialog.indexOf(list.changeRegistrationOptionId) === -1) {
                                            const checkArray: number[] = []
                                            list.subChangeRegistrationOptions?.forEach((localChild) => {
                                                checkArray.push(localChild.changeRegistrationOptionId)
                                            })
                                            setCurrentEditTargetDialog([...currentEditTargetDialog, list.changeRegistrationOptionId, ...checkArray]);
                                        }
                                        else {
                                            const checkArray: number[] = []
                                            list.subChangeRegistrationOptions?.forEach((localChild) => {
                                                checkArray.push(localChild.changeRegistrationOptionId)
                                            })
                                            setCurrentEditTargetDialog(currentEditTargetDialog.filter((item) => { return item != list.changeRegistrationOptionId && !checkArray.includes(item) }))
                                            //clear all child field
                                            handleResetField(list.changeRegistrationOptionId)
                                        }
                                    }}
                                />
                                {
                                    list.subChangeRegistrationOptions && <div className="pl-[2rem] pt-[0.7rem] grid grid-cols-1 gap-[0.7rem]">
                                        {
                                            list.subChangeRegistrationOptions.map((child, index) => {
                                                return <div key={index}>
                                                    <Checkbox
                                                        label={child.optionName}
                                                        checked={currentEditTargetDialog.includes(child.changeRegistrationOptionId)} bgColor="#009640"
                                                        onChange={() => {
                                                            if (currentEditTargetDialog.indexOf(child.changeRegistrationOptionId) === -1) {
                                                                if (currentEditTargetDialog.indexOf(list.changeRegistrationOptionId) === -1) {
                                                                    setCurrentEditTargetDialog([...currentEditTargetDialog, list.changeRegistrationOptionId, child.changeRegistrationOptionId]);
                                                                }
                                                                else {
                                                                    setCurrentEditTargetDialog([...currentEditTargetDialog, child.changeRegistrationOptionId]);
                                                                }
                                                            }
                                                            else {
                                                                const bufferList = [...currentEditTargetDialog]
                                                                const checkArray: number[] = []
                                                                list.subChangeRegistrationOptions?.forEach((localChild) => {
                                                                    if (child.changeRegistrationOptionId !== localChild.changeRegistrationOptionId) checkArray.push(localChild.changeRegistrationOptionId)
                                                                })

                                                                const hasSome = checkArray.some((id) => bufferList.includes(id));

                                                                if (!hasSome) {
                                                                    setCurrentEditTargetDialog(currentEditTargetDialog.filter((item) => { return (item != child.changeRegistrationOptionId) && (item != list.changeRegistrationOptionId) }))
                                                                }
                                                                else {
                                                                    setCurrentEditTargetDialog(currentEditTargetDialog.filter((item) => { return item != child.changeRegistrationOptionId }))
                                                                }
                                                                //clearfield
                                                                handleResetField(child.changeRegistrationOptionId)
                                                            }
                                                        }}
                                                    />
                                                </div>
                                            })
                                        }
                                    </div>
                                }
                            </div>
                        })}
                        <div className="w-full flex justify-end items-center gap-[1rem]">
                            <div className="w-[71px]">
                                <Button
                                    text={"ยกเลิก"}
                                    bgColor="#6C757E"
                                    textColor="white"
                                    className="p-[12px] text-[16px]"
                                    onClick={() => {
                                        popupRef.current?.closePopup()
                                    }}
                                />
                            </div>
                            <div className="w-[100px]">
                                <Button
                                    text="บันทึก"
                                    className="p-[12px] text-[16px]"
                                    onClick={() => {
                                        setCurrentEditTarget(currentEditTargetDialog)
                                        popupRef.current?.closePopup()
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </PopupDialog>
                <div className="space-y-8 mt-8 px-4">
                    <Panel header="ผลการตอบกลับจาก DBD" defaultOpen={true}>
                        <DBDresponseform />
                    </Panel>

                    <Panel header="แก้ไข/เปลี่ยนแปลงสัญญาหลักประกัน" defaultOpen={true}>
                        <RequestFormChangeForm />
                    </Panel>

                    <div className="bg-white border rounded-[12px] overflow-hidden">
                        <div className="flex items-center justify-between cursor-pointer select-none h-[94px]">
                            <div className="w-full flex items-center gap-2 mx-[20px] justify-between">
                                <h3 className="font-bold">การแก้ไขรายการจดทะเบียนสัญญาหลักประกันทางธุรกิจ โดยขอแก้ไขรายการต่าง ดังนี้</h3>
                                <div className="w-[131px] h-[34px]">
                                    <Button
                                        text="เพิ่มรายการแก้ไข"
                                        textColor="#ffffff"
                                        textSize={14}
                                        onClick={() => {
                                            setCurrentEditTargetDialog(currentEditTarget)
                                            popupRef.current?.openPopup()
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                        {/*all section*/}
                        <div className={`${currentEditTarget.includes(2) || (currentEditTarget.includes(3)) ? "" : "hidden"} w-full`}>
                            <ShareSection header={"ข้อมูลผู้ให้หลักประกัน"} defaultOpen={true}
                                onDelete={() => { handleConfirmDelete((currentEditTarget.includes(2) ? 2 : 3)) }}>
                                This is Section 1 Body
                                <div className="mt-[12px]">รายละเอียดรายการแก้ไขข้อมูลผู้ให้หลักประกัน</div>
                                <div className="p-[14px] rounded-[8px] border border-[#CED4DA] bg-[#F0F0F0] text-[14px] text-[#495057]">

                                </div>
                            </ShareSection>
                        </div>
                        <div className={`${currentEditTarget.includes(4) ? "" : "hidden"} w-full`}>
                            <ShareSection header={"ข้อมูลลูกหนี้"} defaultOpen={true}
                                onDelete={() => { handleConfirmDelete(4) }}>
                                <PersonalInfoForm
                                    value={debtorDataChange}
                                    onChange={setDebtorDataChange}
                                    mode={mode}
                                    id={assetId}
                                    submited={submited} />
                                <div className="mt-[12px]">รายละเอียดรายการแก้ไขข้อมูลลูกหนี้</div>
                                <div className="p-[14px] rounded-[8px] border border-[#CED4DA] bg-[#F0F0F0] text-[14px] text-[#495057]">

                                </div>
                            </ShareSection>
                        </div>
                        <div className={`${currentEditTarget.includes(5) ? "" : "hidden"} w-full`}>
                            <ShareSection header={"ข้อมูลที่อยู่ลูกหนี้"} defaultOpen={true}
                                onDelete={() => { handleConfirmDelete(5) }}>
                                <PersonalAddressForm
                                    value={debtorDataChange}
                                    onChange={setDebtorDataChange}
                                    mode={mode}
                                    id={assetId}
                                    submited={submited} />
                                <div className="mt-[12px]">รายละเอียดรายการแก้ไขข้อมูลที่อยู่ลูกหนี้</div>
                                <div className="p-[14px] rounded-[8px] border border-[#CED4DA] bg-[#F0F0F0] text-[14px] text-[#495057]">
                                    {debtorData.address?.addressNumber !== debtorDataChange.address?.addressNumber ? <p>เลขที่ แก้ไขจากเดิม {debtorData.address?.addressNumber ?? "-"} เป็น {debtorDataChange.address?.addressNumber?? "-"}</p>:<></>}
                                    {debtorData.address?.moo !== debtorDataChange.address?.moo ? <p>หมู่ที่ แก้ไขจากเดิม {debtorData.address?.moo?? "-"} เป็น {debtorDataChange.address?.moo?? "-"}</p>:<></>}
                                    {debtorData.address?.building !== debtorDataChange.address?.building ? <p>อาคาร แก้ไขจากเดิม {debtorData.address?.building?? "-"} เป็น {debtorDataChange.address?.building?? "-"}</p>:<></>}
                                    {debtorData.address?.roomNumber !== debtorDataChange.address?.roomNumber ? <p>เลขที่ห้อง แก้ไขจากเดิม {debtorData.address?.roomNumber?? "-"} เป็น {debtorDataChange.address?.roomNumber?? "-"}</p>:<></>}
                                    {debtorData.address?.floor !== debtorDataChange.address?.floor ? <p>ชั้นที่ แก้ไขจากเดิม {debtorData.address?.floor?? "-"} เป็น {debtorDataChange.address?.floor?? "-"}</p>:<></>}
                                    {debtorData.address?.village !== debtorDataChange.address?.village ? <p>หมู่บ้าน แก้ไขจากเดิม {debtorData.address?.village?? "-"} เป็น {debtorDataChange.address?.village?? "-"}</p>:<></>}
                                    {debtorData.address?.alley !== debtorDataChange.address?.alley ? <p>ตรอก/ซอย แก้ไขจากเดิม {debtorData.address?.alley?? "-"} เป็น {debtorDataChange.address?.alley?? "-"}</p>:<></>}
                                    {debtorData.address?.road !== debtorDataChange.address?.road ? <p>ถนน แก้ไขจากเดิม {debtorData.address?.road?? "-"} เป็น {debtorDataChange.address?.road?? "-"}</p>:<></>}
                                    {debtorData.address?.provinceId !== debtorDataChange.address?.provinceId ? <p>จังหวัด แก้ไขจากเดิม {debtorData.address?.provinceId?? "-"} เป็น {debtorDataChange.address?.provinceId?? "-"}</p>:<></>}
                                    {debtorData.address?.districtId !== debtorDataChange.address?.districtId ? <p>อำเภอ/เขต แก้ไขจากเดิม {debtorData.address?.districtId?? "-"} เป็น {debtorDataChange.address?.districtId?? "-"}</p>:<></>}
                                    {debtorData.address?.subDistrictId !== debtorDataChange.address?.subDistrictId ? <p>ตำบล/แขวง แก้ไขจากเดิม {debtorData.address?.subDistrictId?? "-"} เป็น {debtorDataChange.address?.subDistrictId?? "-"}</p>:<></>}
                                    {debtorData.address?.postalCode !== debtorDataChange.address?.postalCode ? <p>รหัสไปรษณีย์ แก้ไขจากเดิม {debtorData.address?.postalCode?? "-"} เป็น {debtorDataChange.address?.postalCode?? "-"}</p>:<></>}
                                </div>
                            </ShareSection>
                        </div>
                        <div className={`${currentEditTarget.includes(1) ? "" : "hidden"} w-full`}>
                            <ShareSection header={"รายละเอียดหลักประกัน"} defaultOpen={true}
                                onDelete={() => { handleConfirmDelete(1) }}>
                                <Policydetailsform value={policyDataChange} onChange={setPolicyDataChange} id={assetId} />
                                <div className="mt-[12px]">รายละเอียดรายการแก้ไขรายละเอียดหลักประกัน</div>
                                <textarea value={policyDataChangeDetail} onChange={(e)=>setPolicyDataChangeDetail(e.target.value)} className="w-full p-[14px] rounded-[8px] border border-[#CED4DA] bg-[#ffffff] text-[14px] text-[#495057] focus:border-[#16a34a] outline-none"
                                    placeholder="รายละเอียดรายการแก้ไขรายละเอียดหลักประกัน">
                                </textarea>
                            </ShareSection>
                        </div>
                    </div>

                    <Panel header="ผู้ลงนาม" defaultOpen={true}>
                        <Insuranceform onChange={setInsuranceDataChange} value={insuranceDataChange} id={assetId}
                            cbsLoanProductTypeId={cbsLoanProductTypeId}
                            cbsLoanProductSubTypeId={cbsLoanProductSubTypeId} />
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
                                        return <div key={index} className={`${(template.cancelType && template.cancelType.includes(selectCancelReason ?? 0)) ? "hidden" : ""}`}><BaseForm
                                            label={template.templateNameTh}
                                            required={template.isRequired}
                                        >
                                            <UploadSession ref={(el) => { uploadRefs.current[template.templateNameEn] = el; }}
                                                initialFiles={template.attachmentItems} disabled={true} hideUploadArea={true}
                                                required={template.isRequired} ignore={(template.cancelType && template.cancelType.includes(selectCancelReason ?? 0)) ? true : false} />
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
                        <Approvalrequestform
                            onChange={setApprovalData}
                            value={approvalData}
                            mode={mode}
                            id={assetId}
                        />
                    </Panel>
                    <Panel header="ข้อมูลผู้ให้หลักประกัน" defaultOpen={false}>
                        <></>
                    </Panel>
                    <Panel header="ข้อมูลลูกหนี้" defaultOpen={false}>
                        <></>
                    </Panel>
                    <Panel header="ข้อมูลสัญญาเงินกู้" defaultOpen={false}>
                        <Customercreditform
                            assetChecked={policyData}
                            onChange={setCreditData}
                            value={creditData}
                            mode={mode}
                            cbsLoanProductTypeId={cbsLoanProductTypeId}
                            cbsLoanProductSubTypeId={cbsLoanProductSubTypeId}
                        />
                    </Panel>
                    <Panel header="รายละเอียดหลักประกัน" defaultOpen={false}>
                        <Policydetailsform value={policyData} id={assetId} />
                    </Panel>
                    <Panel
                        header="จำนวนเงินที่ใช้เป็นหลักประกันทุนทรัพย์"
                        defaultOpen={false}
                    >
                        <Amountinputform value={policyData} />
                    </Panel>
                    <Panel header="ผู้ลงนาม" defaultOpen={false}>
                        <Insuranceform onChange={setInsuranceData} value={insuranceData} id={assetId}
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
                                    </Panel>
                                </div>
                            </div>
                        })
                    }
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
            </Layout>
        </>)
}

export default InsuranceregistrationChangePage;