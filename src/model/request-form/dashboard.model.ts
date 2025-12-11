import { IAssetTypeMaster, IBaacBranchMaster } from "../master/masterdata.model";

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