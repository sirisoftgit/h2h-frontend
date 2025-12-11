import { IAssetTypeMaster, IBaacBranchMaster } from "../master/masterdata.model";

export interface IAssetTypeWithCheckBox extends IAssetTypeMaster{
    isCheck?:boolean
}

export interface IRequestFormDashboard{
    totalRecord: number,
    pendingRecord: number,
    inprogressRecord: number,
    doneReocrd: number,
    assetTypes: IAssetTypeWithCheckBox[],
    branches: IBaacBranchMaster[],
    statuses: any[]
}

export interface CardDashboardProps {
    title: string;
    value?: number;
    icon: string;
    /*fromColor: string;
    toColor: string;*/
    active?: boolean;
    onClick?: () => void;
    activeBgColor?:string;
    inactiveBgColor?: string;
    activeBorderColor?:string;
    inactiveBorderColor?:string
    inactiveTextColor?: string;
}