export interface ICBSAccountTypeList {
    cbsAccountTypeId: number
    cbsAccountTypeName: string
    createBy: number
    updateBy: number
    isDelete: boolean
    depositAccountTypeMaster: any,
    createDate: string
    updateDate: string
    createByName: string
    updateByName: string
}

export interface ICBSAccountTypePayload {
    cbsAccountTypeId: number
    cbsAccountTypeName: string
    depositAccountTypeMaster: IDepositAccountTypeBase[]
}

export interface IDepositAccountTypeBase {
    depositAccountTypeId: number
    cbsProductTypeCode: string
    cbsProductTypeName: string
    dbdDepositAccountTypeCode: string
    dbdDepositAccountTypeName: string
    cbsAccountTypeId: number
}