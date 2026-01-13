export interface IHolidayMaster {
  holidayId: number;
  holidayName: string;
  holidayDate: string;
  isActive: boolean;
  isDelete: boolean;

  createDate: string;
  createBy: number;
  updateDate: string;
  updateBy: number;
}

export interface IHolidayMasterPayload {
  holidayDate: string;
  holidayId: number;
  holidayName: string;
  isActive: boolean;
}

export interface ICountryMaster {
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

export interface ICountryMasterPayload {
  countryCode: string;
  countryEn: string;
  countryId: number;
  countryTh: string;
  nationalityEn: string;
  nationalityTh: string;
  isActive: boolean;
}

export interface IProvinceMaster {
  createBy: number;
  createDate: string;
  dbdProvinceCode: string;
  dbdProvinceName: string;
  districtMaster: IDistrictMaster[];
  isActive: boolean;
  isDelete: boolean;
  provinceId: number;
  updateBy: number;
  updateDate: string;
}

export interface IProvinceMasterPayload {
  provinceId: number;
  dbdProvinceCode: string;
  dbdProvinceName: string;
  isActive: boolean;
}

export interface IDistrictMaster {
  districtId: number;
  provinceId: number;
  dbdDistrictCode: string;
  dbdDistrictName: string;
  isActive: boolean;
  isDelete: boolean;
  createBy: number;
  createDate: string;
  updateBy: number;
  updateDate: string;
  provinceMaster: IProvinceMaster;
  subDistrictMaster: ISubDistrictMaster[];
}

export interface IDistrictMasterPayload {
  dbdDistrictCode: string;
  dbdDistrictName: string;
  districtId: number;
  provinceId: number;
  isActive: boolean;
}

export interface ISubDistrictMaster {
  subDistrictId: number;
  districtId: number;
  dbdSubDistrictCode: string;
  dbdSubDistrictName: string;
  postalCode: string;
  isDelete: boolean;
  isActive: boolean;
  createBy: number;
  updateBy: number;
  districtMaster: IDistrictMaster;
  provinceName: string;
  districtName: string;
  createDate: string;
  updateDate: string;
}

export interface ISubDistrictMasterPayload {
  subDistrictId: number;
  districtId: number;
  dbdSubDistrictCode: string;
  dbdSubDistrictName: string;
  postalCode: string;
  isActive: boolean;
  districtMaster: null;
  provinceName: string;
  districtName: string;
}

export interface IJuristicType {
  juristicTypeId: number;
  dbdJuristicTypeCode: string;
  dbdJuristicTypeName: string;
  juristicName: string;
  createBy: number;
  updateBy: number;
  isActive: boolean;
  isDelete: boolean;
  createDate: string;
  updateDate: string;
}

export interface IJuristicTypePayload {
  juristicTypeId: number;
  dbdJuristicTypeCode: string;
  dbdJuristicTypeName: string;
  isActive: boolean;
}

export interface ICbsCustomerType {
  cbsCustomerTypeId: number;
  customerTypeCode: string;
  customerTypeName: string;
  cbsCustomerName: string;
  createBy: number;
  updateBy: number;
  isActive: boolean;
  isDelete: boolean;
  createDate: string;
  updateDate: string;
}

export interface ICbsCustomerTypePayload {
  cbsCustomerTypeId: number;
  customerTypeCode: string;
  customerTypeName: string;
  isActive: boolean;
}

export interface ICustomerJuristicTypeMapping {
  customerJuristicTypeMappingId: number;
  juristicTypeId: number;
  cbsCustomerTypeId: number;
  prefix: string;
  suffix: string;
  createBy: number;
  updateBy: number;
  isDelete: boolean;
  createDate: string;
  updateDate: string;
  cbsCustomerName: string;
  juristicName: string;
}

export interface ICustomerJuristicTypeMappingPayload {
  customerJuristicTypeMappingId: number;
  juristicTypeId: number;
  cbsCustomerTypeId: number;
  prefix: string;
  suffix: string;
}

export interface IDbdAccountType {
  dbdAccountTypeId: number
  dbdAccountTypeCode: string
  dbdAccountTypeName: string
  DbdAccountName: string
  isDelete: boolean
  createBy: number
  updateBy: number
  createDate: string
  updateDate: string
}

export interface IDbdAccountTypePayload {
  dbdAccountTypeId: number
  dbdAccountTypeCode: string
  dbdAccountTypeName: string
}

export interface IPersonType {
  isDeleted: boolean;
}

export interface IIdentificationDocumentType {
  createBy: number;
  createDate: string;
  identificationDocumentTypeEn: string;
  identificationDocumentTypeId: number;
  identificationDocumentTypeTh: string;
  identificationDocumentTypeCode: string;
  isActive: boolean;
  isDelete: boolean;
  isExpiredDateRequired: boolean;
  updateBy: number;
  updateDate: string;
}

export interface IIdentificationDocumentTypePaylod {
  identificationDocumentTypeEn: string;
  identificationDocumentTypeId: number;
  identificationDocumentTypeTh: string;
  identificationDocumentTypeCode: string;
  isActive: boolean;
  isExpiredDateRequired: boolean;
  identificationDocument: [];
}

export interface IPrefixMaster {
  cbsPrefixNameEn: string;
  cbsPrefixNameTh: string;
  createBy: number;
  createDate: string;
  dbdPrefixCode: string;
  dbdPrefixFullNameEn: string;
  dbdPrefixFullNameTh: string;
  dbdPrefixNameEn: string;
  dbdPrefixNameTh: string;
  isActive: boolean;
  isDelete: boolean;
  prefixId: number;
  updateBy: number;
  updateDate: string;
}

export interface IPrefixMasterPayload {
  cbsPrefixNameEn: string;
  cbsPrefixNameTh: string;
  dbdPrefixCode: string;
  dbdPrefixFullNameEn: string;
  dbdPrefixFullNameTh: string;
  dbdPrefixNameEn: string;
  dbdPrefixNameTh: string;
  isActive: boolean;
  prefixId: number;
}

export interface IAssetTypeMaster {
  assetTypeId: number;
  cbsAssetCode: string;
  cbsAssetName: string;
  displayText: string;
  isActive: boolean;
  isDelete: boolean;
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
  depositAccountTypeId: number;
  createBy: number;
  createDate: string;
  cbsProductTypeId: number;
  dbdAccountTypeId: number;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
  dbdAccountTypeMaster:IDbdAccountType
}

export interface IDepositAccountTypePayload {
  cbsProductTypeId: number;
  dbdAccountTypeId: number;
  depositAccountTypeId: number;
}
export interface ICbsAccountType {
  cbsAccountTypeId: number;
  cbsAccountTypeName: string;
  isDelete: boolean;
  createBy: number;
  createDate: string;
  updateBy: number;
  updateDate: string;
}

export interface ICbsAccountTypePayload {
  cbsAccountTypeId: number;
  cbsAccountTypeName: string;
}

export interface ICbsProductType {
  cbsProductTypeId: number;
  cbsAccountTypeId: number;
  cbsProductTypeCode: string;
  cbsProductTypeName: string;
  createBy: number;
  updateBy: number;
  isDelete: boolean;
  createDate: string;
  updateDate: string;
}

export interface ICbsProductTypePayload {
  cbsProductTypeId: number;
  cbsAccountTypeId: number;
  cbsProductTypeCode: string;
  cbsProductTypeName: string;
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
  createBy: number;
  createDate: string;
  dbdTitleDeedTypeCode: string;
  dbdTitleDeedTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  titleDeedTypeId: number;
  updateBy: number;
  updateDate: string;
}

export interface ITitleDeedTypeMasterPayload {
  dbdTitleDeedTypeCode: string;
  dbdTitleDeedTypeName: string;
  titleDeedTypeId: number;
  isActive: boolean;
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
  contractTypeId: number;
  createBy: number;
  createDate: string;
  dbdContractTypeCode: string;
  dbdContractTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface IContractTypeMasterPayload {
  contractTypeId: number;
  dbdContractTypeCode: string;
  dbdContractTypeName: string;
  isActive: boolean;
  isDelete: boolean;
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

export interface IClaimSpecificDebtorMasterPayload {
  claimSpecificDebtorId: number;
  dbdClaimSpecificDebtorCode: string;
  dbdClaimSpecificDebtorName: string;
  isActive: boolean;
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
  createBy: number;
  createDate: string;
  dbdAircraftDocumentTypeCode: string;
  dbdAircraftDocumentTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface IAircraftDocumentTypeMasterPayload {
  aircraftDocumentTypeId: number;
  dbdAircraftDocumentTypeCode: string;
  dbdAircraftDocumentTypeName: string;
  isActive: boolean;
}

export interface IPropertyBuildingTypeMaster {
  createBy: number;
  createDate: string;
  dbdPropertyBuildingTypeCode: string;
  dbdPropertyBuildingTypeName: string;
  isActive: boolean;
  isDelete: boolean;
  propertyBuildingTypeId: number;
  updateBy: number;
  updateDate: string;
}

export interface IPropertyBuildingTypeMasterPayload {
  dbdPropertyBuildingTypeCode: string;
  dbdPropertyBuildingTypeName: string;
  propertyBuildingTypeId: number;
  isActive: boolean;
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
  financialInstituteId: number;
  isActive: boolean;
}

export interface IDebtDescriptionMasterPayload {
  debtControlId: number;
  debtDescription: string;
  financialInstituteId: number;
  isActive: boolean;
}

export interface IBaacRegionMaster {
  baacProvinceOfficeMaster: [];
  baacRegionId: number;
  regionShortName: string;
  createBy: number;
  createDate: string;
  isActive: boolean;
  isDelete: boolean;
  org48RegionCode: string;
  regionCode: string;
  regionName: string;
  updateBy: number;
  updateDate: string;
}

export interface IBaacRegionMasterPayload {
  baacRegionId: number;
  org48RegionCode: string;
  regionCode: string;
  regionName: string;
  regionShortName: string;
  isActive: boolean;
}

export interface IBaacProvinceOfficeMaster {
  baacBranchMaster: [];
  baacProvinceOfficeId: number;
  baacRegionId: number;
  baacRegionMaster: {};
  createBy: number;
  createDate: string;
  isActive: boolean;
  isDelete: boolean;
  org48ProvinceOfficeCode: string;
  provinceOfficeCode: string;
  provinceOfficeName: string;
  updateBy: number;
  updateDate: string;
  provinceName: string;
}

export interface IBaacProvinceOfficeMasterPayload {
  baacProvinceOfficeId: number;
  org48ProvinceOfficeCode: string;
  provinceOfficeCode: string;
  provinceOfficeName: string;
  baacRegionId: number;
  provinceName: string;
}

export interface IBaacBranchMaster {
  org48BranchCode: string;
  branchName: string;
  branchCode: string;
  baacBranchId: number;
  baacProvinceOfficeId: number;
  baacProvinceOfficeMaster: {};
  createBy: number;
  createDate: string;
  isActive: boolean;
  isDelete: boolean;
  updateBy: number;
  updateDate: string;
}

export interface IBaacBranchMasterPayload {
  baacBranchId: number;
  baacProvinceOfficeId: number;
  branchCode: string;
  branchName: string;
  org48BranchCode: string;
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
  propertyDocumentTypeId: number;
  isActive: boolean;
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
  rentalTypeId: number;
  isActive: boolean;
}

export interface IPayerInfoMaster {
  address: string;
  createBy: number;
  createDate: string;
  isActive: boolean;
  isDelete: boolean;
  juristicRegistrationNumber: string;
  name: string;
  payerId: number;
  phoneNumber: string;
  postalCode: string;
  updateBy: number;
  updateDate: string;
}

export interface IPayerInfoMasterPayload {
  payerId: number;
  address: string;
  name: string;
  isActive: boolean;
  juristicRegistrationNumber: string;
  phoneNumber: string;
  postalCode: string;
}


export interface ISubDistrictMasterRespone {
  provinces: IProvinceMaster[],
  districts: IDistrictMaster[],
  subDistrict: ISubDistrictMaster
}