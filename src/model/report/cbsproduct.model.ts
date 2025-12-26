export interface ReportCBSProductResult {
    regionName: string
    provinceName: string
    branchName: string
    newCount: number
    cancelCount: number
    changeCount: number
    productSums: ReportProductSum[]
}

export interface ReportProductSum {
    loanProductSubType: string
    guaranteeAmount: number
}

export interface IReportLoanProductDropdownRes {
    branchId: number
    loanProductType: ILoanProductTypeDropdown[]
}

export interface ILoanProductTypeDropdown {
    cbsLoanProductTypeId: number
    cbsLoanProductTypeName: string
}
