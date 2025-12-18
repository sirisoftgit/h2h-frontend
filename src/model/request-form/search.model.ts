export interface IRequestFormSearchResult {
    cid: string
    assetType: string,
    assetTypeId: number,
    assetItems: IAssetItemForCreate[]
}

export interface IAssetItemForCreate {
    assetTypeId: number
    assetType: string,
    collateralNumber: string,
    collateralValue: string
}

export interface IDataForCreate {
    requestFormId: number
    requestType: string
    referenceRequestFormId: unknown
    dbdFinancialInstituteCode: unknown
    regionCode: unknown
    regionName: unknown
    provinceOfficeCode: unknown
    provinceOfficeName: unknown
    branchCode: string
    branchName: string
    wan: unknown
    channel: string
    statusName: string
    cifNumber: string
    loanContractNumber: string
    loanContractDate: string
    maturityDate: string
    dbdRequestFormNumber: unknown
    currentOwner: number
    assignedSuperChecker: unknown
    assignedMaker: unknown
    makerId: unknown
    makerApproveDate: unknown
    assignedChecker: unknown
    checkerId: unknown
    immovableMaxAmount: unknown
    movableMaxAmount: unknown
    transactionDebtorGroupId: unknown
    transactionCollateralOwnerGr: unknown
    transactionCollateralCreditor: unknown
    transactionCollateralEnforcer: unknown
    debtControlId: unknown
    debtDescription: unknown
    controlDescription: unknown
    payerName: unknown
    payerAddress: unknown
    payerPostalCode: unknown
    payerPhoneNumber: unknown
    payerjuristicregistrationnumber: unknown
    transactionAttachmentGroupId: unknown
    dbdCollateralContractNumber: unknown
    dbdCollateralContractPath: unknown
    isDelete: boolean
    createBy: number
    createDate: string
    updateBy: number
    updateDate: string
    statusId: number
    baacBranchId: number
    financialInstituteId: unknown
    baacRegionId: unknown
    baacProvinceOfficeId: unknown
    payerId: unknown
    requestFormNumber: string
    transactionRequestForm: unknown
    assignedCheckerEmployee: unknown
    assignedMakerEmployee: unknown
    assignedSuperCheckerEmployee: unknown
    currentOwnerEmployee: unknown
    approvedCollateralOwnerGroup: unknown
    approvedDebtorGroup: unknown
    approvedCollateralCreditorGroup: unknown
    approvedCollateralEnforcerGroup: unknown
    rm1FullName: string
    createByName: string
    updateByName: string
}