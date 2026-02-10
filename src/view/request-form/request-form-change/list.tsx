import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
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
import { ICreditProps, IDbd, IinsuranceProps, ILoanContract, IPersonInfo, IRegistrationGetEditResponse, IRegistrationPayload } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { RequestFormChangeForm } from "./requestformchangeform";
import { IAssetItem } from "../../../model/request-form/insuranceregistration/assetitem.model";
import { IFileAttachmentCancelReason, IFileAttachmentPersonReason, IFileAttachmentTemplate } from "../../../model/request-form/fileattachment.model";
import { IUploadSessionRef, UploadSession } from "../../../component/ui/uploadsession.component";
import { Approvalrequestform } from "../businesssecurityagreement/approvalrequestform";
import PersonalGuarantorForm from "../businesssecurityagreement/personalhguarantorform";
import CorporateGuarantorForm from "../businesssecurityagreement/corporateguarantorform";
import { Customercreditform } from "../businesssecurityagreement/customercreditform";
import { Policydetailsform } from "../businesssecurityagreement/policydetailsform";
import { Amountinputform } from "../businesssecurityagreement/amountInputform";
import dayjs, { Dayjs } from "dayjs";
import BaseForm from "../../../component/ui/baseform.component";
import SingleRadio from "../../../component/ui/radiobutton.component";
import { COLORS } from "../../../const/color.const";
import PersonalAddressForm from "./address-section.component";
import PersonalInfoForm from "./personalinfo-section.component";
import RequestFormService from "../../../service/requestform.service";
import { api } from "../../../service/http.service";
import RequestFormFileAttachmentService from "../../../service/requestform-fileattachment.service";
import { IChangeRegistrationOption } from "../../../model/request-form/change/requestformchange.model";
import PersonalDebtorForm from "../businesssecurityagreement/personaldebtorForm";
import PersonalGuarantorInfoForm from "./guarantorinfo-section.component";
import { IRegistrationPayloadForChange } from "../../../model/request-form/change/formchange.model";
import DataTableEdit from "../../../component/ui/datatableedit.component";
import NullContent from "../../../component/nullcontent.component";
import { INPUT_CONTROL } from "../../../const/requestform.const";
import { IDistrictMaster, IPrefixMaster, IProvinceMaster, ISubDistrictMaster } from "../../../model/master/masterdata.model";

type Params = {
    id?: string;
};

const InsuranceregistrationChangePage: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<Params>();
    const [mode, setMode] = useState<"edit" | "view">("view");

    //edit popup ref
    const popupRef = useRef<IPopupRef>(null);

    //control prev or edit
    const [currentEditTarget, setCurrentEditTarget] = useState<number[]>([])
    const [currentEditTargetDialog, setCurrentEditTargetDialog] = useState<number[]>([])

    const [listCkeckBox, setCheckBox] = useState<IChangeRegistrationOption[]>([])
    const [oldStatus, setOldStatus] = useState<number>(); //doc status id 
    const [status, setStatus] = useState<number>(); //doc status id
    const [isEdit, setIsEdit] = useState<boolean>(); //doc editable 

    //old data set
    const [assetId, setAssetId] = useState<number[]>([]);
    const [cbsLoanProductSubTypeId, setCbsLoanProductSubTypeId] = useState<number>();
    const [cbsLoanProductTypeId, setCbsLoanProductTypeId] = useState<number>();
    const [dbd, setDbd] = useState<IDbd>({});
    const [loan, setloan] = useState<ILoanContract>({});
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
    const [approvalDataChange, setApprovalDataChange] = useState<IRegistrationGetEditResponse>({}); //รายละเอียดสัญญาหลักประกันทางธุรกิจ
    const [guarantorDataChange, setGuarantorDataChange] = useState<IPersonInfo[]>([]); //ข้อมูลผู้ให้หลักประกัน
    const [debtorDataChange, setDebtorDataChange] = useState<IPersonInfo>({}); //ข้อมูลลูกหนี้
    const [policyDataChange, setPolicyDataChange] = useState<IAssetItem>({}); // รายละเอียดหลักประกัน
    const [insuranceDataChange, setInsuranceDataChange] = useState<IinsuranceProps>({}); //ผู้ลงนาม

    const [templateChange, setTemplateChange] = useState<IFileAttachmentTemplate[]>([])
    const [cancelReason, setCancelReason] = useState<IFileAttachmentCancelReason[]>([])
    const [personTypes, setPersonTypes] = useState<IFileAttachmentPersonReason[]>([])
    const [selectCancelReason, setSelectCancelReason] = useState<number | undefined>(1)
    const [selectPersonReason, setSelectPersonReason] = useState<number | undefined>(1)
    const [errorTemplateName, setErrorTemplateName] = useState<string[]>([])
    const uploadRefsChange = useRef<Record<string, IUploadSessionRef | null>>({});

    const [submited, setSubmited] = useState<boolean>(false);

    const [policyDataChangeDetail, setPolicyDataChangeDetail] = useState<string>("");

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    const popupRejectRef = useRef<IPopupRef>(null);
    const popupRejectDraftRef = useRef<IPopupRef>(null);
    const [rejectReason, setRejectReason] = useState<string>()
    const [rejectDraftReason, setRejectDraftReason] = useState<string>()
    const [prefixTypeDropDown, setPrefixTypeDropDown] = useState<IPrefixMaster[]>([
    ]);
    const [provinceDropDown, setProvinceDropDown] = useState<IProvinceMaster[]>(
        []
    );

    const [districtDropDown, setDistrictTypeDropDown] = useState<
        IDistrictMaster[]
    >([]);

    const [subDistrictDropDown, setSubDistrictDropDown] = useState<
        ISubDistrictMaster[]
    >([]);


    const [districtOwerDropDown, setDistrictOwerDropDown] = useState<
        IDistrictMaster[]
    >([]);

    const [subDistrictOwerDropDown, setSubDistrictOwerDropDown] = useState<
        ISubDistrictMaster[]
    >([]);

    const location = useLocation();
    const [urlByRole, setUrlByRole] = useState("request-form")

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

        showLoading("จดแก้ไข");
        RequestFormService.getRegistrationChangeById(Number(id))
            .then((res) => {
                setRejectReason(res.rejectReason || '')
                setStatus(res.statusId)
                setOldStatus(res.oldStatus)
                setDbd(res);
                setloan(res);
                setIsEdit(res.isEdit && currentPath.includes("loan-officer") == false)
                setCheckBox(res.changeRegistrationOptions)
                setCurrentEditTarget(res.selectedChangeOptions)
                //forperson
                setGuarantorData(res.oldRequestForm.collacteralOwnerInfos || []);
                setDebtorData(res.oldRequestForm.debtorInfo || {});
                setApprovalData(res.oldRequestForm);
                setCreditData(res.oldRequestForm);
                setInsuranceData({
                    assignedRM1: res.oldRequestForm.assignedRM1,
                    assignedRm2: res.oldRequestForm.assignedRm2,
                    witness1: res.oldRequestForm.witness1,
                    witness_1: res.oldRequestForm.witness_1,
                    assignedRM2: res.oldRequestForm.assignedRM2,
                });
                setPolicyData(res.oldRequestForm.assetItem || {});
                hideLoading("จดแก้ไข")
                if (true) {//download old files
                    showLoading("จดแก้ไข");
                    RequestFormFileAttachmentService.getFileAttachmentTemplate(res.oldRequestForm.requestFormId ?? "").then(res => {
                        const convertLink = [...res.attachmentGroups]
                        const errorTemplates: string[] = []
                        hideLoading("จดแก้ไข")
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
                                                recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
                                                // api.downloadFile("/" + group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link,group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].name).then(newlink => {
                                                //     group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link = newlink
                                                //     recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
                                                //     hideLoading("จดแก้ไข")
                                                // }).catch(error => {
                                                //     console.error(error)
                                                //     recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
                                                //     hideLoading("จดแก้ไข")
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
                        hideLoading("จดแก้ไข")
                    })
                }
                //---------
                showLoading("จดแก้ไข")
                setCbsLoanProductSubTypeId(res.cbsLoanProductSubTypeId)
                setCbsLoanProductTypeId(res.cbsLoanProductTypeId)

                setApprovalDataChange(res)
                setGuarantorDataChange(res.collacteralOwnerInfos || []);
                setDebtorDataChange(res.debtorInfo || {});
                setInsuranceDataChange({
                    assignedRM1: res.assignedRM1,
                    assignedRm2: res.assignedRm2,
                    witness1: res.witness1,
                    witness_1: res.witness_1,
                    assignedRM2: res.assignedRM2,
                });
                setPolicyDataChange(res.assetItem || {});
                setAssetId(res.assetItem?.assetTypeId || [])
                hideLoading("จดแก้ไข");

                if ((res.statusId ?? 0) >= 2) {
                    //get new request template
                    if ((res.statusId ?? 0) >= 3) {
                        showLoading("จดแก้ไข");
                        RequestFormFileAttachmentService.getFileAttachmentTemplate(res.requestFormId ?? "").then(res => {

                            setCancelReason(res.cancelReasons)
                            setPersonTypes(res.personTypes || [])
                            const convertLink = [...res.attachmentGroups]
                            const errorTemplates: string[] = []
                            hideLoading("จดแก้ไข")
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
                                                    // showLoading("จดแก้ไข")
                                                    recursiveGroupChange(group, groupIndex, templateIndex, fileIndex + 1)
                                                    // api.downloadFile("/" + group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link,group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].name).then(newlink => {
                                                    //     group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link = newlink
                                                    //     recursiveGroupChange(group, groupIndex, templateIndex, fileIndex + 1)
                                                    //     hideLoading("จดแก้ไข")
                                                    // }).catch(error => {
                                                    //     console.error(error)
                                                    //     recursiveGroupChange(group, groupIndex, templateIndex, fileIndex + 1)
                                                    //     hideLoading("จดแก้ไข")
                                                    // })
                                                }
                                                else {
                                                    recursiveGroupChange(group, groupIndex, templateIndex + 1, 0)
                                                }
                                            }
                                            else {
                                                if (group[groupIndex].templates[templateIndex].isRequired) {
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
                            setSelectPersonReason(res.personReasonId ?? 1)
                            recursiveGroupChange(res.attachmentGroups, 0, 0, 0)
                        }).catch(err => {
                            error({ title: err.error })
                            hideLoading("จดแก้ไข")
                        })
                    }
                }
            })
            .catch((err) => {
                error({ title: err.error });
                hideLoading("จดแก้ไข");
            });

    }, [mode, id]);

    const handleGetData = () => {
        if (assetId && assetId.length > 0) {
            assetId.forEach((itemId) => {
                showLoading();
                RequestFormService.getRegistrationCreate(itemId, undefined, undefined, 'provinces')
                    .then((res) => {
                        setProvinceDropDown(res.provinces);
                        setDistrictTypeDropDown(res.districts);
                        setSubDistrictDropDown(res.subDistricts);

                        setDistrictOwerDropDown(res.districts);
                        setSubDistrictOwerDropDown(res.subDistricts);
                        // setNationalityDropDown(res.countryClass);
                        setPrefixTypeDropDown(res.prefixs)
                        // setJuristicTypeDropDown(res.juristic)
                        hideLoading();
                    })
                    .catch((err) => {
                        error({ title: err.error });
                        hideLoading();
                    });
            })
        }
    };

    useEffect(() => {
        handleGetData();
    }, [assetId]);

    const lastKeyRef = useRef<string>("");
    const lastSubKeyRef = useRef<string>("");
    const lastGuarDistrictKeyRef = useRef<string>("");
    const lastGuarSubDistrictKeyRef = useRef<string>("");

    useEffect(() => {
        const oldProvinceId = debtorData?.address?.provinceId;
        const newProvinceId = debtorDataChange?.address?.provinceId;

        if (!oldProvinceId && !newProvinceId) return;

        // key เพื่อกันยิงซ้ำโดยไม่จำเป็น
        const key = `${oldProvinceId ?? ""}-${newProvinceId ?? ""}-${districtDropDown.length}`;
        if (lastKeyRef.current === key) return;
        lastKeyRef.current = key;

        const shouldFetch =
            districtDropDown.length === 0 || (newProvinceId && newProvinceId !== oldProvinceId);

        if (!shouldFetch) return;

        (async () => {
            try {
                const [oldRes, newRes] = await Promise.all([
                    oldProvinceId
                        ? RequestFormService.getRegistrationCreate(undefined, oldProvinceId, undefined)
                        : Promise.resolve({ districts: [] as IDistrictMaster[] }),

                    newProvinceId && newProvinceId !== oldProvinceId
                        ? RequestFormService.getRegistrationCreate(undefined, newProvinceId, undefined)
                        : Promise.resolve({ districts: [] as IDistrictMaster[] }),
                ]);

                const merged = mergeUniqueById(
                    oldRes.districts ?? [],
                    newRes.districts ?? [],
                    (d) => d.districtId
                );

                setDistrictTypeDropDown(merged);
            } catch (err: any) {
                error({ title: err?.error ?? "โหลดอำเภอไม่สำเร็จ" });
            }
        })();
    }, [
        debtorData?.address?.provinceId,
        debtorDataChange?.address?.provinceId,
        districtDropDown.length,
    ]);

    useEffect(() => {
        const oldDistrictId = debtorData?.address?.districtId;
        const newDistrictId = debtorDataChange?.address?.districtId;

        if (!oldDistrictId && !newDistrictId) return;

        // กันยิงซ้ำ (โดยเฉพาะกรณี subDistrictDropDown.length เปลี่ยนแล้ว effect วิ่งอีกรอบ)
        const key = `${oldDistrictId ?? ""}-${newDistrictId ?? ""}-${subDistrictDropDown.length}`;
        if (lastSubKeyRef.current === key) return;
        lastSubKeyRef.current = key;

        const shouldFetch =
            subDistrictDropDown.length === 0 || (newDistrictId && newDistrictId !== oldDistrictId);

        if (!shouldFetch) return;

        (async () => {
            try {
                const [oldRes, newRes] = await Promise.all([
                    oldDistrictId
                        ? RequestFormService.getRegistrationCreate(undefined, undefined, oldDistrictId)
                        : Promise.resolve({ subDistricts: [] as ISubDistrictMaster[] }),

                    newDistrictId && newDistrictId !== oldDistrictId
                        ? RequestFormService.getRegistrationCreate(undefined, undefined, newDistrictId)
                        : Promise.resolve({ subDistricts: [] as ISubDistrictMaster[] }),
                ]);

                const merged = mergeUniqueById(
                    oldRes.subDistricts ?? [],
                    newRes.subDistricts ?? [],
                    (s) => s.subDistrictId
                );

                setSubDistrictDropDown(merged);
            } catch (err: any) {
                error({ title: err?.error ?? "โหลดตำบลไม่สำเร็จ" });
            }
        })();
    }, [
        debtorData?.address?.districtId,
        debtorDataChange?.address?.districtId,
        subDistrictDropDown.length,
    ]);



    useEffect(() => {
        const oldList = guarantorData ?? [];
        const newList = guarantorDataChange ?? [];

        const provinceIds = Array.from(
            new Set(
                [...oldList, ...newList]
                    .map((p) => p?.address?.provinceId)
                    .filter((id): id is number => !!id)
            )
        );

        if (provinceIds.length === 0) return;

        const key = `${provinceIds.join(",")}-${districtOwerDropDown.length}`;
        if (lastGuarDistrictKeyRef.current === key) return;
        lastGuarDistrictKeyRef.current = key;

        const shouldFetch = true;
        // ถ้าคุณอยากให้ “เปลี่ยนจังหวัดแล้วโหลดใหม่เสมอ” ให้ใช้ shouldFetch = true;
        if (!shouldFetch) return;

        (async () => {
            try {
                const responses = await Promise.all(
                    provinceIds.map((provinceId) =>
                        RequestFormService.getRegistrationCreate(undefined, provinceId, undefined)
                    )
                );

                const merged = responses.reduce<IDistrictMaster[]>((acc, res) => {
                    return mergeUniqueById(acc, res.districts ?? [], (d) => d.districtId);
                }, []);

                setDistrictOwerDropDown(merged);
            } catch (err: any) {
                error({ title: err?.error ?? "โหลดอำเภอ (ผู้ค้ำ) ไม่สำเร็จ" });
            }
        })();
    }, [
        (guarantorData ?? []).map((x) => x.address?.provinceId ?? "").join(","),
        (guarantorDataChange ?? []).map((x) => x.address?.provinceId ?? "").join(","),
        districtOwerDropDown.length,
    ]);


    useEffect(() => {
        const oldList = guarantorData ?? [];
        const newList = guarantorDataChange ?? [];

        const districtIds = Array.from(
            new Set(
                [...oldList, ...newList]
                    .map((p) => p?.address?.districtId)
                    .filter((id): id is number => !!id)
            )
        );

        if (districtIds.length === 0) return;

        const key = `${districtIds.join(",")}-${subDistrictOwerDropDown.length}`;
        if (lastGuarSubDistrictKeyRef.current === key) return;
        lastGuarSubDistrictKeyRef.current = key;

        const shouldFetch = true;
        // ถ้าอยากให้เปลี่ยนอำเภอแล้วโหลดใหม่เสมอ: const shouldFetch = true;
        if (!shouldFetch) return;

        (async () => {
            try {
                const responses = await Promise.all(
                    districtIds.map((districtId) =>
                        RequestFormService.getRegistrationCreate(undefined, undefined, districtId)
                    )
                );

                const merged = responses.reduce<ISubDistrictMaster[]>((acc, res) => {
                    return mergeUniqueById(acc, res.subDistricts ?? [], (s) => s.subDistrictId);
                }, []);

                setSubDistrictOwerDropDown(merged);
            } catch (err: any) {
                error({ title: err?.error ?? "โหลดตำบล (ผู้ค้ำ) ไม่สำเร็จ" });
            }
        })();
    }, [
        (guarantorData ?? []).map((x) => x.address?.districtId ?? "").join(","),
        (guarantorDataChange ?? []).map((x) => x.address?.districtId ?? "").join(","),
        subDistrictOwerDropDown.length,
    ]);


    console.log("subDistrictOwerDropDown", subDistrictOwerDropDown);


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

    type ForceMode = "save" | "draft" | "cancel" | "reject";

    const validateBeforeSave = (forceMode: ForceMode): string[] => {
        const errorInput: string[] = [];

        const push = (path: string) => {
            errorInput.push(path);
        };

        const forEachGuarantor = (
            cb: (data: any, index: number) => void
        ) => {
            (guarantorDataChange ?? []).forEach((data, index) => {
                if (!data) {
                    push(`collacteralOwnerInfos[${index}]`);
                    return;
                }
                cb(data, index);
            });
        };

        // =========================
        // Section: CollateralOwner (2)
        // =========================
        if (currentEditTarget.includes(2)) {
            if (currentEditTarget.includes(6)) {
                forEachGuarantor((data, index) => {
                    if (!data?.individualInfo?.prefixThId) {
                        push(`collacteralOwnerInfos[${index}].individualInfo.prefixThId`);
                    }
                });
            }

            if (currentEditTarget.includes(7)) {
                forEachGuarantor((data, index) => {
                    if (!data?.individualInfo?.firstNameTh) {
                        push(`collacteralOwnerInfos[${index}].individualInfo.firstNameTh`);
                    }
                });
            }

            if (currentEditTarget.includes(8)) {
                forEachGuarantor((data, index) => {
                    if (!data?.individualInfo?.lastNameTh) {
                        push(`collacteralOwnerInfos[${index}].individualInfo.lastNameTh`);
                    }
                });
            }

            if (currentEditTarget.includes(12)) {
                forEachGuarantor((data, index) => {
                    if (!data?.juristicInfo?.juristicNameTh) {
                        push(`collacteralOwnerInfos[${index}].juristicInfo.juristicNameTh`);
                    }
                });
            }

            if (currentEditTarget.includes(3)) {
                forEachGuarantor((data, index) => {
                    if (!data?.address?.addressNumber) push(`collacteralOwnerInfos[${index}].address.addressNumber`);
                    if (!data?.address?.provinceId) push(`collacteralOwnerInfos[${index}].address.provinceId`);
                    if (!data?.address?.districtId) push(`collacteralOwnerInfos[${index}].address.districtId`);
                    if (!data?.address?.subDistrictId) push(`collacteralOwnerInfos[${index}].address.subDistrictId`);
                    if (!data?.address?.postalCode) push(`collacteralOwnerInfos[${index}].address.postalCode`);
                });
            }
        }



        if (!insuranceDataChange.assignedRm2) {
            errorInput.push("assignedRm2")
        }

        if (!insuranceDataChange.witness1) {
            errorInput.push("witness1")
        }

        // =========================
        // Section: Debtor (4) + Debtor Address (5)
        // =========================
        if (currentEditTarget.includes(4)) {
            const isJuristic = debtorData.personType?.personTypeId === 2;

            if (currentEditTarget.includes(9)) {
                if (!debtorDataChange.individualInfo?.prefixThId) push(`debtorInfo.individualInfo.prefixThId`);
            }
            if (currentEditTarget.includes(10)) {
                if (!debtorDataChange.individualInfo?.firstNameTh) push(`debtorInfo.individualInfo.firstNameTh`);
            }
            if (currentEditTarget.includes(11)) {
                if (!debtorDataChange.individualInfo?.lastNameTh) push(`debtorInfo.individualInfo.lastNameTh`);
            }

            if (isJuristic && currentEditTarget.includes(13)) {
                if (!debtorDataChange.juristicInfo?.juristicNameTh) push(`debtorInfo.juristicInfo.juristicNameTh`);
            }
        }

        if (currentEditTarget.includes(5)) {
            if (!debtorDataChange?.address?.addressNumber) push(`debtorInfo.address.addressNumber`);
            if (!debtorDataChange?.address?.provinceId) push(`debtorInfo.address.provinceId`);
            if (!debtorDataChange?.address?.districtId) push(`debtorInfo.address.districtId`);
            if (!debtorDataChange?.address?.subDistrictId) push(`debtorInfo.address.subDistrictId`);
            if (!debtorDataChange?.address?.postalCode) push(`debtorInfo.address.postalCode`);
        }

        // =========================
        // Section: Asset Items (1)
        // =========================
        if (currentEditTarget.includes(1)) {
            if (approvalData.assetItem?.assetItemClaimRight) {
                policyData.assetItemClaimRight?.forEach((data, index) => {
                    if (!data) return push(`assetItemClaimRight[${index}]`);
                    if (!data.guaranteeBahtAmount) push(`assetItemClaimRight[${index}].guaranteeBahtAmount`);
                    if (!data.contractDate) push(`assetItemClaimRight[${index}].contractDate`);
                    if (!data.claimRightAssetQuantity) push(`assetItemClaimRight[${index}].claimRightAssetQuantity`);
                    if (!data.assetBahtAmount) push(`assetItemClaimRight[${index}].assetBahtAmount`);
                    if (!data.contractTypeId) push(`assetItemClaimRight[${index}].contractTypeId`);
                });
            }

            if (approvalData.assetItem?.assetItemTree) {
                policyData.assetItemTree?.forEach((data, index) => {
                    if (!data) return push(`assetItemTree[${index}]`);

                    if (!data.guaranteeBahtAmount) push(`assetItemTree[${index}].contractTypeId`);
                    if (!data.raiQuantity) push(`assetItemTree[${index}].raiQuantity`);
                    if (!data.squareWaQuantity) push(`assetItemTree[${index}].squareWaQuantity`);
                    if (!data.assetBahtAmount) push(`assetItemTree[${index}].assetBahtAmount`);
                    if (!data.nganQuantity) push(`assetItemTree[${index}].nganQuantity`);
                    if (!data.provinceId) push(`assetItemTree[${index}].provinceId`);
                    if (!data.districtId) push(`assetItemTree[${index}].districtId`);
                    if (!data.subDistrictId) push(`assetItemTree[${index}].subDistrictId`);

                    const treeTypes = data.treeTypes ?? [];
                    if (treeTypes.length < 1) return push(`assetItemTree[${index}].treeTypes`);

                    treeTypes.forEach((t: any, tIndex: number) => {
                        if (!t?.treeTypeId) push(`assetItemTree[${index}].treeTypes[${tIndex}].treeTypeId`);
                        if (t?.treeQuantity === null || t?.treeQuantity === undefined || Number(t.treeQuantity) <= 0) {
                            push(`assetItemTree[${index}].treeTypes[${tIndex}].treeQuantity`);
                        }
                    });
                });
            }

            if (approvalData.assetItem?.assetItemDepositAccount) {
                policyData.assetItemDepositAccount?.forEach((data, index) => {
                    if (!data) return push(`assetItemDepositAccount[${index}]`);
                    if (!data.guaranteeBahtAmount) push(`assetItemDepositAccount[${index}].guaranteeBahtAmount`);
                    if (!data.assetBahtAmount) push(`assetItemDepositAccount[${index}].assetBahtAmount`);
                });
            }

            if (approvalData.assetItem?.assetItemInventoryGoods) {
                policyData.assetItemInventoryGoods?.forEach((data, index) => {
                    if (!data) return push(`assetItemInventoryGoods[${index}]`);
                    if (!data.guaranteeBahtAmount) push(`assetItemInventoryGoods[${index}].guaranteeBahtAmount`);
                    if (!data.assetBahtAmount) push(`assetItemInventoryGoods[${index}].assetBahtAmount`);
                    if (!data.inventoryGoodsQuantity) push(`assetItemInventoryGoods[${index}].inventoryGoodsQuantity`);
                    if (!data.address?.addressNumber) push(`assetItemInventoryGoods[${index}].address.addressNumber`);
                    if (!data.address?.provinceId) push(`assetItemInventoryGoods[${index}].address.provinceId`);
                    if (!data.address?.districtId) push(`assetItemInventoryGoods[${index}].address.districtId`);
                    if (!data.address?.subDistrictId) push(`assetItemInventoryGoods[${index}].address.subDistrictId`);
                });
            }

            if (approvalData.assetItem?.assetItemMachine) {
                policyData.assetItemMachine?.forEach((data, index) => {
                    if (!data) return push(`assetItemMachine[${index}]`);

                    console.log("s", data)

                    // --- base required fields ---
                    if (!data.machineryList) push(`assetItemMachine[${index}].machineryList`);
                    if (!data.machineryType) push(`assetItemMachine[${index}].machineryType`);
                    if (!data.machineName) push(`assetItemMachine[${index}].machineName`);
                    if (!data.machineBrand) push(`assetItemMachine[${index}].machineBrand`);
                    if (!data.machineModel) push(`assetItemMachine[${index}].machineModel`);
                    if (!data.machineSerialNumber) push(`assetItemMachine[${index}].machineSerialNumber`);
                    if (!data.yearOfManufacture) push(`assetItemMachine[${index}].yearOfManufacture`);
                    if (!data.machineQuantity) push(`assetItemMachine[${index}].machineQuantity`);
                    if (!data.assetBahtAmount) push(`assetItemMachine[${index}].assetBahtAmount`);
                    if (!data.guaranteeBahtAmount) push(`assetItemMachine[${index}].guaranteeBahtAmount`);

                    if (!data.address?.addressNumber) push(`assetItemMachine[${index}].address.addressNumber`);
                    if (!data.address?.moo) push(`assetItemMachine[${index}].address.moo`);
                    if (!data.address?.provinceId) push(`assetItemMachine[${index}].address.provinceId`);
                    if (!data.address?.districtId) push(`assetItemMachine[${index}].address.districtId`);
                    if (!data.address?.subDistrictId) push(`assetItemMachine[${index}].address.subDistrictId`);
                    if (!data.address?.postalCode) push(`assetItemMachine[${index}].address.postalCode`);

                    if (!data.countryOfManufacture) push(`assetItemMachine[${index}].countryOfManufacture`);
                    if (!data.machinePurchaseYear) push(`assetItemMachine[${index}].machinePurchaseYear`);
                    if (!data.assetCategory) push(`assetItemMachine[${index}].assetCategory`);
                    if (!data.machineStartDate) push(`assetItemMachine[${index}].machineStartDate`);
                    if (!data.machinePurchaseAmount) push(`assetItemMachine[${index}].machinePurchaseAmount`);
                    if (!data.machineStatus) push(`assetItemMachine[${index}].machineStatus`);

                    // --- conditional required fields ---
                    if (data.isRegisteredNumber === true) {
                        if (!data.machineRegisterationDocumentNumber)
                            push(`assetItemMachine[${index}].machineRegisterationDocumentNumber`);

                        if (!data.registraName)
                            push(`assetItemMachine[${index}].registraName`);

                        if (!data.machineRegisterationDocumentDate)
                            push(`assetItemMachine[${index}].machineRegisterationDocumentDate`);
                    }

                    if (data.isRegisteredNumber === false) {
                        if (!data.machineType)
                            push(`assetItemMachine[${index}].machineType`);

                        if (!data.referenceMachineDocumentDate)
                            push(`assetItemMachine[${index}].referenceMachineDocumentDate`);
                    }
                });
            }


            if (approvalData.assetItem?.assetItemRentalRight) {
                policyData.assetItemRentalRight?.forEach((data, index) => {
                    if (!data) return push(`assetItemRentalRight[${index}]`);

                    if (!data.guaranteeBahtAmount) push(`assetItemRentalRight[${index}].guaranteeBahtAmount`);
                    if (!data.rentalAssetTypeId) push(`assetItemRentalRight[${index}].rentalAssetTypeId`);

                    if (data.rentalAssetTypeId === 6 && !data.rentalAssetTypeOtherDetail) {
                        push(`assetItemRentalRight[${index}].rentalAssetTypeOtherDetail`);
                    }

                    if (!data.contractNumber) push(`assetItemRentalRight[${index}].contractNumber`);
                    if (!data.contractDate) push(`assetItemRentalRight[${index}].contractDate`);
                    if (!data.rentalUnitQuantity) push(`assetItemRentalRight[${index}].rentalUnitQuantity`);
                    if (!data.contractPeriod) push(`assetItemRentalRight[${index}].contractPeriod`);
                    if (!data.assetBahtAmount) push(`assetItemRentalRight[${index}].assetBahtAmount`);

                    if (!data.address?.addressNumber) push(`assetItemRentalRight[${index}].address.addressNumber`);
                    if (!data.address?.provinceId) push(`assetItemRentalRight[${index}].address.provinceId`);
                    if (!data.address?.districtId) push(`assetItemRentalRight[${index}].address.districtId`);
                    if (!data.address?.subDistrictId) push(`assetItemRentalRight[${index}].address.subDistrictId`);
                });
            }
        }

        // =========================
        // Section: Required files
        // =========================
        if (forceMode !== "draft" && (errorTemplateName?.length ?? 0) > 0) {
            push("Required Files is missing");
        }

        return errorInput;
    };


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
                    saveMode === "cancel" ? "ยืนยันการยกเลิกบันทึกร่างสัญญาหลักประกัน" :
                        saveMode === "send approve" ? INPUT_CONTROL.ENABLED_RM2_MAKER.includes(status ?? 0) ? "ยืนยันส่งคำขอการตรวจสอบสัญญาหลักประกัน" : "ยืนยันส่งสัญญาคำขอการตรวจสอบสัญญาหลักประกัน" :
                            saveMode === "save approve" ? "ยืนยันยกเลิกแบบร่างสัญญาหลักประกันทางธรุกิจ" : "",
            message: saveMode === "save" ? "ยืนยันการบันทึกสัญญาหลักประกันใช่หรือไม่ ?" :
                saveMode === "draft" ? "ยืนยันการบันทึกร่างสัญญาหลักประกันใช่หรือไม่ ?" :
                    saveMode === "cancel" ? "ยืนยันการยกเลิกบันทึกร่างสัญญาหลักประกันใช่หรือไม่ ?" :
                        saveMode === "send approve" ? INPUT_CONTROL.ENABLED_RM2_MAKER.includes(status ?? 0) ? "ยืนยันส่งคำขอการตรวจสอบสัญญาหลักประกันใช่หรือไม่ ?" : "ยืนยันส่งสัญญาคำขอการตรวจสอบสัญญาหลักประกันใช่หรือไม่ ?" :
                            saveMode === "save approve" ? (
                                true/*pls logic is not legacy*/ ? "ยืนยันยกเลิกแบบร่างสัญญาหลักประกันทางธรุกิจใช่หรือไม่ ?" : '<p>ยืนยันยกเลิกแบบร่างสัญญาหลักประกันทางธรุกิจใช่หรือไม่ ?</p><p>หมายเหตุ : ร่างสัญญาที่ยกเลิกจะกลับไปอยู่สถานะ "รายการรอสร้างสัญญาหลักประกันทางธรุกิจ"</p>'
                            ) : "",
            onConfirm: () => {
                if (!saveMode) { console.error("Save Mode is missing"); return; }
                showLoading("จดแก้ไข")
                const debtBuffer = { ...debtorData }
                if (currentEditTarget.includes(9)) {
                    if (debtBuffer.individualInfo) debtBuffer.individualInfo.prefixThId = debtorDataChange.individualInfo?.prefixThId
                }
                if (currentEditTarget.includes(10)) {
                    if (debtBuffer.individualInfo) debtBuffer.individualInfo.firstNameTh = debtorDataChange.individualInfo?.firstNameTh
                }
                if (currentEditTarget.includes(11)) {
                    if (debtBuffer.individualInfo) debtBuffer.individualInfo.lastNameTh = debtorDataChange.individualInfo?.lastNameTh
                }
                // debtBuffer.individualInfo

                if (currentEditTarget.includes(13)) {
                    if (debtBuffer.juristicInfo) debtBuffer.juristicInfo.juristicNameTh = debtorDataChange.juristicInfo?.juristicNameTh
                }
                if (currentEditTarget.includes(5)) {
                    debtBuffer.address = debtorDataChange.address
                }
                debtBuffer.debtorId = debtorDataChange.debtorId
                debtBuffer.individualInfo = { ...debtBuffer.individualInfo, individualId: debtorDataChange.individualInfo?.individualId }
                debtBuffer.juristicInfo = { ...debtBuffer.juristicInfo, juristicId: debtorDataChange.juristicInfo?.juristicId }
                debtBuffer.address = { ...debtBuffer.address, addressId: debtorDataChange.address?.addressId }


                const guarantorBuffer = [...guarantorData]
                guarantorBuffer.forEach((guarantor, index) => {
                    if (currentEditTarget.includes(6)) {
                        if (guarantor.individualInfo) guarantor.individualInfo.prefixThId = guarantorDataChange[index].individualInfo?.prefixThId
                    }
                    if (currentEditTarget.includes(7)) {
                        if (guarantor.individualInfo) guarantor.individualInfo.firstNameTh = guarantorDataChange[index].individualInfo?.firstNameTh
                    }
                    if (currentEditTarget.includes(8)) {
                        if (guarantor.individualInfo) guarantor.individualInfo.lastNameTh = guarantorDataChange[index].individualInfo?.lastNameTh
                    }
                    if (currentEditTarget.includes(12)) {
                        if (guarantor.juristicInfo) guarantor.juristicInfo.juristicNameTh = guarantorDataChange[index].juristicInfo?.juristicNameTh
                    }
                    if (currentEditTarget.includes(3)) {
                        guarantor.address = guarantorDataChange[index].address
                    }
                    if (currentEditTarget.includes(3)) {
                        guarantor.juristicInfo = {
                            ...guarantor.juristicInfo,
                            juristicSignatory:
                                guarantorDataChange[index].juristicInfo?.juristicSignatory ?? []
                        };
                    }
                    guarantor.collateralOwnerInfoId = guarantorDataChange[index].collateralOwnerInfoId
                    guarantor.individualInfo = { ...guarantor.individualInfo, individualId: guarantorDataChange[index].individualInfo?.individualId }
                    guarantor.juristicInfo = { ...guarantor.juristicInfo, juristicId: guarantorDataChange[index].juristicInfo?.juristicId }
                    guarantor.address = { ...guarantor.address, addressId: guarantorDataChange[index].address?.addressId }
                })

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
                    assetItem: currentEditTarget.includes(1) ? policyDataChange : policyData,
                    createAt:
                        (approvalData as IRegistrationGetEditResponse)
                            ?.createAt ?? "",
                    dateOfIssue:
                        (approvalData as IRegistrationGetEditResponse)
                            ?.dateOfIssue ?? "",
                    debtorInfo: (currentEditTarget.includes(4) || currentEditTarget.includes(5)) ? debtBuffer : debtorData,
                    collacteralOwnerInfos: ((currentEditTarget.includes(2) || currentEditTarget.includes(3)) ? (guarantorBuffer || []) : (guarantorData || [])),
                    assignedRm2:
                        (insuranceDataChange as IinsuranceProps)
                            ?.assignedRm2,
                    witness1:
                        (insuranceDataChange as IinsuranceProps)
                            ?.witness1,
                    selectedChangeOptions: currentEditTarget
                };

                if (saveMode === "draft" || saveMode === "cancel" || saveMode === "save approve") {
                    let forceMode: "save" | "draft" | "cancel" | "reject" = "draft";

                    if (saveMode === "save approve") forceMode = "save";
                    else if (saveMode === "cancel") forceMode = "cancel";
                    else if (saveMode === "draft") forceMode = "draft";

                    RequestFormService.putRegistrationModeChange(forceMode, payload)
                        .then(() => {
                            popupRef.current?.closePopup();
                            if (saveMode === "draft") success({ title: "บันทึกร่างข้อมูลสำเร็จ" });
                            else {
                                success({ title: "ยกเลิกบันทึกร่างข้อมูลสำเร็จ" });
                            }
                            hideLoading("จดแก้ไข");
                            setTimeout(() => {
                                window.location.reload();
                            }, 500)
                        })
                        .catch((err) => {
                            popupRef.current?.closePopup();
                            error({ title: err.error });
                            hideLoading("จดแก้ไข");
                        });
                }
                else if (saveMode === "save" || saveMode === "send approve") {
                    const forceMode = "save"
                    setSubmited(true)

                    if (status === 3) {
                        const errors = validateBeforeSave("draft");

                        if (errors.length > 0) {
                            console.error("error", errors);

                            popupRef.current?.closePopup();

                            const errorMessage = "กรุณากรอกข้อมูลให้ครบถ้วน";

                            error({
                                message: errorMessage,
                            });
                            hideLoading()
                            return;
                        }

                        RequestFormService.putRegistrationModeChange("draft", payload)
                            .then(() => {
                                popupRef.current?.closePopup();
                                success({ title: "บันทึกข้อมูลสำเร็จ" });
                                hideLoading("จดแก้ไข");
                                setTimeout(() => {
                                    window.location.reload();
                                }, 500)
                            })
                            .catch((err) => {
                                popupRef.current?.closePopup();
                                error({ title: err.error });
                                hideLoading("จดแก้ไข");
                            });

                    } else {
                        const errors = validateBeforeSave(forceMode);

                        if (errors.length > 0) {
                            console.error("error", errors);
                            popupRef.current?.closePopup();

                            const errorMessage = "กรุณากรอกข้อมูลให้ครบถ้วน";

                            error({
                                message: errorMessage,
                            });
                            hideLoading("จดแก้ไข");
                            return;
                        }

                        //call api
                        RequestFormService.putRegistrationModeChange(forceMode, payload)
                            .then(() => {
                                popupRef.current?.closePopup();
                                if (forceMode === "save") success({ title: "บันทึกข้อมูลสำเร็จ" });
                                hideLoading("จดแก้ไข");
                                if ((status ?? 0) < 3) {
                                    setTimeout(() => {
                                        window.location.reload();
                                    }, 500)
                                } else {
                                    navigate((forceMode == "save" || INPUT_CONTROL.ENABLED_RM2_APPROVE.includes(status ?? 0)) && !INPUT_CONTROL.ENABLED_RM2_MAKER.includes(status ?? 0) && !INPUT_CONTROL.ENABLED_RM2_CHECKER.includes(status ?? 0) ? '/request-form' : '/maker-checker-task');
                                }
                            })
                            .catch((err) => {
                                popupRef.current?.closePopup();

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

    const handleResetField = (checkBoxId: number) => {
        //reset logic here
    }
    const handelViewFile = () => {
        showLoading("จดยกเลิก")
        // api.downloadFile("/api/registration/pdf/" + id + "&type=download", 'รายงาน')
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
            .catch((err) => {
                popupRef.current?.closePopup();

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
    const handelDownloadFile = () => {
        showLoading("จดยกเลิก");

        api.downloadFile("/api/registration/pdf/" + id + "?type='download'", "รายงาน")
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

    // console.log("currentEditTarget =", currentEditTarget);
    // console.log("isArray =", Array.isArray(currentEditTarget));
    // console.log("includes 5 =", currentEditTarget?.includes?.(5));


    const handleSaveReject = () => {
        if (rejectReason === undefined || rejectReason === "") return
        showLoading("จดแก้ไข");
        const debtBuffer = { ...debtorData }
        if (currentEditTarget.includes(9)) {
            if (debtBuffer.individualInfo) debtBuffer.individualInfo.prefixThId = debtorDataChange.individualInfo?.prefixThId
        }
        if (currentEditTarget.includes(10)) {
            if (debtBuffer.individualInfo) debtBuffer.individualInfo.firstNameTh = debtorDataChange.individualInfo?.firstNameTh
        }
        if (currentEditTarget.includes(11)) {
            if (debtBuffer.individualInfo) debtBuffer.individualInfo.lastNameTh = debtorDataChange.individualInfo?.lastNameTh
        }
        // debtBuffer.individualInfo

        if (currentEditTarget.includes(13)) {
            if (debtBuffer.juristicInfo) debtBuffer.juristicInfo.juristicNameTh = debtorDataChange.juristicInfo?.juristicNameTh
        }
        if (currentEditTarget.includes(5)) {
            debtBuffer.address = debtorDataChange.address
        }
        debtBuffer.debtorId = debtorDataChange.debtorId
        debtBuffer.individualInfo = { ...debtBuffer.individualInfo, individualId: debtorDataChange.individualInfo?.individualId }
        debtBuffer.juristicInfo = { ...debtBuffer.juristicInfo, juristicId: debtorDataChange.juristicInfo?.juristicId }
        debtBuffer.address = { ...debtBuffer.address, addressId: debtorDataChange.address?.addressId }


        const guarantorBuffer = [...guarantorData]
        guarantorBuffer.forEach((guarantor, index) => {
            if (currentEditTarget.includes(6)) {
                if (guarantor.individualInfo) guarantor.individualInfo.prefixThId = guarantorDataChange[index].individualInfo?.prefixThId
            }
            if (currentEditTarget.includes(7)) {
                if (guarantor.individualInfo) guarantor.individualInfo.firstNameTh = guarantorDataChange[index].individualInfo?.firstNameTh
            }
            if (currentEditTarget.includes(8)) {
                if (guarantor.individualInfo) guarantor.individualInfo.lastNameTh = guarantorDataChange[index].individualInfo?.lastNameTh
            }
            if (currentEditTarget.includes(12)) {
                if (guarantor.juristicInfo) guarantor.juristicInfo.juristicNameTh = guarantorDataChange[index].juristicInfo?.juristicNameTh
            }
            if (currentEditTarget.includes(3)) {
                guarantor.address = guarantorDataChange[index].address
            }
            guarantor.collateralOwnerInfoId = guarantorDataChange[index].collateralOwnerInfoId
            guarantor.individualInfo = { ...guarantor.individualInfo, individualId: guarantorDataChange[index].individualInfo?.individualId }
            guarantor.juristicInfo = { ...guarantor.juristicInfo, juristicId: guarantorDataChange[index].juristicInfo?.juristicId }
            guarantor.address = { ...guarantor.address, addressId: guarantorDataChange[index].address?.addressId }
        })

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
            assetItem: currentEditTarget.includes(1) ? policyDataChange : policyData,
            createAt:
                (approvalData as IRegistrationGetEditResponse)
                    ?.createAt ?? "",
            dateOfIssue:
                (approvalData as IRegistrationGetEditResponse)
                    ?.dateOfIssue ?? "",
            debtorInfo: (currentEditTarget.includes(4) || currentEditTarget.includes(5)) ? debtBuffer : debtorData,
            collacteralOwnerInfos: ((currentEditTarget.includes(2) || currentEditTarget.includes(3)) ? (guarantorBuffer || []) : (guarantorData || [])),
            assignedRm2:
                (insuranceDataChange as IinsuranceProps)
                    ?.assignedRm2,
            witness1:
                (insuranceDataChange as IinsuranceProps)
                    ?.witness1,
            selectedChangeOptions: currentEditTarget
        };

        RequestFormService.putRegistrationModeChange("reject", payload)
            .then(() => {
                popupRef.current?.closePopup();
                success({ title: "ส่งคืนสำเร็จ" });
                hideLoading("จดแก้ไข");
                setTimeout(() => {
                    window.location.reload();
                }, 500)
            })
            .catch((err) => {
                popupRef.current?.closePopup();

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
        showLoading("จดแก้ไข");
        const debtBuffer = { ...debtorData }
        if (currentEditTarget.includes(9)) {
            if (debtBuffer.individualInfo) debtBuffer.individualInfo.prefixThId = debtorDataChange.individualInfo?.prefixThId
        }
        if (currentEditTarget.includes(10)) {
            if (debtBuffer.individualInfo) debtBuffer.individualInfo.firstNameTh = debtorDataChange.individualInfo?.firstNameTh
        }
        if (currentEditTarget.includes(11)) {
            if (debtBuffer.individualInfo) debtBuffer.individualInfo.lastNameTh = debtorDataChange.individualInfo?.lastNameTh
        }
        // debtBuffer.individualInfo

        if (currentEditTarget.includes(13)) {
            if (debtBuffer.juristicInfo) debtBuffer.juristicInfo.juristicNameTh = debtorDataChange.juristicInfo?.juristicNameTh
        }
        if (currentEditTarget.includes(5)) {
            debtBuffer.address = debtorDataChange.address
        }
        debtBuffer.debtorId = debtorDataChange.debtorId
        debtBuffer.individualInfo = { ...debtBuffer.individualInfo, individualId: debtorDataChange.individualInfo?.individualId }
        debtBuffer.juristicInfo = { ...debtBuffer.juristicInfo, juristicId: debtorDataChange.juristicInfo?.juristicId }
        debtBuffer.address = { ...debtBuffer.address, addressId: debtorDataChange.address?.addressId }


        const guarantorBuffer = [...guarantorData]
        guarantorBuffer.forEach((guarantor, index) => {
            if (currentEditTarget.includes(6)) {
                if (guarantor.individualInfo) guarantor.individualInfo.prefixThId = guarantorDataChange[index].individualInfo?.prefixThId
            }
            if (currentEditTarget.includes(7)) {
                if (guarantor.individualInfo) guarantor.individualInfo.firstNameTh = guarantorDataChange[index].individualInfo?.firstNameTh
            }
            if (currentEditTarget.includes(8)) {
                if (guarantor.individualInfo) guarantor.individualInfo.lastNameTh = guarantorDataChange[index].individualInfo?.lastNameTh
            }
            if (currentEditTarget.includes(12)) {
                if (guarantor.juristicInfo) guarantor.juristicInfo.juristicNameTh = guarantorDataChange[index].juristicInfo?.juristicNameTh
            }
            if (currentEditTarget.includes(3)) {
                guarantor.address = guarantorDataChange[index].address
            }
            guarantor.collateralOwnerInfoId = guarantorDataChange[index].collateralOwnerInfoId
            guarantor.individualInfo = { ...guarantor.individualInfo, individualId: guarantorDataChange[index].individualInfo?.individualId }
            guarantor.juristicInfo = { ...guarantor.juristicInfo, juristicId: guarantorDataChange[index].juristicInfo?.juristicId }
            guarantor.address = { ...guarantor.address, addressId: guarantorDataChange[index].address?.addressId }
        })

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
            assetItem: currentEditTarget.includes(1) ? policyDataChange : policyData,
            createAt:
                (approvalData as IRegistrationGetEditResponse)
                    ?.createAt ?? "",
            dateOfIssue:
                (approvalData as IRegistrationGetEditResponse)
                    ?.dateOfIssue ?? "",
            debtorInfo: (currentEditTarget.includes(4) || currentEditTarget.includes(5)) ? debtBuffer : debtorData,
            collacteralOwnerInfos: ((currentEditTarget.includes(2) || currentEditTarget.includes(3)) ? (guarantorBuffer || []) : (guarantorData || [])),
            assignedRm2:
                (insuranceDataChange as IinsuranceProps)
                    ?.assignedRm2,
            witness1:
                (insuranceDataChange as IinsuranceProps)
                    ?.witness1,
            selectedChangeOptions: currentEditTarget
        };



        RequestFormService.putRegistrationModeChange("reject", payload)
            .then(() => {
                popupRef.current?.closePopup();
                success({ title: "ส่งคืนสำเร็จ" });
                hideLoading("จดแก้ไข");
                setTimeout(() => {
                    window.location.reload();
                }, 500)
            })
            .catch((err) => {
                popupRef.current?.closePopup();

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


    const IsStatus =
        status === 5 ||
        status === 9 ||
        status === 10 ||
        status === 13 ||
        oldStatus === 18;

    const getPrefixName = (id?: number) => {
        if (!id) return "-";
        return (
            prefixTypeDropDown.find(p => p.prefixId === id)?.dbdPrefixNameTh
            ?? "-"
        );
    };

    const getOwerPrefixName = (id?: number) => {
        if (!id) return "-";
        return (
            prefixTypeDropDown.find(p => p.prefixId === id)?.dbdPrefixNameTh
            ?? "-"
        );
    };

    const getProvinceName = (id?: number) => {
        if (!id) return "-";
        return provinceDropDown.find(p => p.provinceId === id)?.dbdProvinceName ?? "-";
    };

    const getDistrictName = (id?: number) => {
        console.log("districtDropDown =", districtDropDown.find(d => d.districtId === id)?.dbdDistrictName ?? "-");
        if (!id) return "-";
        return districtDropDown.find(d => d.districtId === id)?.dbdDistrictName ?? "-";
    };

    const getSubDistrictName = (id?: number) => {
        if (!id) return "-";
        return subDistrictDropDown.find(s => s.subDistrictId === id)?.dbdSubDistrictName ?? "-";
    };

    const getOwerDistrictName = (id?: number) => {
        console.log("districtOwerDropDown =", districtOwerDropDown.find(d => d.districtId === id)?.dbdDistrictName ?? "-");
        if (!id) return "-";
        return districtOwerDropDown.find(d => d.districtId === id)?.dbdDistrictName ?? "-";
    };

    const getOwerSubDistrictName = (id?: number) => {
        if (!id) return "-";
        return subDistrictOwerDropDown.find(s => s.subDistrictId === id)?.dbdSubDistrictName ?? "-";
    };


    const mergeUniqueById = <T,>(a: T[], b: T[], getId: (x: T) => number) => {
        const map = new Map<number, T>();
        [...a, ...b].forEach((x) => map.set(getId(x), x));
        return Array.from(map.values());
    };


    const renderAssetItemChangeDetail = () => {
        if (policyDataChange.assetItemDepositAccount?.length) {
            return policyDataChange.assetItemDepositAccount.map((item, index) => (
                <div className="mb-[1rem]" key={`deposit-${index}`}>
                    <p className="font-bold">Collateral Number : {item.cbsCollateralNumber}</p>
                    <p>{item.changeDetail}</p>
                </div>
            ));
        }

        if (policyDataChange.assetItemMachine?.length) {
            return policyDataChange.assetItemMachine.map((item, index) => (
                <div className="mb-[1rem]" key={`machine-${index}`}>
                    <p className="font-bold">Collateral Number : {item.cbsCollateralNumber}</p>
                    <p>{item.changeDetail}</p>
                </div>
            ));
        }

        if (policyDataChange.assetItemTree?.length) {
            return policyDataChange.assetItemTree.map((item, index) => (
                <div className="mb-[1rem]" key={`tree-${index}`}>
                    <p className="font-bold">Collateral Number : {item.cbsCollateralNumber}</p>
                    <p>{item.changeDetail}</p>
                </div>
            ));
        }

        if (policyDataChange.assetItemClaimRight?.length) {
            return policyDataChange.assetItemClaimRight.map((item, index) => (
                <div className="mb-[1rem]" key={`claim-${index}`}>
                    <p className="font-bold">Collateral Number : {item.cbsCollateralNumber}</p>
                    <p>{item.changeDetail}</p>
                </div>
            ));
        }

        if (policyDataChange.assetItemInventoryGoods?.length) {
            return policyDataChange.assetItemInventoryGoods.map((item, index) => (
                <div className="mb-[1rem]" key={`inventory-${index}`}>
                    <p className="font-bold">Collateral Number : {item.cbsCollateralNumber}</p>
                    <p>{item.changeDetail}</p>
                </div>
            ));
        }

        if (policyDataChange.assetItemRentalRight?.length) {
            return policyDataChange.assetItemRentalRight.map((item, index) => (
                <div className="mb-[1rem]" key={`rental-${index}`}>
                    <p className="font-bold">Collateral Number : {item.cbsCollateralNumber}</p>
                    <p>{item.changeDetail}</p>
                </div>
            ));
        }

        return <p className="text-[#868E96]"></p>;
    };



    return (
        <>
            <Layout header="จดแก้ไขสัญญาหลักประกันทางธุรกิจ">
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
                    {IsStatus && rejectReason && (
                        <div className="w-full bg-[#F7C1C3] px-5 py-4 rounded-md flex items-center">
                            <span className="font-semibold mr-1">
                                หมายเหตุการไม่อนุมัติ :
                            </span>
                            <span>{rejectReason}</span>
                        </div>
                    )}
                    <Panel header="ผลข้อมูลการพิจารณาคำขอจาก DBD" defaultOpen={true}>
                        <DBDresponseform onChange={setDbd} value={dbd} status={status} />
                    </Panel>

                    <Panel header="แก้ไขสัญญาหลักประกันทางธุรกิจ" defaultOpen={true}>
                        <RequestFormChangeForm onChange={setloan} value={loan} assetId={assetId} />
                    </Panel>

                    <div className="bg-white border rounded-[12px] overflow-hidden">
                        <div className="flex items-center justify-between cursor-pointer select-none h-[94px]">
                            <div className="w-full flex items-center gap-2 mx-[20px] justify-between">
                                <h3 className="font-bold">การแก้ไขรายการจดทะเบียนสัญญาหลักประกันทางธุรกิจ โดยขอแก้ไขรายการต่าง ดังนี้</h3>

                                {(isEdit && !(INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))) && (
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
                                )}
                            </div>
                        </div>
                        {/*all section*/}
                        <div className={`${currentEditTarget.includes(2) || (currentEditTarget.includes(3)) ? "" : "hidden"} w-full`}>
                            <ShareSection header={"ข้อมูลผู้ให้หลักประกัน"} defaultOpen={true} showDelete={(isEdit && !(INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0)))}
                                onDelete={() => { handleConfirmDelete((currentEditTarget.includes(2) ? 2 : 3)) }}>
                                {/*control by 3add 6pre 7fn 8ln 12jur */}
                                <PersonalGuarantorInfoForm
                                    onChange={setGuarantorDataChange}
                                    value={guarantorDataChange || []}
                                    mode={mode}
                                    id={assetId}
                                    submitedlist={submited}
                                    isEdit={isEdit || false}
                                    control={currentEditTarget}
                                    status={status ?? 0}
                                />
                                <div className="mt-[12px]">รายละเอียดรายการแก้ไขข้อมูลผู้ให้หลักประกัน</div>
                                <div className="p-[14px] rounded-[8px] border border-[#CED4DA] bg-[#F0F0F0] text-[14px] text-[#495057]">
                                    {
                                        guarantorDataChange.map((personInfo, index) => {
                                            return <div className="mb-[1rem]" key={index}>
                                                <p className="font-bold">CIF : {personInfo.cifNumber}</p>

                                                {/*logic here*/}
                                                {
                                                    /*info*/
                                                    <>
                                                        {
                                                            guarantorData[index].individualInfo?.prefixThId !== personInfo.individualInfo?.prefixThId && (
                                                                <p>
                                                                    คำนำหน้าชื่อ แก้ไขจากเดิม{" "}
                                                                    {getOwerPrefixName(guarantorData[index].individualInfo?.prefixThId)}{" "}
                                                                    เป็น{" "}
                                                                    {getOwerPrefixName(personInfo.individualInfo?.prefixThId)}
                                                                </p>
                                                            )
                                                        }
                                                        {/* {(guarantorData[index].individualInfo?.prefixThId !== personInfo.individualInfo?.prefixThId) ? <p>คำนำหน้าชื่อ แก้ไขจากเดิม {guarantorData[index].individualInfo?.prefixThId ?? "-"} เป็น {personInfo.individualInfo?.prefixThId ?? "-"}</p> : <></>} */}
                                                        {(guarantorData[index].individualInfo?.firstNameTh !== personInfo.individualInfo?.firstNameTh) ? <p>ชื่อ แก้ไขจากเดิม {guarantorData[index].individualInfo?.firstNameTh ?? "-"} เป็น {personInfo.individualInfo?.firstNameTh ?? "-"}</p> : <></>}
                                                        {(guarantorData[index].individualInfo?.lastNameTh !== personInfo.individualInfo?.lastNameTh) ? <p>นามสกุล แก้ไขจากเดิม {guarantorData[index].individualInfo?.lastNameTh ?? "-"} เป็น {personInfo.individualInfo?.lastNameTh ?? "-"}</p> : <></>}
                                                        {(guarantorData[index].juristicInfo?.juristicNameTh !== personInfo.juristicInfo?.juristicNameTh) ? <p>นามสกุล แก้ไขจากเดิม {guarantorData[index].juristicInfo?.juristicNameTh ?? "-"} เป็น {personInfo.juristicInfo?.juristicNameTh ?? "-"}</p> : <></>}
                                                    </>
                                                }
                                                {
                                                    /*address */
                                                    <>
                                                        {guarantorData[index].address?.addressNumber !== personInfo.address?.addressNumber ? <p>เลขที่ แก้ไขจากเดิม {guarantorData[index].address?.addressNumber ?? "-"} เป็น {personInfo.address?.addressNumber ?? "-"}</p> : <></>}
                                                        {guarantorData[index].address?.moo !== personInfo.address?.moo ? <p>หมู่ที่ แก้ไขจากเดิม {guarantorData[index].address?.moo ?? "-"} เป็น {personInfo.address?.moo ?? "-"}</p> : <></>}
                                                        {guarantorData[index].address?.building !== personInfo.address?.building ? <p>อาคาร แก้ไขจากเดิม {guarantorData[index].address?.building ?? "-"} เป็น {personInfo.address?.building ?? "-"}</p> : <></>}
                                                        {guarantorData[index].address?.roomNumber !== personInfo.address?.roomNumber ? <p>เลขที่ห้อง แก้ไขจากเดิม {guarantorData[index].address?.roomNumber ?? "-"} เป็น {personInfo.address?.roomNumber ?? "-"}</p> : <></>}
                                                        {guarantorData[index].address?.floor !== personInfo.address?.floor ? <p>ชั้นที่ แก้ไขจากเดิม {guarantorData[index].address?.floor ?? "-"} เป็น {personInfo.address?.floor ?? "-"}</p> : <></>}
                                                        {guarantorData[index].address?.village !== personInfo.address?.village ? <p>หมู่บ้าน แก้ไขจากเดิม {guarantorData[index].address?.village ?? "-"} เป็น {personInfo.address?.village ?? "-"}</p> : <></>}
                                                        {guarantorData[index].address?.alley !== personInfo.address?.alley ? <p>ตรอก/ซอย แก้ไขจากเดิม {guarantorData[index].address?.alley ?? "-"} เป็น {personInfo.address?.alley ?? "-"}</p> : <></>}
                                                        {guarantorData[index].address?.road !== personInfo.address?.road ? <p>ถนน แก้ไขจากเดิม {guarantorData[index].address?.road ?? "-"} เป็น {personInfo.address?.road ?? "-"}</p> : <></>}
                                                        {/* {guarantorData[index].address?.provinceId !== personInfo.address?.provinceId ? <p>จังหวัด แก้ไขจากเดิม {guarantorData[index].address?.provinceId ?? "-"} เป็น {personInfo.address?.provinceId ?? "-"}</p> : <></>} */}
                                                        {guarantorData[index].address?.provinceId !== personInfo.address?.provinceId && (
                                                            <p>
                                                                จังหวัด แก้ไขจากเดิม{" "}
                                                                {getProvinceName(guarantorData[index].address?.provinceId)}{" "}
                                                                เป็น{" "}
                                                                {getProvinceName(personInfo.address?.provinceId)}
                                                            </p>
                                                        )}

                                                        {guarantorData[index].address?.districtId !== personInfo.address?.districtId && (
                                                            <p>
                                                                อำเภอ/เขต แก้ไขจากเดิม{" "}
                                                                {getOwerDistrictName(guarantorData[index].address?.districtId)}{" "}
                                                                เป็น{" "}
                                                                {getOwerDistrictName(personInfo.address?.districtId)}
                                                            </p>
                                                        )}


                                                        {guarantorData[index].address?.subDistrictId !== personInfo.address?.subDistrictId && (
                                                            <p>
                                                                ตำบล/แขวง แก้ไขจากเดิม{" "}
                                                                {getOwerSubDistrictName(guarantorData[index].address?.subDistrictId)}{" "}
                                                                เป็น{" "}
                                                                {getOwerSubDistrictName(personInfo.address?.subDistrictId)}
                                                            </p>
                                                        )}

                                                        {/* {guarantorData[index].address?.districtId !== personInfo.address?.districtId ? <p>อำเภอ/เขต แก้ไขจากเดิม {guarantorData[index].address?.districtId ?? "-"} เป็น {personInfo.address?.districtId ?? "-"}</p> : <></>}
                                                        {guarantorData[index].address?.subDistrictId !== personInfo.address?.subDistrictId ? <p>ตำบล/แขวง แก้ไขจากเดิม {guarantorData[index].address?.subDistrictId ?? "-"} เป็น {personInfo.address?.subDistrictId ?? "-"}</p> : <></>} */}
                                                        {guarantorData[index].address?.postalCode !== personInfo.address?.postalCode ? <p>รหัสไปรษณีย์ แก้ไขจากเดิม {guarantorData[index].address?.postalCode ?? "-"} เป็น {personInfo.address?.postalCode ?? "-"}</p> : <></>}
                                                    </>
                                                }
                                            </div>
                                        })
                                    }
                                </div>


                                {guarantorDataChange.map((person, parent_index) => {
                                    if (person.personType?.personTypeId !== 2) return <NullContent key={parent_index}></NullContent>
                                    return <div key={person.cifNumber ?? parent_index}>
                                        <h3 className="mt-[30px] font-bold ">
                                            ผู้มีอำนาจลงนาม (CIF : {person.cifNumber})
                                        </h3>

                                        <div className="w-full col-span-2">
                                            <DataTableEdit
                                                addButtonText="เพิ่ม"
                                                showAdd={((isEdit && !(INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0)))) && ((person?.juristicInfo?.juristicSignatory?.length ?? 0) < 3)}
                                                showAction={(isEdit && !(INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0)))}
                                                disabled={(!isEdit || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0)))}
                                                addFunction={() => {
                                                    const prev = person?.juristicInfo?.juristicSignatory ?? []

                                                    if (prev.length >= 3) return

                                                    handleChange(["juristicInfo", "juristicSignatory"], parent_index, [
                                                        ...prev,
                                                        { juristicSignatoryID: 0, signatoryName: "", juristicInfoID: 0 },
                                                    ])
                                                }}
                                                showDelete={(isEdit && !(INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0)))}
                                                deleteFunction={(_, index) => {
                                                    const prev = person?.juristicInfo?.juristicSignatory ?? []
                                                    const next = prev.slice()
                                                    next.splice(index, 1)
                                                    handleChange(["juristicInfo", "juristicSignatory"], parent_index, next)
                                                }}
                                                onChange={(newRow, index) => {
                                                    const prev = person?.juristicInfo?.juristicSignatory ?? []
                                                    const next = [...prev]
                                                    next[index] = newRow
                                                    handleChange(["juristicInfo", "juristicSignatory"], parent_index, next)
                                                }}
                                                data={person?.juristicInfo?.juristicSignatory ?? []}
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
                                            />
                                        </div>
                                    </div>
                                })}




                            </ShareSection>
                        </div>

                        <div className={`${currentEditTarget.includes(4) ? "" : "hidden"} w-full`}>
                            <ShareSection header={"ข้อมูลลูกหนี้"} defaultOpen={true} showDelete={(isEdit && !(INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0)))}
                                onDelete={() => { handleConfirmDelete(4) }}>
                                <PersonalInfoForm
                                    value={debtorDataChange}
                                    oldValue={debtorData}
                                    onChange={setDebtorDataChange}
                                    mode={mode}
                                    id={assetId}
                                    isEdit={isEdit || false}
                                    submited={submited}
                                    status={status ?? 0}
                                    control={currentEditTarget} />

                                <div className="mt-[12px]">รายละเอียดรายการแก้ไขข้อมูลลูกหนี้</div>
                                <div className="p-[14px] rounded-[8px] border border-[#CED4DA] bg-[#F0F0F0] text-[14px] text-[#495057]">
                                    {
                                        currentEditTarget.includes(9) &&
                                        debtorData.individualInfo?.prefixThId !== debtorDataChange.individualInfo?.prefixThId && (
                                            <p>
                                                คำนำหน้าชื่อ แก้ไขจากเดิม{" "}
                                                {getPrefixName(debtorData.individualInfo?.prefixThId)}{" "}
                                                เป็น{" "}
                                                {getPrefixName(debtorDataChange.individualInfo?.prefixThId)}
                                            </p>
                                        )
                                    }

                                    {(currentEditTarget.includes(10)) && (debtorData.individualInfo?.firstNameTh !== debtorDataChange.individualInfo?.firstNameTh) ? <p>ชื่อ แก้ไขจากเดิม {debtorData.individualInfo?.firstNameTh ?? "-"} เป็น {debtorDataChange.individualInfo?.firstNameTh ?? "-"}</p> : <></>}
                                    {(currentEditTarget.includes(11)) && (debtorData.individualInfo?.lastNameTh !== debtorDataChange.individualInfo?.lastNameTh) ? <p>นามสกุล แก้ไขจากเดิม {debtorData.individualInfo?.lastNameTh ?? "-"} เป็น {debtorDataChange.individualInfo?.lastNameTh ?? "-"}</p> : <></>}
                                    {(currentEditTarget.includes(13)) && (debtorData.juristicInfo?.juristicNameTh !== debtorDataChange.juristicInfo?.juristicNameTh) ? <p>นามสกุล แก้ไขจากเดิม {debtorData.juristicInfo?.juristicNameTh ?? "-"} เป็น {debtorDataChange.juristicInfo?.juristicNameTh ?? "-"}</p> : <></>}
                                </div>
                            </ShareSection>
                        </div>
                        <div className={`${currentEditTarget.includes(5) ? "" : "hidden"} w-full`}>
                            <ShareSection header={"ข้อมูลที่อยู่ลูกหนี้"} defaultOpen={true} showDelete={(isEdit && !(INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0)))}
                                onDelete={() => { handleConfirmDelete(5) }}>
                                <PersonalAddressForm
                                    value={debtorDataChange}
                                    onChange={setDebtorDataChange}
                                    mode={mode}
                                    isEdit={isEdit || false}
                                    id={assetId}
                                    submited={submited}
                                    status={status ?? 0} />
                                <div className="mt-[12px]">รายละเอียดรายการแก้ไขข้อมูลที่อยู่ลูกหนี้</div>
                                <div className="p-[14px] rounded-[8px] border border-[#CED4DA] bg-[#F0F0F0] text-[14px] text-[#495057]">
                                    {debtorData.address?.addressNumber !== debtorDataChange.address?.addressNumber ? <p>เลขที่ แก้ไขจากเดิม {debtorData.address?.addressNumber ?? "-"} เป็น {debtorDataChange.address?.addressNumber ?? "-"}</p> : <></>}
                                    {debtorData.address?.moo !== debtorDataChange.address?.moo ? <p>หมู่ที่ แก้ไขจากเดิม {debtorData.address?.moo ?? "-"} เป็น {debtorDataChange.address?.moo ?? "-"}</p> : <></>}
                                    {debtorData.address?.building !== debtorDataChange.address?.building ? <p>อาคาร แก้ไขจากเดิม {debtorData.address?.building ?? "-"} เป็น {debtorDataChange.address?.building ?? "-"}</p> : <></>}
                                    {debtorData.address?.roomNumber !== debtorDataChange.address?.roomNumber ? <p>เลขที่ห้อง แก้ไขจากเดิม {debtorData.address?.roomNumber ?? "-"} เป็น {debtorDataChange.address?.roomNumber ?? "-"}</p> : <></>}
                                    {debtorData.address?.floor !== debtorDataChange.address?.floor ? <p>ชั้นที่ แก้ไขจากเดิม {debtorData.address?.floor ?? "-"} เป็น {debtorDataChange.address?.floor ?? "-"}</p> : <></>}
                                    {debtorData.address?.village !== debtorDataChange.address?.village ? <p>หมู่บ้าน แก้ไขจากเดิม {debtorData.address?.village ?? "-"} เป็น {debtorDataChange.address?.village ?? "-"}</p> : <></>}
                                    {debtorData.address?.alley !== debtorDataChange.address?.alley ? <p>ตรอก/ซอย แก้ไขจากเดิม {debtorData.address?.alley ?? "-"} เป็น {debtorDataChange.address?.alley ?? "-"}</p> : <></>}
                                    {debtorData.address?.road !== debtorDataChange.address?.road ? <p>ถนน แก้ไขจากเดิม {debtorData.address?.road ?? "-"} เป็น {debtorDataChange.address?.road ?? "-"}</p> : <></>}
                                    {debtorData.address?.provinceId !== debtorDataChange.address?.provinceId && (
                                        <p>
                                            จังหวัด แก้ไขจากเดิม{" "}
                                            {getProvinceName(debtorData.address?.provinceId)}{" "}
                                            เป็น{" "}
                                            {getProvinceName(debtorDataChange.address?.provinceId)}
                                        </p>
                                    )}

                                    {debtorData.address?.districtId !== debtorDataChange.address?.districtId && (
                                        <p>
                                            อำเภอ/เขต แก้ไขจากเดิม{" "}
                                            {getDistrictName(debtorData.address?.districtId)}{" "}
                                            เป็น{" "}
                                            {getDistrictName(debtorDataChange.address?.districtId)}
                                        </p>
                                    )}

                                    {debtorData.address?.subDistrictId !== debtorDataChange.address?.subDistrictId && (
                                        <p>
                                            ตำบล/แขวง แก้ไขจากเดิม{" "}
                                            {getSubDistrictName(debtorData.address?.subDistrictId)}{" "}
                                            เป็น{" "}
                                            {getSubDistrictName(debtorDataChange.address?.subDistrictId)}
                                        </p>
                                    )}

                                    {debtorData.address?.postalCode !== debtorDataChange.address?.postalCode ? <p>รหัสไปรษณีย์ แก้ไขจากเดิม {debtorData.address?.postalCode ?? "-"} เป็น {debtorDataChange.address?.postalCode ?? "-"}</p> : <></>}
                                </div>
                            </ShareSection>
                        </div>
                        <div className={`${currentEditTarget.includes(1) ? "" : "hidden"} w-full`}>
                            <ShareSection header={"รายละเอียดหลักประกัน"} defaultOpen={true} showDelete={(isEdit && !(INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0)))}
                                onDelete={() => { handleConfirmDelete(1) }}>
                                <Policydetailsform value={policyDataChange} onChange={setPolicyDataChange} id={assetId} isEdit={isEdit || false} status={status} modeChange={true} />
                                <div className="mt-[12px]">รายละเอียดการแก้ไขข้อมูลรายละเอียดหลักประกัน</div>
                                <div className="p-[14px] rounded-[8px] border border-[#CED4DA] bg-[#F0F0F0] text-[14px] text-[#495057]">

                                    {renderAssetItemChangeDetail()}
                                </div>
                            </ShareSection>
                        </div>
                    </div>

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
                        <Approvalrequestform isEdit={false}
                            onChange={(data) => { }}
                            value={approvalData}
                            mode={mode}
                            id={assetId}
                        />
                    </Panel>
                    <Panel header="ข้อมูลผู้ให้หลักประกัน" defaultOpen={false}>
                        <PersonalGuarantorForm
                            submitedlist={submited}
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
                        <Policydetailsform value={policyData} id={assetId} submitedlist={submited} />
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
                                "อยู่ระหว่างร่างสัญญาหลักประกันทางธรุกิจ"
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
        </>)
}

export default InsuranceregistrationChangePage;