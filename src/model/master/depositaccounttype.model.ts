export interface ICBSAccountTypeList {
    cbsAccountTypeId: number
    cbsAccountTypeName: string
    createBy: number
    updateBy: number
    isDelete: boolean
    cbsProductTypeMaster: any,
    createDate: string
    updateDate: string
}

export interface ICBSAccountTypePayload {
    cbsAccountTypeId: number
    cbsAccountTypeName: string
    cbsProductTypeMaster: IDepositProductTypeBase[]
}

export interface IDepositProductTypeBase {
    cbsProductTypeId: number
    cbsProductTypeCode: string
    cbsProductTypeName: string
    cbsProductName: string
    cbsAccountTypeId: number
}