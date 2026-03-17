
export interface IReportRegionRes {
    regionShortName: string
    provinceName: string
    branchName: string
    loanContractCount: number
}

export interface IReportBranchRes {
    regionShortName: string
    provinceName: string
    branchName: string
    cif: string
    customerName: string
    creditLimit: number
    cid: string
    maturityDate: string
}