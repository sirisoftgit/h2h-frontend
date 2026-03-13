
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
    cifNumber: string
    customerFullName: string
    loanAmount: number
    loanContractNumber: string
    maturityDate: string
}