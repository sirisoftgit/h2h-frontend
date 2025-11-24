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
  assetTypeId?: number;
  cbsAssetCode?: string;
  cbsAssetName?: string;
  displayText?: string;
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
  createBy: number;
  createDate: string;
  dbdMachineDocumentTypeCode: string;
  dbdMachineDocumentTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  machineDocumentTypeId: number;
  updateBy: number;
  updateDate: string;
}

export interface IMachineDocumentTypeIdPayload {
  dbdMachineDocumentTypeCode: string;
  dbdMachineDocumentTypeName: string;
  machineDocumentTypeId: number;
  isActive: boolean;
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
  createBy: number;
  createDate: string;
  dbdInventoryGoodsUnitCode: string;
  dbdInventoryGoodsUnitName: string;
  inventoryGoodsUnitId: number;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface IInventoryGoodsUnitMasterPayload {
  inventoryGoodsUnitId: number;
  dbdInventoryGoodsUnitCode: string;
  dbdInventoryGoodsUnitName: string;
  isActive: boolean;
}

export interface ICarTypeMaster {
  carTypeId: number;
  cbsCarTypeCode: string;
  cbsCarTypeName: string;
  createBy: number;
  createDate: string;
  dbdCarTypeCode: string;
  dbdCarTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface ICarTypeMasterPayload {
  carTypeId: number;
  cbsCarTypeCode: string;
  cbsCarTypeName: string;
  dbdCarTypeCode: string;
  dbdCarTypeName: string;
  isActive: boolean;
}

export interface IContractTypeMaster {
  countryCode: string;
  countryEn: string;
  countryId: number;
  countryTh: string;
  createBy: number;
  createDate: string;
  isActive: boolean;
  isDelete: boolean;
  nationalityEn: string;
  nationalityTh: string;
  updateBy: number;
  updateDate: string;
}

export interface IContractTypeMasterPayload {
  countryCode: string;
  countryEn: string;
  countryId: number;
  countryTh: string;
  isActive: boolean;
  nationalityEn: string;
  nationalityTh: string;
}

export interface IClaimSpecificDebtorMaster {
  claimSpecificDebtorId: number;
  createBy: number;
  createDate: string;
  dbdClaimSpecificDebtorCode: string;
  dbdClaimSpecificDebtorName: string;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface ICarDocumentTypeMasterPayload {
  claimSpecificDebtorId: number;
  dbdClaimSpecificDebtorCode: string;
  dbdClaimSpecificDebtorName: string;
  isActive: boolean;
  isDelete: boolean;
}

export interface ILetterOfConsentMaster {
  createBy: number;
  createDate: string;
  documentDate: string;
  documentName: string;
  documentNumber: string;
  isActive: boolean;
  isDelete: boolean;
  letterOfConsentId: number;
  organizationName: string;
  remark: string;
  updateBy: number;
  updateDate: string;
}

export interface ILetterOfConsentMasterPayload {
  documentDate: string;
  documentName: string;
  documentNumber: string;
  isActive: boolean;
  letterOfConsentId: number;
  organizationName: string;
  remark: string;
}

export interface IRentalTypeMaster {
  createBy: number;
  createDate: string;
  dbdRentalTypeCode: string;
  dbdRentalTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  rentalTypeId: number;
  updateBy: number;
  updateDate: string;
}

export interface IRentalTypeMasterPayload {
  dbdRentalTypeCode: string;
  dbdRentalTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  rentalTypeId: number;
}

export interface IRentalAssetTypeMaster {
  createBy: number;
  createDate: string;
  dbdRentalAssetTypeCode: string;
  dbdRentalAssetTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  rentalAssetTypeId: number;
  updateBy: number;
  updateDate: string;
}

export interface IRentalAssetTypeMasterPayload {
  dbdRentalAssetTypeCode: string;
  dbdRentalAssetTypeName: string;
  isActive: boolean;
  rentalAssetTypeId: number;
}

export interface IRentalAssetRegistrationTypeMaster {
  dbdRentalAssetRegistrationTypeCode: string;
  dbdRentalAssetRegistrationTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  rentalAssetRegistrationTypeId: number;
}

export interface IRentalAssetRegistrationTypeMasterPayload {
  createBy: number;
  createDate: string;
  dbdRentalAssetRegistrationTypeCode: string;
  dbdRentalAssetRegistrationTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  rentalAssetRegistrationTypeId: number;
  updateBy: number;
  updateDate: string;
}

export interface IShipDocumentTypeMaster {
  createBy: number;
  createDate: string;
  dbdShipDocumentTypeCode: string;
  dbdShipDocumentTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  shipDocumentTypeId: number;
  updateBy: number;
  updateDate: string;
}

export interface IShipDocumentTypeMasterPayload {
  dbdShipDocumentTypeCode: string;
  dbdShipDocumentTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  shipDocumentTypeId: number;
}



export interface ICarDocumentTypeMaster {
  carDocumentTypeId: number;
  cbsCarDocumentTypeCode: string;
  cbsCarDocumentTypeName: string;
  createBy: number;
  createDate: string;
  dbdCarDocumentTypeCode: string;
  dbdCarDocumentTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface ICarDocumentTypeMasterPayload {
  carDocumentTypeId: number;
  cbsCarDocumentTypeCode: string;
  cbsCarDocumentTypeName: string;

  dbdCarDocumentTypeCode: string;
  dbdCarDocumentTypeName: string;
  isActive: boolean;
}

export interface IAircraftDocumentTypeMaster {
  aircraftDocumentTypeId: number;
  dbdAircraftDocumentTypeCode: string;
  dbdAircraftDocumentTypeName: string;
  isActive: boolean;
  isDelete: boolean;
}

export interface IAircraftDocumentTypeMasterPayload {
  aircraftDocumentTypeId: number;
  dbdAircraftDocumentTypeCode: string;
  dbdAircraftDocumentTypeName: string;
  isActive: boolean;
}

export interface IPropertyDocumentTypeMaster {
  createBy: number;
  createDate: string;
  dbdPropertyDocumentTypeCode: string;
  dbdPropertyDocumentTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  propertyDocumentTypeId: number;
  updateBy: number;
  updateDate: string;
}

export interface IPropertyDocumentTypeMasterPayload {
  dbdPropertyDocumentTypeCode: string;
  dbdPropertyDocumentTypeName: string;
  isActive: boolean;
  propertyDocumentTypeId: number;
}

export interface IPropertyBuildingTypeMaster {
  propertyBuildingTypeId: number;
  dbdPropertyBuildingTypeCode: string;
  dbdPropertyBuildingTypeName: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface IDebtControlMaster {
  controlDescription: string;
  createBy: number;
  createDate: string;
  debtControlId: number;
  debtDescription: string;
  financialInstituteId: number;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface IDebtControlMasterPayload {
  controlDescription: string;
  debtControlId: number;
  debtDescription: string;
  financialInstituteId: number;
  isActive: boolean;
}

export interface IBaacRegionMaster {
  baacProvinceOfficeMaster: [];
  baacRegionId: number;
  createBy: number;
  createDate: string;
  isActive: boolean;
  isDelete: boolean;
  orgRegionCode: string;
  regionCode: string;
  regionName: string;
  updateBy: number;
  updateDate: string;
}

export interface IBaacBranchMasterPayload {}

export interface IBaacProvinceOfficeMaster {
  baacBranchMaster: [];
  baacProvinceOfficeId: number;
  baacRegionId: number;
  baacRegionMaster: {};
  createBy: number;
  createDate: string;
  isActive: boolean;
  isDelete: boolean;
  orgProvinceOfficeCode: string;
  provinceOfficeCode: string;
  provinceOfficeName: string;
  updateBy: number;
  updateDate: string;
}

export interface IBaacProvinceOfficeMasterPayload {}

export interface IBaacBranchMaster {
  baacBranchId: number;
  baacProvinceOfficeId: number;
  baacProvinceOfficeMaster: {};
  branchCode: string;
  branchName: string;
  createBy: number;
  createDate: string;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface IBeastOfBurdenTypeMaster {
  beastOfBurdenTypeId: number;
  createBy: number;
  createDate: string;
  dbdBeastOfBurdenTypeCode: string;
  dbdBeastOfBurdenTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface IBeastOfBurdenTypeMasterPayload {
  beastOfBurdenTypeId: number;
  dbdBeastOfBurdenTypeCode: string;
  dbdBeastOfBurdenTypeName: string;
  isActive: boolean;
}

export interface IIntellectualPropertyTypeMaster {
  createBy: number;
  createDate: string;
  dbdIntellectualPropertyTypeCode: string;
  dbdIntellectualPropertyTypeName: string;
  intellectualPropertyTypeId: number;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface IIntellectualPropertyTypeMasterPayload {
  dbdIntellectualPropertyTypeCode: string;
  dbdIntellectualPropertyTypeName: string;
  intellectualPropertyTypeId: number;
  isActive: boolean;
}
