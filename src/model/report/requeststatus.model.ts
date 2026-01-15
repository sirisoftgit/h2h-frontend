export interface ReportRequestStatusResult {
    regionName: string;
    provinceName: string;
    branchName: string;
    requestFormNumber: string;
    createDate: string;
    fullName: string;
    requestType: string;
    status: string;
    updateBy: string;
    updateDate: string;
}

export interface ReportRequestStatisticResult {
    action: string;
    detail: string;
    branchName: string;
    fullName: string;
    regionName: string;
    provinceName: string;
    requestType: string;
    roleName: string;
    totalTime: string;
}

export interface IRequestStatusDropdownRes {
    requestType: IRequestType[]
    requestStatus: IStatus[]
    branchId: number
}

export interface IRequestType {
    requestTypeId: string
    requestTypeName: string
    requestTypeNameTh: string
}

export interface IStatus {
    requestStatusId: number
    requestStatusName: string
}
