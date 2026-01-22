import { IAssetItem } from "../insuranceregistration/assetitem.model"
import { IEmployeeProps, IPersonInfo, IRegistrationGetEditResponse, IRequestForm } from "../insuranceregistration/insuranceregistration"
import { IChangeRegistrationOption } from "./requestformchange.model"

export interface IRegistrationGetEditChangeResponse {
    isEdit: boolean,
    creditLimit: unknown,
    // statusName: string,
    loanContractDocumentName: unknown,
    collacteralOwnerPartner: unknown,

    guaranteeOfficer?: string
    loanContractDate?: string;
    loanContractNumber?: string;
    requestFormId?: number;
    createAt?: string;
    dateOfIssue?: string;
    branchId?: number;
    assetItem?: IAssetItem;
    collacteralOwnerInfos?: IPersonInfo[];
    debtorInfo?: IPersonInfo;
    statusId?: number;
    oldStatus?: number
    assignedRM1?: IEmployeeProps;
    assignedRm2?: number;
    assignedRM2?: IEmployeeProps
    witness_1?: IEmployeeProps
    witness1?: number;
    cbsLoanProductSubTypeId?: number;
    cbsLoanProductTypeId?: number;
    selectedChangeOptions: number[],
    oldRequestForm: IRegistrationGetEditResponse,
    changeRegistrationOptions: IChangeRegistrationOption[]
    requestFormNumber?: number
    dbdContractnumber?: number
    statusName?: string
    dbdRejectReason?: string
    dbdRegistrationDate?: string
    rejectReason?: string
}

export interface IRegistrationPayloadForChange extends IRequestForm {
    selectedChangeOptions: number[]
    //for cancel
    cancelRegistrationReason?: string
    cancelRegistrationDate?: string
}
