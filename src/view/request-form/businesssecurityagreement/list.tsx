import { useState, useRef, useEffect } from "react";

import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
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
import dayjs, { Dayjs } from "dayjs";
import {
  ICreditProps,
  IDbd,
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
import RequestFormFileAttachmentService from "../../../service/requestform-fileattachment.service";
import { IFileAttachmentCancelReason, IFileAttachmentTemplate } from "../../../model/request-form/fileattachment.model";
import SingleRadio from "../../../component/ui/radiobutton.component";
import BaseForm from "../../../component/ui/baseform.component";
import { IUploadSessionRef, UploadSession } from "../../../component/ui/uploadsession.component";
import { create } from "domain";
import { INPUT_CONTROL } from "../../../const/requestform.const";

interface IErrorMessage {

}

type Params = {
  id?: string;
};

const InsuranceregistrationPage: React.FC = () => {
  const { id } = useParams<Params>();
  const navigate = useNavigate();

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

  const [dbdData, setDbdData] = useState({});
  const [approvalData, setApprovalData] =
    useState<IRegistrationGetEditResponse>({}); //รายละเอียดสัญญาหลักประกันทางธุรกิจ
  const [guarantorData, setGuarantorData] = useState<IPersonInfo[]>([]); //ข้อมูลผู้ให้หลักประกัน
  const [debtorData, setDebtorData] = useState<IPersonInfo>({}); //ข้อมูลลูกหนี้
  const [creditData, setCreditData] = useState<ICreditProps>({}); //ข้อมูลสัญญาเงินกู้
  const [rejectReason, setRejectReason] = useState<string>(""); //ข้อมูลสัญญาเงินกู้
  const [policyData, setPolicyData] = useState<IAssetItem>({});
  const [dbd, setDbd] = useState<IDbd>({}); //ผลการตอบกลับจาก DBD
  // รายละเอียดหลักประกัน
  const [amountData, setAmountData] = useState({}); //จํานวนเงินที่ใช้เป็นหลักประกันทุกทรัพย์
  const [insuranceData, setInsuranceData] = useState<IinsuranceProps>({}); //ผู้ลงนาม
  const [submited, setSubmited] = useState<boolean>(false);
  const [status, setStatus] = useState<number>(); //doc status id 
  const [oldStatus, setOldStatus] = useState<number>(); //doc status id 
  const [isEdit, setIsEdit] = useState<boolean>(); //doc status id 

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();

  const popupRejectRef = useRef<IPopupRef>(null);
  const popupRejectDraftRef = useRef<IPopupRef>(null);

  //for files section
  const [template, setTemplate] = useState<IFileAttachmentTemplate[]>([])
  const [cancelReason, setCancelReason] = useState<IFileAttachmentCancelReason[]>([])
  const [selectCancelReason, setSelectCancelReason] = useState<number | undefined>(1)
  const [documentType, setDocumentType] = useState<string>()
  const [filename, setfilename] = useState<string>()
  const uploadRefs = useRef<Record<string, IUploadSessionRef | null>>({});
  const [errorTemplateName, setErrorTemplateName] = useState<string[]>([])

  const [rejectDraftReason, setRejectDraftReason] = useState<string>()

  const location = useLocation();
  const [urlByRole, setUrlByRole] = useState("request-form")

  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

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

    RequestFormService.getRegistrationById(Number(id))
      .then((res) => {
        setStatus(res.statusId)
        setOldStatus(res.oldStatus)
        setIsEdit(res.isEdit && currentPath.includes("loan-officer") == false)
        setRejectReason(res.rejectReason || '')
        setApprovalData(res);
        setCreditData(res);
        setDbd(res);
        setDebtorData(res.debtorInfo || {});
        setGuarantorData(
          res.collacteralOwnerInfos ||
          []
        );
        setfilename(res.fileName)
        setInsuranceData({
          assignedRM1: res.assignedRM1,
          assignedRm2: res.assignedRm2,
          witness1: res.witness1,
          witness_1: res.witness_1,
          assignedRM2: res.assignedRM2
          // payarn: ... (ถ้ามีใน res ก็ใส่)
        });
        setPolicyData(res.assetItem || {});
        setCbsLoanProductSubTypeId(res.cbsLoanProductSubTypeId)
        setCbsLoanProductTypeId(res.cbsLoanProductTypeId)
        setAssetId(res.assetItem?.assetTypeId || [])

        if ((res.statusId ?? 0) >= 2) {
          if ((res.statusId ?? 0) >= 3) {
            RequestFormFileAttachmentService.getFileAttachmentTemplate(id ?? "").then(res => {
              const convertLink = [...res.attachmentGroups]
              const errorTemplates: string[] = []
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
                          //   group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link = newlink
                          //   recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
                          // }).catch(error => {
                          //   console.error(error)
                          //   recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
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
                  if (errorTemplates.length) {
                    setErrorTemplateName([...errorTemplates])
                  }
                }
              }
              recursiveGroup(res.attachmentGroups, 0, 0, 0)
              setSelectCancelReason(res.cancelReasonId ?? 1)
              setCancelReason(res.cancelReasons)
              setStatus(res.statusId)
              setDocumentType(res.requestType)
            }).catch(err => {
              error({ title: err.error })
            })
          }
        }
      })
      .catch((err) => {
        error({ title: err.error });
      });

  }, [mode, id]);

  const validateBeforeSave = (forceMode: "save" | "draft" | "cancel" | "reject"): string[] => {
    const errorInput: string[] = []

    const Is = cbsLoanProductTypeId === 10 && cbsLoanProductSubTypeId === 46 || cbsLoanProductTypeId === 3 && cbsLoanProductSubTypeId === 23

    if (!approvalData.branchId) {
      errorInput.push("branchId")
    }

    if (!approvalData.dateOfIssue) {
      errorInput.push("dateOfIssue")
    }

    if (!approvalData.createAt) {
      errorInput.push("createAt")
    }


    if (!insuranceData.assignedRm2) {
      errorInput.push("assignedRm2")
    }

    if (!insuranceData.witness1) {
      errorInput.push("witness1")
    }

    if (Is) {
      if (!creditData.guaranteeOfficer) {
        errorInput.push("guaranteeOfficer")
      }
    }

    if (!Is) {
      if (!creditData.loanContractDocumentName) {
        errorInput.push("loanContractDocumentName")
      }
    }

    // if (!creditData.loanContractDocumentName) {
    //   errorInput.push("loanContractDocumentName")
    // }

    if (!Is) {
      if (!creditData.loanContractDate) {
        errorInput.push("loanContractDate")
      }
    }

    if (approvalData.debtorInfo) {

      const Is = debtorData.personType?.personTypeId === 2

      if (!approvalData.debtorInfo) {
        errorInput.push(`debtorInfo`)
      }

      if (Is) {
        if (!debtorData.juristicInfo?.juristicTypeId) {
          errorInput.push(
            `juristicInfo.juristicTypeId`
          )
        }

        if (!debtorData.juristicInfo?.juristicNameTh) {
          errorInput.push(
            `juristicInfo.juristicNameTh`
          )
        }

        if (!debtorData.juristicInfo?.registrationNumber) {
          errorInput.push(
            `juristicInfo.juristicNameTh`
          )
        }

        if (!debtorData.juristicInfo?.phoneNumber) {
          errorInput.push(
            `juristicInfo.phoneNumber`
          )
        }
      } else {
        if (!debtorData.individualInfo?.phoneNumber) {
          errorInput.push(
            `individualInfo.phoneNumber`
          )
        }
      }

      if (!debtorData.address?.addressNumber) {
        errorInput.push(
          `address.addressNumber`
        )
      }

      if (!debtorData.address?.provinceId) {
        errorInput.push(
          `address.provinceId`
        )
      }

      if (!debtorData.address?.districtId) {
        errorInput.push(
          `address.districtId`
        )
      }

      if (!debtorData.address?.subDistrictId) {
        errorInput.push(
          `address.subDistrictId`
        )
      }

      if (!debtorData.address?.postalCode) {
        errorInput.push(
          `address.postalCode`
        )
      }



    }

    if (approvalData.collacteralOwnerInfos) {

      guarantorData.forEach((data, index) => {
        if (!data) {
          errorInput.push(`collacteralOwnerInfos[${index}]`)
          return
        }

        const isJuristic = data.personType?.personTypeId === 2

        if (isJuristic) {
          if (!data.juristicInfo?.juristicTypeId) {
            errorInput.push(
              `collacteralOwnerInfos[${index}].juristicInfo.juristicTypeId`
            )
          }

          if (!data.juristicInfo?.juristicNameTh) {
            errorInput.push(
              `collacteralOwnerInfos[${index}].juristicInfo.juristicNameTh`
            )
          }

          if (!data.juristicInfo?.registrationNumber) {
            errorInput.push(
              `collacteralOwnerInfos[${index}].juristicInfo.registrationNumber`
            )
          }

          if (!data.juristicInfo?.phoneNumber) {
            errorInput.push(
              `collacteralOwnerInfos[${index}].juristicInfo.phoneNumber`
            )
          }

          if ((data.juristicInfo?.juristicSignatory?.length ?? 0) < 1) {
            errorInput.push(`collacteralOwnerInfos[${index}].juristicInfo.juristicSignatory`)
          }


        } else {
          if (!data.individualInfo?.phoneNumber) {
            errorInput.push(
              `collacteralOwnerInfos[${index}].individualInfo.phoneNumber`
            )
          }
        }

        // validations อื่น ๆ เหมือนเดิม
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


      })


    }

    if (approvalData.assetItem?.assetItemClaimRight) {
      policyData.assetItemClaimRight?.forEach((data, index) => {
        if (!data) {
          errorInput.push(`assetItemClaimRight[${index}]`)
          return
        }
        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemClaimRight[${index}].guaranteeBahtAmount`
          )
        }

        if (!data.contractDate) {
          errorInput.push(
            `assetItemClaimRight[${index}].contractDate`
          )
        }

        if (!data.claimRightAssetQuantity) {
          errorInput.push(
            `assetItemClaimRight[${index}].claimRightAssetQuantity`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemClaimRight[${index}].assetBahtAmount`
          )
        }

        if (!data.contractTypeId) {
          errorInput.push(
            `assetItemClaimRight[${index}].contractTypeId`
          )
        }

        if (data.contractTypeId === 2) {
          if (!data.nonSpecificDebtorDetail) {
            errorInput.push(`assetItemClaimRight[${index}].nonSpecificDebtorDetail`);
          }
        }
      })
    }


    if (approvalData.assetItem?.assetItemTree) {
      policyData.assetItemTree?.forEach((data, index) => {
        if (!data) {
          errorInput.push(`assetItemTree[${index}]`)
          return
        }
        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemTree[${index}].contractTypeId`
          )
        }

        if (!data.raiQuantity) {
          errorInput.push(
            `assetItemTree[${index}].raiQuantity`
          )
        }

        if (!data.squareWaQuantity) {
          errorInput.push(
            `assetItemTree[${index}].squareWaQuantity`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemTree[${index}].assetBahtAmount`
          )
        }

        if (!data.nganQuantity) {
          errorInput.push(
            `assetItemTree[${index}].nganQuantity`
          )
        }

        if (!data.provinceId) {
          errorInput.push(
            `assetItemTree[${index}].provinceId`
          )
        }

        if (!data.districtId) {
          errorInput.push(
            `assetItemTree[${index}].districtId`
          )
        }

        if (!data.subDistrictId) {
          errorInput.push(
            `assetItemTree[${index}].subDistrictId`
          )
        }

        const treeTypes = data.treeTypes ?? [];

        if (treeTypes.length < 1) {
          errorInput.push(`assetItemTree[${index}].treeTypes`)
          return
        }

        treeTypes.forEach((t, tIndex) => {
          if (!t?.treeTypeId) {
            errorInput.push(`assetItemTree[${index}].treeTypes[${tIndex}].treeTypeId`)
          }
          if (t?.treeQuantity === null || t?.treeQuantity === undefined || Number(t.treeQuantity) <= 0) {
            errorInput.push(`assetItemTree[${index}].treeTypes[${tIndex}].treeQuantity`)
          }
        })
      })
    }

    if (approvalData.assetItem?.assetItemDepositAccount) {
      policyData.assetItemDepositAccount?.forEach((data, index) => {
        if (!data) {
          errorInput.push(`assetItemDepositAccount[${index}]`)
          return
        }
        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemDepositAccount[${index}].guaranteeBahtAmount`
          )
        }

        if (!data.depositAccountTypeId) {
          errorInput.push(
            `assetItemDepositAccount[${index}].depositAccountTypeId`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemDepositAccount[${index}].assetBahtAmount`
          )
        }
      })
    }


    if (approvalData.assetItem?.assetItemInventoryGoods) {
      policyData.assetItemInventoryGoods?.forEach((data, index) => {
        if (!data) {
          errorInput.push(`assetItemInventoryGoods[${index}]`)
          return
        }
        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemInventoryGoods[${index}].guaranteeBahtAmount`
          )
        }
        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemInventoryGoods[${index}].assetBahtAmount`
          )
        }
        if (!data.inventoryGoodsQuantity) {
          errorInput.push(
            `assetItemInventoryGoods[${index}].inventoryGoodsQuantity`
          )
        }
        if (!data.address?.addressNumber) {
          errorInput.push(
            `assetItemInventoryGoods[${index}].address?.addressNumber`
          )
        }
        if (!data.address?.provinceId) {
          errorInput.push(
            `assetItemInventoryGoods[${index}].address?.provinceId`
          )
        }
        if (!data.address?.districtId) {
          errorInput.push(
            `assetItemInventoryGoods[${index}].address?.districtId`
          )
        }
        if (!data.address?.subDistrictId) {
          errorInput.push(
            `assetItemInventoryGoods[${index}].address?.subDistrictId`
          )
        }
      })
    }

    if (approvalData.assetItem?.assetItemMachine) {
      policyData.assetItemMachine?.forEach((data, index) => {
        if (!data) {
          errorInput.push(`assetItemMachine[${index}]`);
          return;
        }

        // --- base required fields ---
        if (!data.machineryList) errorInput.push(`assetItemMachine[${index}].machineryList`);
        if (!data.machineryType) errorInput.push(`assetItemMachine[${index}].machineryType`);
        if (!data.machineName) errorInput.push(`assetItemMachine[${index}].machineName`);
        if (!data.machineBrand) errorInput.push(`assetItemMachine[${index}].machineBrand`);
        if (!data.machineModel) errorInput.push(`assetItemMachine[${index}].machineModel`);
        if (!data.machineSerialNumber) errorInput.push(`assetItemMachine[${index}].machineSerialNumber`);
        if (!data.yearOfManufacture) errorInput.push(`assetItemMachine[${index}].yearOfManufacture`);
        if (!data.machineQuantity) errorInput.push(`assetItemMachine[${index}].machineQuantity`);
        if (!data.assetBahtAmount) errorInput.push(`assetItemMachine[${index}].assetBahtAmount`);
        if (!data.guaranteeBahtAmount) errorInput.push(`assetItemMachine[${index}].guaranteeBahtAmount`);


        if (!data.address?.addressNumber)
          errorInput.push(`assetItemMachine[${index}].address.addressNumber`);
        if (!data.address?.moo)
          errorInput.push(`assetItemMachine[${index}].address.moo`);
        if (!data.address?.provinceId)
          errorInput.push(`assetItemMachine[${index}].address.provinceId`);
        if (!data.address?.districtId)
          errorInput.push(`assetItemMachine[${index}].address.districtId`);
        if (!data.address?.subDistrictId)
          errorInput.push(`assetItemMachine[${index}].address.subDistrictId`);
        if (!data.address?.postalCode)
          errorInput.push(`assetItemMachine[${index}].address.postalCode`);

        if (!data.countryOfManufacture)
          errorInput.push(`assetItemMachine[${index}].countryOfManufacture`);
        if (!data.machinePurchaseYear)
          errorInput.push(`assetItemMachine[${index}].machinePurchaseYear`);
        if (!data.assetCategory)
          errorInput.push(`assetItemMachine[${index}].assetCategory`);
        if (!data.machineStartDate)
          errorInput.push(`assetItemMachine[${index}].machineStartDate`);
        if (!data.machinePurchaseAmount)
          errorInput.push(`assetItemMachine[${index}].machinePurchaseAmount`);
        if (!data.machineStatus)
          errorInput.push(`assetItemMachine[${index}].machineStatus`);

        // --- conditional required fields ---
        if (data.isRegisteredNumber === true && !data.machineRegisterationDocumentNumber) {
          errorInput.push(`assetItemMachine[${index}].machineRegisterationDocumentNumber`);
        }

        if (data.isRegisteredNumber === true && !data.registraName) {
          errorInput.push(`assetItemMachine[${index}].registraName`);
        }

        if (data.isRegisteredNumber === true && !data.machineRegisterationDocumentDate) {
          errorInput.push(`assetItemMachine[${index}].machineRegisterationDocumentDate`);
        }

        // if (!data.registraName) errorInput.push(`assetItemMachine[${index}].registraName`);

        if (data.isRegisteredNumber === false && !data.machineType) {
          errorInput.push(`assetItemMachine[${index}].machineType`);
        }

        if (data.isRegisteredNumber === false && !data.referenceMachineDocumentDate) {
          errorInput.push(`assetItemMachine[${index}].referenceMachineDocumentDate`);
        }
      });
    }

    if (approvalData.assetItem?.assetItemRentalRight) {
      policyData.assetItemRentalRight?.forEach((data, index) => {
        if (!data) {
          errorInput.push(`assetItemRentalRight[${index}]`)
          return
        }

        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemRentalRight[${index}].guaranteeBahtAmount`
          )
        }

        if (!data.rentalTypeId) {
          errorInput.push(
            `assetItemRentalRight[${index}].rentalTypeId`
          )
        }

        if (!data.rentalAssetTypeId) {
          errorInput.push(
            `assetItemRentalRight[${index}].rentalAssetTypeId`
          )
        }

        if (data.rentalAssetTypeId === 6) {
          if (!data.rentalAssetTypeOtherDetail) {
            errorInput.push(
              `assetItemRentalRight[${index}].rentalAssetTypeOtherDetail`
            )
          }
        }

        if (!data.contractNumber) {
          errorInput.push(
            `assetItemRentalRight[${index}].contractNumber`
          )
        }

        if (!data.contractDate) {
          errorInput.push(
            `assetItemRentalRight[${index}].contractDate`
          )
        }

        if (!data.rentalUnitQuantity) {
          errorInput.push(
            `assetItemRentalRight[${index}].rentalUnitQuantity`
          )
        }

        if (!data.contractPeriod) {
          errorInput.push(
            `assetItemRentalRight[${index}].contractPeriod`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemRentalRight[${index}].assetBahtAmount`
          )
        }

        if (!data.address?.addressNumber) {
          errorInput.push(
            `assetItemRentalRight[${index}].address.addressNumber`
          )
        }

        if (!data.address?.provinceId) {
          errorInput.push(
            `assetItemRentalRight[${index}].address.provinceId`
          )
        }

        if (!data.address?.districtId) {
          errorInput.push(
            `assetItemRentalRight[${index}].address.districtId`
          )
        }

        if (!data.address?.subDistrictId) {
          errorInput.push(
            `assetItemRentalRight[${index}].address.subDistrictId`
          )
        }
      })
    }

    if (approvalData.assetItem?.assetItemBussiness) {
      policyData.assetItemBussiness?.forEach((data, index) => {
        if (!data) {
          errorInput.push(`assetItemBussiness[${index}]`)
          return
        }

        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemBussiness[${index}].guaranteeBahtAmount`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemBussiness[${index}].assetBahtAmount`
          )
        }

        if (!data.address?.provinceId) {
          errorInput.push(
            `assetItemBussiness[${index}].address.provinceId`
          )
        }

        if (!data.address?.districtId) {
          errorInput.push(
            `assetItemBussiness[${index}].address.districtId`
          )
        }

        if (!data.address?.subDistrictId) {
          errorInput.push(
            `assetItemBussiness[${index}].address.subDistrictId`
          )
        }

        if (!data.address?.postalCode) {
          errorInput.push(
            `assetItemBussiness[${index}].address.postalCode`
          )
        }

        if (!data.juristicTypeId) {
          errorInput.push(
            `assetItemBussiness[${index}].juristicTypeId`
          )
        }

        if (!data.juristicNameTh) {
          errorInput.push(
            `assetItemBussiness[${index}].juristicNameTh`
          )
        }

      })
    }

    if (approvalData.assetItem?.assetItemAircraft) {
      policyData.assetItemAircraft?.forEach((data, index) => {
        if (!data) {
          errorInput.push(`assetItemAircraft[${index}]`)
          return
        }

        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemAircraft[${index}].guaranteeBahtAmount`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemAircraft[${index}].assetBahtAmount`
          )
        }

        if (!data.address?.provinceId) {
          errorInput.push(
            `assetItemAircraft[${index}].address.provinceId`
          )
        }

        if (!data.address?.districtId) {
          errorInput.push(
            `assetItemAircraft[${index}].address.districtId`
          )
        }

        if (!data.address?.subDistrictId) {
          errorInput.push(
            `assetItemAircraft[${index}].address.subDistrictId`
          )
        }

        if (!data.address?.postalCode) {
          errorInput.push(
            `assetItemAircraft[${index}].address.postalCode`
          )
        }

      })
    }

    if (approvalData.assetItem?.assetItemBeastOfBurden) {
      policyData.assetItemBeastOfBurden?.forEach((data, index) => {
        if (!data) {
          errorInput.push(`assetItemBeastOfBurden[${index}]`)
          return
        }

        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemBeastOfBurden[${index}].guaranteeBahtAmount`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemBeastOfBurden[${index}].assetBahtAmount`
          )
        }
      })
    }

    if (approvalData.assetItem?.assetItemCar) {
      policyData.assetItemCar?.forEach((data, index) => {

        const Irn = data.isRegisteredNumber === true

        if (!data) {
          errorInput.push(`assetItemCar[${index}]`)
          return
        }

        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemCar[${index}].guaranteeBahtAmount`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemCar[${index}].assetBahtAmount`
          )
        }

        if (!data.address?.provinceId) {
          errorInput.push(
            `assetItemCar[${index}].address.provinceId`
          )
        }

        if (!data.address?.districtId) {
          errorInput.push(
            `assetItemCar[${index}].address.districtId`
          )
        }

        if (!data.address?.subDistrictId) {
          errorInput.push(
            `assetItemCar[${index}].address.subDistrictId`
          )
        }

        if (!data.address?.postalCode) {
          errorInput.push(
            `assetItemCar[${index}].address.postalCode`
          )
        }

        if (!data.carTypeId) {
          errorInput.push(
            `assetItemCar[${index}].carTypeId`
          )
        }

        if (!data.carBrand) {
          errorInput.push(
            `assetItemCar[${index}].carBrand`
          )
        }

        if (!data.chassisNumber) {
          errorInput.push(
            `assetItemCar[${index}].chassisNumber`
          )
        }

        if (!data.engineNumber) {
          errorInput.push(
            `assetItemCar[${index}].engineNumber`
          )
        }

        if (Irn && !data.carPlateNumber) {
          errorInput.push(`assetItemCar[${index}].carPlateNumber`);
        }

        if (Irn && !data.provinceId) {
          errorInput.push(`assetItemCar[${index}].provinceId`);
        }

        if (Irn && !data.carRegisteredDate) {
          errorInput.push(`assetItemCar[${index}].carRegisteredDate`);
        }

        if (Irn && !data.registraName) {
          errorInput.push(`assetItemCar[${index}].registraName`);
        }

        if (Irn && !data.referenceCarDocumentDate) {
          errorInput.push(`assetItemCar[${index}].referenceCarDocumentDate`);
        }

        if (!Irn && !data.referenceCarDocumentTypeId) {
          errorInput.push(`assetItemCar[${index}].referenceCarDocumentTypeId`);
        }

        if (data.referenceCarDocumentTypeId === 5 && !data.referenceCarDocumentOtherDetail) {
          errorInput.push(`assetItemCar[${index}].referenceCarDocumentOtherDetail`);
        }

      })
    }

    if (approvalData.assetItem?.assetItemIntellectualProperty) {
      policyData.assetItemIntellectualProperty?.forEach((data, index) => {
        if (!data) {
          errorInput.push(`assetItemIntellectualProperty[${index}]`)
          return
        }

        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemIntellectualProperty[${index}].guaranteeBahtAmount`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemIntellectualProperty[${index}].assetBahtAmount`
          )
        }

        if (!data.intellectualPropertyTypeId) {
          errorInput.push(
            `assetItemIntellectualProperty[${index}].intellectualPropertyTypeId`
          )
        }

        if (!data.intellectualPropertyRequestNumber) {
          errorInput.push(
            `assetItemIntellectualProperty[${index}].intellectualPropertyRequestNumber`
          )
        }

        if (!data.intellectualPropertyRegisteredNumber) {
          errorInput.push(
            `assetItemIntellectualProperty[${index}].intellectualPropertyRegisteredNumber`
          )
        }

        if (!data.registeredCountryId) {
          errorInput.push(
            `assetItemIntellectualProperty[${index}].registeredCountryId`
          )
        }

        if (!data.registraName) {
          errorInput.push(
            `assetItemIntellectualProperty[${index}].registraName`
          )
        }

        if (data.intellectualPropertyTypeId === 6 && !data.intellectualPropertyTypeOtherDetail) {
          errorInput.push(`assetItemIntellectualProperty[${index}].intellectualPropertyTypeOtherDetail`);
        }
      })
    }

    if (approvalData.assetItem?.assetItemOtherAsset) {
      policyData.assetItemOtherAsset?.forEach((data, index) => {
        if (!data) {
          errorInput.push(`assetItemOtherAsset[${index}]`)
          return
        }

        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemOtherAsset[${index}].guaranteeBahtAmount`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemOtherAsset[${index}].assetBahtAmount`
          )
        }
      })
    }

    if (approvalData.assetItem?.assetItemProperty) {
      policyData.assetItemProperty?.forEach((data, index) => {
        const docType = data?.propertyDocumentTypeId;

        if (!data) {
          errorInput.push(`assetItemProperty[${index}]`)
          return
        }

        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemProperty[${index}].guaranteeBahtAmount`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemProperty[${index}].assetBahtAmount`
          )
        }

        if (!data.address?.provinceId) {
          errorInput.push(
            `assetItemProperty[${index}].address.provinceId`
          )
        }

        if (!data.address?.districtId) {
          errorInput.push(
            `assetItemProperty[${index}].address.districtId`
          )
        }

        if (!data.address?.subDistrictId) {
          errorInput.push(
            `assetItemProperty[${index}].address.subDistrictId`
          )
        }

        // if (!data.address?.postalCode) {
        //   errorInput.push(
        //     `assetItemProperty[${index}].address.postalCode`
        //   )
        // }

        if (!data.registraName) {
          errorInput.push(
            `assetItemProperty[${index}].registraName`
          )
        }

        if (!data.propertyDocumentTypeId) {
          errorInput.push(
            `assetItemProperty[${index}].propertyDocumentTypeId`
          )
        }

        if (docType === 2) {
          if (!data.utmLandNumber) {
            errorInput.push(`assetItemProperty[${index}].utmLandNumber`);
          }

          if (!data.parcelPageNumber) {
            errorInput.push(`assetItemProperty[${index}].parcelPageNumber`);
          }

          if (!data.parcelNumber) {
            errorInput.push(`assetItemProperty[${index}].parcelNumber`);
          }

          if (!data.parcelSheet) {
            errorInput.push(`assetItemProperty[${index}].parcelSheet`);
          }
        }

        if (docType === 3) {
          if (!data.propertyNumber) {
            errorInput.push(`assetItemProperty[${index}].propertyNumber`);
          }
          if (!data.utmMap) {
            errorInput.push(`assetItemProperty[${index}].utmMap`);
          }
          if (!data.propertyBuildingTypeId) {
            errorInput.push(`assetItemProperty[${index}].propertyBuildingTypeId`);
          }
        }

        if (docType === 4) {
          if (!data.utmLandNumber) {
            errorInput.push(`assetItemProperty[${index}].utmLandNumber`);
          }
          if (!data.parcelPageNumber) {
            errorInput.push(`assetItemProperty[${index}].parcelPageNumber`);
          }
          if (!data.propertyNumber) {
            errorInput.push(`assetItemProperty[${index}].propertyNumber`);
          }
          if (!data.parcelSheet) {
            errorInput.push(`assetItemProperty[${index}].parcelSheet`);
          }
          if (!data.propertyBuildingTypeId) {
            errorInput.push(`assetItemProperty[${index}].propertyBuildingTypeId`);
          }
        }

        if (docType === 5 || docType === 6) {
          if (!data.buildingNumber) {
            errorInput.push(`assetItemProperty[${index}].buildingNumber`);
          }
          if (!data.totalAreaSquareMetreQuantity) {
            errorInput.push(`assetItemProperty[${index}].totalAreaSquareMetreQuantity`);
          }
          if (!data.buildingName) {
            errorInput.push(`assetItemProperty[${index}].buildingName`);
          }
        }

        if (docType === 7) {
          if (!data.propertyBuildingTypeId) {
            errorInput.push(`assetItemProperty[${index}].propertyBuildingTypeId`);
          }
        }

        if (docType === 8) {
          if (!data.buildingRegisteredNumber) {
            errorInput.push(`assetItemProperty[${index}].buildingRegisteredNumber`);
          }
          if (!data.buildingName) {
            errorInput.push(`assetItemProperty[${index}].buildingName`);
          }
          if (!data.propertyBuildingTypeId) {
            errorInput.push(`assetItemProperty[${index}].propertyBuildingTypeId`);
          }
        }

        // กรณีพิเศษ: ประเภทสิ่งปลูกสร้าง = อื่นๆ (id = 8)
        if (data.propertyBuildingTypeId === 8) {
          if (!data.propertyBuildingTypeOtherDetail) {
            errorInput.push(`assetItemProperty[${index}].propertyBuildingTypeOtherDetail`);
          }
        }

      })
    }

    if (approvalData.assetItem?.assetItemShip) {
      policyData.assetItemShip?.forEach((data, index) => {

        const Irn = data.isRegisteredNumber === true

        if (!data) {
          errorInput.push(`assetItemShip[${index}]`)
          return
        }

        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemShip[${index}].guaranteeBahtAmount`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemShip[${index}].assetBahtAmount`
          )
        }

        if (!data.address?.provinceId) {
          errorInput.push(
            `assetItemShip[${index}].address.provinceId`
          )
        }

        if (!data.address?.districtId) {
          errorInput.push(
            `assetItemShip[${index}].address.districtId`
          )
        }

        if (!data.address?.subDistrictId) {
          errorInput.push(
            `assetItemShip[${index}].address.subDistrictId`
          )
        }

        if (!data.address?.postalCode) {
          errorInput.push(
            `assetItemShip[${index}].address.postalCode`
          )
        }

        if (!data.shipType) {
          errorInput.push(
            `assetItemShip[${index}].shipType`
          )
        }


        if (Irn && !data.shipPlateNumber) {
          errorInput.push(`assetItemShip[${index}].shipPlateNumber`);
        }

        if (Irn && !data.registraName) {
          errorInput.push(`assetItemShip[${index}].registraName`);
        }

        if (Irn && !data.shipName) {
          errorInput.push(`assetItemShip[${index}].shipName`);
        }

        if (Irn && !data.shipQuantity) {
          errorInput.push(`assetItemShip[${index}].shipQuantity`);
        }



        if (!Irn && !data.referenceShipDocumentTypeId) {
          errorInput.push(`assetItemShip[${index}].referenceShipDocumentTypeId`);
        }

        if (!Irn && !data.referenceShipDocumentNumber) {
          errorInput.push(`assetItemShip[${index}].referenceShipDocumentNumber`);
        }

        if (data.referenceShipDocumentTypeId === 6 && !data.referenceShipDocumentOtherDetail) {
          errorInput.push(`assetItemShip[${index}].referenceShipDocumentOtherDetail`);
        }

      })
    }

    if (approvalData.assetItem?.assetItemTotal) {
      policyData.assetItemTotal?.forEach((data, index) => {
        if (!data) {
          errorInput.push(`assetItemTotal[${index}]`)
          return
        }

        if (!data.guaranteeBahtAmount) {
          errorInput.push(
            `assetItemTotal[${index}].guaranteeBahtAmount`
          )
        }

        if (!data.assetBahtAmount) {
          errorInput.push(
            `assetItemTotal[${index}].assetBahtAmount`
          )
        }
      })
    }


    if (forceMode !== "draft" && errorTemplateName.length > 0) {
      errorInput.push("Required Files is missing");
    }

    console.log("error", errorInput)

    return errorInput;
  }

  const { openConfirmDialog } = useDialog();
  const handleSave = (saveMode: "save" | "draft" | "cancel" | "reject" | "send approve" | "reject approve" | "save approve") => {
    if (saveMode === "reject") {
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
        showLoading();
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
                (creditData as ICreditProps)
                  ?.loanContractDate ?? "",
              loanContractNumber:
                (approvalData as IRegistrationGetEditResponse)
                  ?.loanContractNumber ?? "",
              loanContractDocumentName:
                (creditData as ICreditProps)
                  ?.loanContractDocumentName ?? "",
              guaranteeOfficer:
                (creditData as ICreditProps)
                  ?.guaranteeOfficer ?? "",
              assetItem: policyData,
              createAt:
                (approvalData as IRegistrationGetEditResponse)
                  ?.createAt ?? "",
              dateOfIssue:
                (approvalData as IRegistrationGetEditResponse)
                  ?.dateOfIssue ?? "",
              debtorInfo: debtorData,
              collacteralOwnerInfos: guarantorData || [],
              assignedRm2:
                (insuranceData as IinsuranceProps)
                  ?.assignedRm2,
              witness1:
                (insuranceData as IinsuranceProps)
                  ?.witness1,
            },
          },
        };

        if (saveMode === "draft" || saveMode === "cancel" || saveMode === "save approve") {
          let forceMode: "save" | "draft" | "cancel" | "reject" = "draft";

          if (saveMode === "save approve") forceMode = "save";
          else if (saveMode === "cancel") forceMode = "cancel";
          else if (saveMode === "draft") forceMode = "draft";



          if (forceMode === "draft" && status === 3) {
            setSubmited(true)
            const errors = validateBeforeSave(forceMode);
            if (errors.length > 0) {
              console.error(errors);
              // hideLoading();
              popupRef.current?.closePopup();

              const errorMessage = "กรุณากรอกข้อมูลให้ครบถ้วน";

              error({
                message: errorMessage,
              });

              hideLoading();

              return;
            }
          }


          RequestFormService.putRegistrationMode(forceMode, payload)
            .then(() => {
              popupRef.current?.closePopup();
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
        } else if (saveMode === "save" || saveMode === "send approve") {
          const forceMode = "save"
          //---

          setSubmited(true)



          if (status === 3) {

            const errors = validateBeforeSave("draft");
            if (errors.length > 0) {
              console.error(errors);
              // hideLoading();
              popupRef.current?.closePopup();

              const errorMessage = "กรุณากรอกข้อมูลให้ครบถ้วน";

              error({
                message: errorMessage,
              });

              hideLoading();
              return;
            }

            RequestFormService.putRegistrationMode("draft", payload)
              .then(() => {
                popupRef.current?.closePopup();
                success({ title: "บันทึกข้อมูลสำเร็จ" });
                hideLoading();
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
          } else {

            const errors = validateBeforeSave(forceMode);
            if (errors.length > 0) {
              console.error(errors);
              // hideLoading();
              popupRef.current?.closePopup();

              const errorMessage = "กรุณากรอกข้อมูลให้ครบถ้วน";

              error({
                message: errorMessage,
              });

              hideLoading();
              return;
            }

            RequestFormService.putRegistrationMode(forceMode, payload)
              .then(() => {
                popupRef.current?.closePopup();
                success({ title: "บันทึกข้อมูลสำเร็จ" });
                hideLoading();
                if ((status ?? 0) < 3) {
                  setTimeout(() => {
                    window.location.reload();
                  }, 500)
                } else {
                  navigate((forceMode == "save" || INPUT_CONTROL.ENABLED_RM2_APPROVE.includes(status ?? 0)) && !INPUT_CONTROL.ENABLED_RM2_MAKER.includes(status ?? 0) && !INPUT_CONTROL.ENABLED_RM2_CHECKER.includes(status ?? 0) ? '/request-form' : '/maker-checker-task');
                }
                // setTimeout(() => {
                //   window.location.reload();
                // }, 500)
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
  };





  const handleSaveReject = () => {
    if (rejectReason === undefined || rejectReason === "") return
    showLoading();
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
            (creditData as ICreditProps)
              ?.loanContractDate ?? "",
          loanContractNumber:
            (approvalData as IRegistrationGetEditResponse)
              ?.loanContractNumber ?? "",
          loanContractDocumentName:
            (creditData as ICreditProps)
              ?.loanContractDocumentName ?? "",
          guaranteeOfficer:
            (creditData as ICreditProps)
              ?.guaranteeOfficer ?? "",
          assetItem: policyData,
          createAt:
            (approvalData as IRegistrationGetEditResponse)
              ?.createAt ?? "",
          dateOfIssue:
            (approvalData as IRegistrationGetEditResponse)
              ?.dateOfIssue ?? "",
          debtorInfo: debtorData,
          collacteralOwnerInfos: guarantorData || [],
          assignedRm2:
            (insuranceData as IinsuranceProps)
              ?.assignedRm2,
          witness1:
            (insuranceData as IinsuranceProps)
              ?.witness1,
          rejectReason: rejectReason
        },
      },
    };

    RequestFormService.putRegistrationMode("reject", payload)
      .then(() => {
        popupRejectRef.current?.closePopup();
        success({ title: "ส่งคืนสำเร็จ" });
        hideLoading();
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
    showLoading();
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
            (creditData as ICreditProps)
              ?.loanContractDate ?? "",
          loanContractNumber:
            (approvalData as IRegistrationGetEditResponse)
              ?.loanContractNumber ?? "",
          loanContractDocumentName:
            (creditData as ICreditProps)
              ?.loanContractDocumentName ?? "",
          guaranteeOfficer:
            (creditData as ICreditProps)
              ?.guaranteeOfficer ?? "",
          assetItem: policyData,
          createAt:
            (approvalData as IRegistrationGetEditResponse)
              ?.createAt ?? "",
          dateOfIssue:
            (approvalData as IRegistrationGetEditResponse)
              ?.dateOfIssue ?? "",
          debtorInfo: debtorData,
          collacteralOwnerInfos: guarantorData || [],
          assignedRm2:
            (insuranceData as IinsuranceProps)
              ?.assignedRm2,
          witness1:
            (insuranceData as IinsuranceProps)
              ?.witness1,
          rejectReason: rejectReason
        },
      },
    };

    RequestFormService.putRegistrationMode("reject", payload)
      .then(() => {
        popupRejectRef.current?.closePopup();
        success({ title: "ส่งคืนสำเร็จ" });
        hideLoading();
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

  const isAnyTreeTypeOverLimit =
    approvalData.assetItem?.assetItemTree
      ?.some(item => (item.treeTypes?.length ?? 0) > 12) ?? false;


  const zip = (approvalData.assetItem?.assetItemAircraft?.length ?? 0) > 1 || (approvalData.assetItem?.assetItemBeastOfBurden?.length ?? 0) > 1
    || (approvalData.assetItem?.assetItemBussiness?.length ?? 0) > 1
    || (approvalData.assetItem?.assetItemCar?.length ?? 0) > 1
    || (approvalData.assetItem?.assetItemClaimRight?.length ?? 0) > 1
    || (approvalData.assetItem?.assetItemDepositAccount?.length ?? 0) > 5
    || (approvalData.assetItem?.assetItemIntellectualProperty?.length ?? 0) > 1
    || (approvalData.assetItem?.assetItemInventoryGoods?.length ?? 0) > 5
    || (approvalData.assetItem?.assetItemMachine?.length ?? 0) > 0
    || (approvalData.assetItem?.assetItemOtherAsset?.length ?? 0) > 1
    || (approvalData.assetItem?.assetItemProperty?.length ?? 0) > 1
    || (approvalData.assetItem?.assetItemRentalRight?.length ?? 0) > 1
    || (approvalData.assetItem?.assetItemShip?.length ?? 0) > 1
    || (approvalData.assetItem?.assetItemTotal?.length ?? 0) > 1
    || isAnyTreeTypeOverLimit

  const handelDownloadFile = () => {

    showLoading("จดยกเลิก");
    api.downloadFile("/api/registration/pdf/" + id + "?type=download", "รายงาน")
      .then((res) => {
        const link = document.createElement("a");
        link.href = res;

        link.download = `${filename}_${dayjs().format("YYYYMMDDHHmmss")}`

        // if (!approvalData.assetItem?.assetTypeId?.includes(1) || zip) {
        //   link.download = `สัญญาหลักประกันทางธุรกิจ_${dayjs().format("YYYYMMDDHHmmss")}`; // ⭐ ใส่ชื่อไฟล์ที่ต้องการ
        // } else {
        //   link.download = `สัญญาหลักประกันทางธุรกิจ-สิทธิในเงินฝากเป็นหลักประกัน_${dayjs().format("YYYYMMDDHHmmss")}`;
        // }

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
  const IsStatus =
    status === 5 ||
    status === 9 ||
    status === 10 ||
    status === 13 ||
    oldStatus === 18;



  const Deposit = approvalData.assetItem?.assetTypeId?.includes(1) === true;



  return (
    <Layout header="สัญญาหลักประกันทางธุรกิจ">
      {/* <>{status}</> */}
      <>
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

          <Panel header="รายละเอียดสัญญาหลักประกันทางธุรกิจ" defaultOpen={true}>
            <Approvalrequestform
              onChange={setApprovalData}
              value={approvalData}
              mode={mode}
              id={assetId}
              submited={submited}
              isEdit={isEdit || false}
              status={status}
            />
          </Panel>

          {/* ---------------- ผู้ให้หลักประกัน ---------------- */}
          <Panel header="ข้อมูลผู้ให้หลักประกัน" defaultOpen={true}>

            <PersonalGuarantorForm
              onChange={setGuarantorData}
              value={guarantorData || []}
              id={assetId}
              isDeposit={Deposit}
              cbsLoanProductTypeId={cbsLoanProductTypeId}
              cbsLoanProductSubTypeId={cbsLoanProductSubTypeId}
              submitedlist={submited}
              isEdit={isEdit || false}
              status={status}
            />
          </Panel>

          {/* ---------------- ลูกหนี้ ---------------- */}
          <Panel header="ข้อมูลลูกหนี้" defaultOpen={true}>
            <PersonalDebtorForm
              onChange={setDebtorData}
              value={debtorData}
              id={assetId}
              cbsLoanProductTypeId={cbsLoanProductTypeId}
              cbsLoanProductSubTypeId={cbsLoanProductSubTypeId}
              submited={submited}
              isEdit={isEdit || false}
              status={status}
            />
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
              isEdit={isEdit || false}
              status={status}
            />
          </Panel>



          <Panel header="รายละเอียดหลักประกัน" defaultOpen={true}>
            <Policydetailsform value={policyData} onChange={setPolicyData} id={assetId} isEdit={isEdit}
              status={status} submitedlist={submited} />
          </Panel>

          <Panel
            header="จํานวนเงินที่ใช้เป็นหลักประกันทุกทรัพย์"
            defaultOpen={true}
          >
            <Amountinputform value={policyData} onChange={setAmountData} />
          </Panel>

          <Panel header="ผู้ลงนาม" defaultOpen={true}>
            <Insuranceform
              onChange={setInsuranceData}
              value={insuranceData}
              id={assetId}
              cbsLoanProductTypeId={cbsLoanProductTypeId}
              cbsLoanProductSubTypeId={cbsLoanProductSubTypeId}
              isEdit={isEdit || false}
              status={status}
              submited={submited}
            />
          </Panel>

          {/*ไฟล์ที่แนบแล้ว*/}
          {((status ?? 0) >= 3) && template.map((templateGroup, index) => {
            return <div key={index}>
              <div className="space-y-[1.5rem]">
                <Panel header={templateGroup.attachmentGroupName} defaultOpen={true}>
                  {
                    (index === (template.length - 1)) && cancelReason.length > 0 && <BaseForm key={index}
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



        {/* ปุ่มด้านล่าง */}
        <div className="flex justify-between  gap-3 mt-8 px-4">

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



            {/* <div className="flex gap-3"> */}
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
                  text={INPUT_CONTROL.ENABLED_RM2_MAKER.includes(status ?? 0) ? "ส่งคำขอ" : INPUT_CONTROL.ENABLED_MAKER_CHECKER.includes(status ?? 0) ? "ยืนยันคำขอ" : "ส่งสัญญา"}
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
      </>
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
    </Layout>
  );
};

export default InsuranceregistrationPage;
