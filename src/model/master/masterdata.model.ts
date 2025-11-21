export interface IHolidayData {
  holidayId: number;
  holidayName: string;
  holidayDate: string;
  isActive: boolean;
  isDelete: boolean;

  creatDate: string;
  createBy: number;
  updateDate: string;
  updateBy: number;
}

export interface IHolidayDataPayload {
  holidayDate: string;
  holidayId: number;
  holidayName: string;
  isActive: boolean;
}

export interface ICountryMaster {
  isActive: boolean;
  isDeleted: boolean;
}

export interface IProvinceMaster {
  isActive: boolean;
  isDeleted: boolean;
}

export interface IDistrictMaster {
  districtId: number;
  provinceId: number;
  dbaDistrictCode: string;
  dbaDistrictName: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface ISubDistrictMaster {
  subDistrictId: number;
  districtId: number;
  dbdSubDistrictCode: string;
  dbdSubDistrictName: string;
  postalCode: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IJuristicType {
  isActive: boolean;
  isDeleted: boolean;
}

export interface IPersonType {
  isDeleted: boolean;
}

export interface IIdentificationDocumentType {
  isExpiredDateRequired: boolean;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IPrefixMaster {
  cbsPrefixNameTh: string;
  cbsPrefixNameEn: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IAssetTypeMaster {
  assetTypeId: number;
  cbsAssetCode: string;
  cbsAssetName: string;
  displayText: string;
  isActive: boolean;
  isDeleted: boolean;
  createBy: number;
  createDate: string;
  updateBy: number;
  updateDate: string;
}

export interface IAssetTypeMasterPayload {
  assetTypeId: number;
  cbsAssetCode: string;
  cbsAssetName: string;
  displayText: string;
  isActive: boolean;
}

export interface IDepositAccountType {
  cbsAccountType: string;
  createBy: number;
  createDate: string;
  dbdDepositAccountTypeCode: string;
  dbdDepositAccountTypeName: string;
  depositAccountTypeId: number;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface IDepositAccountTypePayload {
  cbsAccountType: string;
  dbdDepositAccountTypeCode: string;
  dbdDepositAccountTypeName: string;
  depositAccountTypeId: number;
  isActive: boolean;
}

export interface IMachineDocumentTypeId {
  machineDocumentTypeId: number;
  dbdMachineDocumentTypeCode: string;
  dbdMachineDocumentTypeName: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface ITreeTypeMaster {
  cbsTreeTypeCode: string;
  cbsTreeTypeName: string;
  createBy: number;
  createDate: string;
  dbdTreeTypeCode: string;
  dbdTreeTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  treeTypeId: number;
  updateBy: number;
  updateDate: string;
}

export interface ITreeTypeMasterPayload {
  cbsTreeTypeCode: string;
  cbsTreeTypeName: string;
  dbdTreeTypeCode: string;
  dbdTreeTypeName: string;
  isActive: boolean;
  treeTypeId: number;
}

export interface ITitleDeedTypeMaster {
  isActive: boolean;
  isDeleted: boolean;
}

export interface IInventoryGoodsTypeMaster {
  createBy: number;
  createDate: string;
  dbdInventoryGoodsTypeCode: string;
  dbdInventoryGoodsTypeName: string;
  inventoryGoodsTypeId: number;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface IInventoryGoodsTypeMasterPayload {
  dbdInventoryGoodsTypeCode: string;
  dbdInventoryGoodsTypeName: string;
  inventoryGoodsTypeId: number;
  isActive: boolean;
}

export interface IInventoryGoodsUnitMaster {
  inventoryGoodsUnitId: number;
  dbdInventoryGoodsUnitCode: string;
  dbdInventoryGoodsUnitName: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IContractTypeMaster {
  isActive: boolean;
  isDeleted: boolean;
}

export interface IClaimSpecificDebtorMaster {
  isActive: boolean;
  isDeleted: boolean;
}

export interface ILetterOfConsentMaster {
  letterOfConsentId: number;
  organizationName: string;
  documentName: string;
  documentNumber: string;
  documentDate: Date;
  remark: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IRentalTypeMaster {
  isActive: boolean;
  isDeleted: boolean;
}

export interface IRentalAssetTypeMaster {
  rentalAssetTypeId: number;
  dbdRentalAssetTypeCode: string;
  dbdRentalAssetTypeName: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IRentalAssetRegistrationTypeMaster {
  isActive: boolean;
  isDeleted: boolean;
}

export interface IShipDocumentTypeMaster {
  shipDocumentTypeId: number;
  dbdShipDocumentTypeCode: string;
  dbdShipDocumentTypeName: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface ICarTypeMaster {
  isActive: boolean;
  isDeleted: boolean;
}

export interface ICarDocumentTypeMaster {
  isActive: boolean;
  isDleted: boolean;
}

export interface IAircraftDocumentTypeMaster {
  isActive: boolean;
  isDelted: boolean;
}

export interface IPropertyDocumentTypeMaster {
  propertyDocumentTypeId: number;
  dbdPropertyDocumentTypeCode: string;
  dbdPropertyDocumentTypeName: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IPropertyBuildingTypeMaster {
  propertyBuildingTypeId: number;
  dbdPropertyBuildingTypeCode: string;
  dbdPropertyBuildingTypeName: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IDebtControlMaster {
  debtControlId: number;
  financialInstituteId: number;
  debtDescription: string;
  controlDescription: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IBaacRegionMaster {
  baacRegionId: number;
  regionCode: string;
  org48RegionCode: string;
  regionName: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IBaacProvinceOfficeMaster {
  baacProvinceOfficeId: number;
  baacRegionId: number;
  provinceOfficeCode: string;
  org48ProvinceOfficeCode: string;
  provinceOfficeName: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IBaacBranchMaster {
  baacBranchId: number;
  baacProvinceOfficeId: number;
  branchCode: string;
  org48BranchCode: string;
  branchName: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IBeastOfBurdenTypeMaster {
  beastOfBurdenTypeId: number;
  dbdBeastOfBurdenTypeCode: string;
  dbdBeastOfBurdenTypeName: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IIntellectualPropertyTypeMaster {
  intellectualPropertyTypeId: number;
  dbdIntellectualPropertyTypeCode: string;
  dbdIntellectualPropertyTypeName: string;
  isActive: boolean;
  isDelted: boolean;
}
