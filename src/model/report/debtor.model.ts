export interface IReportDebtorDropdownRes {
    branchId: number
    assetType: IReportAssetTypeDropdown[]
}

export interface IReportAssetTypeDropdown {
    assetTypeId: number
    assetTypeName: string
}

export interface ReportDebtorResult{
  regionName: string
  provinceName: string
  branchName: string
  fullName: string
  cif: string
  assetType: string
  buildingType: string
  otherAsset: string
  loanContractNumber: string
  requestFormNumber: string
  creditLimit: number
  loanAccountCloseDate: string
}