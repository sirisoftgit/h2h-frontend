import { IEmployee } from "../employee.model";
import { IAssetTypeMaster, IBaacBranchMaster } from "../master/masterdata.model";
import { IEmployeeProps } from "./insuranceregistration/insuranceregistration";

export interface IAssetTypeWithCheckBox extends IAssetTypeMaster {
    isCheck?: boolean
}

export interface IRequestFormDashboard {
    totalRecord: number,
    pendingRecord: number,
    inProgressRecord: number,
    doneRecord: number,
    assetTypes: IAssetTypeWithCheckBox[],
    baacBranches: IBaacBranchMaster[],
    statuses: IRequestStatusDropdown[]
}

export interface CardDashboardProps {
    title: string;
    value?: number;
    icon: string;
    /*fromColor: string;
    toColor: string;*/
    active?: boolean;
    onClick?: () => void;
    activeBgColor?: string;
    inactiveBgColor?: string;
    activeBorderColor?: string;
    inactiveBorderColor?: string
    inactiveTextColor?: string;
}

export interface IRequestStatusDropdown {
    statusId: number
    statusName: string
    statusRemark: string
    statusColor: string
    transactionRequestForm: unknown
}

export interface IRequestFormList {
    requestFormId: number,
    requestFormNumber: string
    requestType: string
    branchName: string
    assetTypeName:string
    checker:string
    maker:string
    referenceRequestFormId: unknown
    financialInstituteId: unknown
    baacRegionId: unknown
    baacProvinceOfficeId: unknown
    baacBranchId: number
    debtorjuristicName: string
    personTypeTH: string
    wan: string
    teamName: string
    channel: string
    cifNumber: string
    loanContractNumber: string
    loanContractDate: string
    maturityDate: string
    dbdRequestFormNumber: string
    currentOwnerFullName: string
    currentOwner: string
    assignedSuperChecker: string
    assignedMaker: string
    makerId: string
    makerApproveDate: string
    assignedChecker: string
    checkerId: number
    immovableMaxAmount: unknown
    movableMaxAmount: unknown
    debtControlId: unknown
    payerId: number
    transactionAttachmentGroupId: number
    dbdCollateralContractNumber: string
    dbdCollateralContractPath: string
    isDelete: boolean
    createBy: number
    createDate: string
    updateBy: number
    updateDate: string
    statusId: number
    statusName: string
    attachmentGroup: unknown
    requestFormStatus: unknown
    referenceRequestFormApproveRequestForm: unknown
    transationCollateralCreditorGroup: unknown
    transationCollateralOwnerGroup: unknown
    assetGroupInfo: unknown
    baacRegionMaster: unknown
    baacProvinceOfficeMaster: unknown
    baacBranchMaster: unknown
    financialInstitute: unknown
    assignedCheckerEmployee: unknown
    assignedMakerEmployee: unknown
    assignedSuperCheckerEmployee: unknown
    currentOwnerEmployee: unknown
    transactionCollateralCreditorGroup: unknown
    transactionCollateralEnforcerGroup: unknown
    assetGroup: unknown
    transactionDebtorGroup: unknown
    transactionCollateralOwnerGroup: unknown
    createByName: string
    updateByName: string
    //debtor fullname
    debtorfullName: string
    //rm1 fullname
    rm1FullName: string
    //isEdit
    isEdit: boolean
}

export interface IMakerCheckerDropdown {
    selectedCheckerCode: string[],
    selectedMakerCode: string[],
    superchcekerOrgId: string,
    maker: IEmployeeProps[],
    checker: IEmployeeProps[]
}

export interface ITeam {
    assigneeGroupId: number,
    assigneeGroupName: string,
    maker: IEmployee[],
    checker: IEmployee[]
}

export interface IListTeam {
    assigneeGroupId: number,
    assigneeGroupName: string,
    permissionToEdit: boolean,
    weightedPercentage?: number,
    teamMember: IMemberTeam[]
}

export interface IUpdateTeam {
    assigneeGroupId: number,
    assigneeGroupName: string,
    weightedPercentage?: number,
    teamMember: IMemberTeam[]
}

export interface IMemberTeam {
    employeeId: number,
    maker: IEmployee,
    checker: IEmployee
}

export interface IAssigneeGroup {
    assigneeGroup: IAssigneeGroupTeam
}

export interface ITeamUpdate {
    assigneeGroupId: number,
    assigneeGroupName: string,
    weightedPercentage?: number,
    sequenceNumber?: number,
    maker: IMakerMaker[],
    checker: ICheckerMaker[]
}

export interface IAssigneeGroupTeam {
    teamName: string
    assigneeGroupId: number,
    weightedPercentage?: number,
    sequenceNumber?: number
    teamMember: ITeamMember
}

export interface ITeamMember {
    makerMember: IMakerMaker[],
    checkerMember: ICheckerMaker[]
}

export interface ICheckerMaker {
    memberId: number,
    employee: IEmployee
}

export interface IMakerMaker {
    memberId: number,
    employee: IEmployee
}

