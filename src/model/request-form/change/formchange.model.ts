import { IAssetItem } from "../insuranceregistration/assetitem.model"
import { IEmployeeProps, IPersonInfo } from "../insuranceregistration/insuranceregistration"
import { IChangeRegistrationOption } from "./requestformchange.model"

export interface IRegistrationGetEditChangeResponse {
    isEdit: boolean,
    creditLimit: unknown,
    statusName: string,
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
    assignedRM1?: IEmployeeProps;
    assignedRM2?: number;
    cbsLoanProductSubTypeId?: number;
    cbsLoanProductTypeId?: number;
    selectedChangeOptions: number[],
    oldRequestForm: {
        isEdit: boolean,
        creditLimit: unknown,
        statusName: string,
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
        assignedRM1?: IEmployeeProps;
        assignedRM2?: number;
        cbsLoanProductSubTypeId?: number;
        cbsLoanProductTypeId?: number;
    },
    changeRegistrationOptions: IChangeRegistrationOption[]
}