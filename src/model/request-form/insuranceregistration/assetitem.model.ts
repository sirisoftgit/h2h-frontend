import { IDbdAccountType, ILetterOfConsentMaster, IPropertyDocumentTypeMaster, IRentalAssetTypeMaster, IRentalTypeMaster } from "../../master/masterdata.model";
import { IAddress, IIndividualInfo, IJuristicInfo, IPersonInfo, IPersonType } from "./insuranceregistration";

export interface IAssetItem {
  assetTypeId?: number[]
  assetItemClaimRight?: IAssetItemClaimRight[];
  assetItemDepositAccount?: IAssetItemDepositAccount[];
  assetItemInventoryGoods?: IAssetItemInventoryGoods[];
  assetItemMachine?: IAssetItemMachine[];
  assetItemRentalRight?: IAssetItemRentalRight[];
  assetItemTree?: IAssetItemTree[];
  assetItemAircraft?: IAssetItemAircraft[];
  assetItemBeastOfBurden?: IAssetItemBeastOfBurden[];
  assetItemBussiness?: IAssetItemBussiness[];
  assetItemCar?: IAssetItemCar[];
  assetItemIntellectualProperty?: IAssetItemIntellectualProperty[];
  assetItemOtherAsset?: IAssetItemOtherAsset[];
  assetItemProperty?: IAssetItemProperty[];
  assetItemShip?: IAssetItemShip[];
  assetItemTotal?: IAssetItemTotal[];
}

export interface IAssetItemClaimRight {
  assetItemClaimRightId?: number;
  changeDetail?: string
  assetGroupId?: number;
  collateralOwnerId?: number;
  claimAccountType?: string;
  claimAccountNumber?: string;
  debtorOfRightName?: string
  cbsCollateralNumber?: number
  contractName?: string;
  contractNumber?: string;
  contractDate?: string;
  contractTypeId?: number;
  contractTypeOtherDetail?: string;

  assetBahtAmount?: number;
  assetCurrencyAmount?: number;
  assetCurrencyCode?: string;
  assetExchangeRate?: number;
  assetExchangeDate?: string;

  guaranteeBahtAmount?: number;
  guaranteeCurrencyAmount?: number;
  guaranteeCurrencyCode?: string;
  guaranteeExchangeRate?: number;
  guaranteeExchangeDate?: string;
  claimRightAssetQuantity?: number;
  claimSpecificDebtorId?: number;
  claimSpecificDebtorOtherValue?: string
  nonSpecificDebtorDetail?: string;
  letterOfConsentId?: number;

  dbdAssetNumber?: string;
  remark?: string;

  rightDebtorPersonTypeId?: number;
  rightDebtorPersonType?: IPersonType;

  rightDebtorIndividualId?: number;

  rightDebtorIndividual?: IIndividualInfo;

  rightDebtorJuristicId?: number;
  rightDebtorJuristic?: IJuristicInfo;
  letterOfConsent?: ILetterOfConsentMaster
  snapDbdClaimSpecificDebtorCode?: string;
  snapDbdClaimSpecificDebtorName?: string;
  snapDbdContactTypeCode?: string;
  snapDbdContactTypeName?: string;
  collacteralOwnerInfos?: IPersonInfo[];
}

export interface IAssetItemDepositAccount {
  assetItemDepositAccountId?: number;
  assetGroupId?: number;
  collateralOwnerId?: number;

  accountName?: string;
  accountNumber?: string;
  branchName?: string;

  financialInstituteId?: number;
  depositAccountTypeId?: number;
  dbdAccountTypeMaster: IDbdAccountType
  cbsCollateralNumber?: number

  assetBahtAmount?: number;
  assetCurrencyAmount?: number;
  assetCurrencyCode?: string;
  assetExchangeRate?: number;
  assetExchangeDate?: string;

  guaranteeBahtAmount?: number;
  guaranteeCurrencyAmount?: number;
  guaranteeCurrencyCode?: string;
  guaranteeExchangeRate?: number;
  guaranteeExchangeDate?: string;

  dbdAssetNumber?: string;
  remark?: string;

  snapCbsProductTypeCode?: string;
  snapCbsProductTypeName?: string;
  snapDbdDepositAccountTypeCode?: string;
  snapDbdDepositAccountTypeName?: string;
  collacteralOwnerInfos?: IPersonInfo[];
  changeDetail?: string
}

export interface IAssetItemInventoryGoods {
  assetItemInventoryGoodsId?: number;
  assetGroupId?: number;
  changeDetail?: string
  collateralOwnerId?: number;
  cbsCollateralNumber?: number
  inventoryGoodsTypeDetail?: string

  address?: IAddress;

  cbsInventoryGoodsType?: string;
  dbdInventoryGoodsTypeId?: number;
  inventoryGoodsTypeOtherDetail?: string;
  inventoryGoodsUnitId?: number;
  inventoryGoodsUnitOtherDetail?: string;

  inventoryGoodsQuantity?: number;
  inventoryGoodsQuality?: string;
  inventoryGoodsOtherLocation?: string;

  assetBahtAmount?: number;
  assetCurrencyAmount?: number;
  assetCurrencyCode?: string;
  assetExchangeRate?: number;
  assetExchangeDate?: string;

  guaranteeBahtAmount?: number;
  guaranteeCurrencyAmount?: number;
  guaranteeCurrencyCode?: string;
  guaranteeExchangeRate?: number;
  guaranteeExchangeDate?: string;

  dbdAssetNumber?: string;
  remark?: string;

  isDelete?: boolean;
  createBy?: number;
  createDate?: string;
  updateBy?: number;
  updateDate?: string;

  snapDbdInventoryGoodsTypeCode?: string;
  snapDbdInventoryGoodsTypeName?: string;
  snapDbdInventoryGoodsUnitCode?: string;
  snapDbdInventoryGoodsUnitName?: string;
  collacteralOwnerInfos?: IPersonInfo[];
}

export interface IAssetItemMachine {
  assetItemMachineId?: number;
  assetGroupId?: number;
  assetCategory?: string
  changeDetail?: string
  collateralOwnerId?: number;
  machineRegisterationDocumentNumber?: string
  machineRegisterationDocumentDate?: string
  addressId?: number;
  address?: IAddress
  cbsCollateralNumber?: number
  dbdAssetNumber?: string;
  countryOfManufacture?: string;
  machinePurchaseYear?: string;
  machineStartDate?: string
  machinePurchaseAmount?: number;
  machineName?: string;
  machineBrand?: string;
  machineModel?: string;
  machineSubModel?: string;
  machineType?: string;
  machineSerialNumber?: string;
  machineQuantity?: number;
  yearOfManufacture?: string;
  machineStatus?: string;
  isRegisteredNumber?: boolean;
  machineRegisteredNumber?: string;
  machineRegisteredDate?: string;
  machineryList?: string;
  machineryType?: string;





  checkType?: boolean;
  machineOtherLocation?: string;

  assetBahtAmount?: number;
  assetCurrencyAmount?: number;
  assetCurrencyCode?: string;
  assetExchangeRate?: number;
  assetExchangeDate?: string;

  guaranteeBahtAmount?: number;
  guaranteeCurrencyAmount?: number;
  guaranteeCurrencyCode?: string;
  guaranteeExchangeRate?: number;
  guaranteeExchangeDate?: string;

  referenceMachineDocumentTypeId?: number;
  referenceMachineDocumentNumber?: string;
  referenceMachineDocumentDate?: string;
  referenceMachineDocumentOtherDetail?: string;

  otherCreditorPersonTypeId?: number;
  otherCreditorPersonType?: IPersonType;

  otherCreditorIndividualId?: number;
  otherCreditorIndividual?: IIndividualInfo;

  otherCreditorJuristicId?: number;
  otherCreditorJuristic?: IJuristicInfo;

  otherCreditorAddressId?: number;
  otherCreditorAddress?: IAddress;


  machineRegisterType?: string;
  machineryOwnerShipDocument?: string;
  registraName?: string;
  remark?: string;

  snapDbdMachineDocumentTypeCode?: string;
  snapDbdMachineDocumentTypeName?: string;
  collacteralOwnerInfos?: IPersonInfo[];
}

export interface IAssetItemRentalRight {
  assetItemRentalRightId?: number;
  address?: IAddress;
  assetGroupId?: number;
  changeDetail?: string
  collateralOwnerId?: number;
  // expiredDate?: Date;
  rentalBankName?: string
  rentalRightLetterOfConsentDate?: string
  contractName?: string;
  contractNumber?: string;
  contractDate?: string;
  contractPeriod?: number;
  cbsCollateralNumber?: number
  // rentalType?: IRentalTypeMaster;
  rentalAssetType?: IRentalAssetTypeMaster
  rentalTypeId?: number;
  rentalAssetTypeId?: number;
  rentalAssetTypeOtherDetail?: string;
  rentalAssetSize?: string;
  rentalAssetOtherLocation?: string;
  rentalAssetOtherDetail?: string;
  rentalUnitQuantity?: number;

  isRegisteredWithLandOffice?: string;
  rentalContractNumberType?: string;

  assetBahtAmount?: number;
  assetCurrencyAmount?: number;
  assetCurrencyCode?: string;
  assetExchangeRate?: number;
  assetExchangeDate?: string;

  guaranteeBahtAmount?: number;
  guaranteeCurrencyAmount?: number;
  guaranteeCurrencyCode?: string;
  guaranteeExchangeRate?: number;
  guaranteeExchangeDate?: string;


  letterOfConsent?: ILetterOfConsentMaster
  letterOfConsentId?: number;
  dbdAssetNumber?: string;
  remark?: string;

  assetLessorPersonTypeId?: number;
  assetLessorPersonType?: IPersonType;

  assetLessorIndividualId?: number;
  assetLessorIndividual?: IIndividualInfo;

  assetLessorJuristicId?: number;
  assetLessorJuristic?: IJuristicInfo;

  snapDbdRentalAssetTypeCode?: string;
  snapDbdRentalAssetTypeName?: string;
  snapDbdRentalTypeCode?: string;
  snapDbdRentalTypeName?: string;
  collacteralOwnerInfos?: IPersonInfo[];
}

export interface IAssetItemTree {
  iAssetTree?: IAssetItemTree[]
  treeTypes: ITreeType[];
  changeDetail?: string
  assetBahtAmount: number;
  assetCurrencyAmount: number;
  assetCurrencyCode: string;
  assetExchangeDate: string;
  assetExchangeRate: number;
  assetGroupId: number;
  assetItemTreeId: number;
  collateralOwnerId: number;
  dbdAssetNumber: string;
  districtId: number;
  cbsCollateralNumber?: number
  guaranteeBahtAmount: number;
  guaranteeCurrencyAmount: number;
  guaranteeCurrencyCode: string;
  guaranteeExchangeDate: string;
  guaranteeExchangeRate: number;
  nganQuantity: number;
  provinceId: number;
  raiQuantity: number;
  remark: string;
  snapDbdTitleDeedTypeCode: string;
  snapDbdTitleDeedTypeName: string;
  snapDbdTreeTypeCode: string;
  snapDbdTreeTypeName: string;
  squareWaQuantity: number;
  subDistrictId: number;
  titleDeedNumber: string;
  titleDeedTypeId: number;
  titleDeedTypeOtherDetail: string;
  treeQuantity: number;
  treeTypeId: number;
  treeTypeOtherDetail: string;
  collacteralOwnerInfos?: IPersonInfo[];
  moo?: string;
  village?: string;
}

export interface ITreeType {
  assetItemTreeId: number
  treeTypeId: number | null
  treeTypeOtherDetail: string | null
  treeQuantity: number | null
  isDisable: boolean
}

export interface IAssetItemTreeType {
  assetItemTreeId: number
  treeTypeId: number | null
  treeTypeOtherDetail: string | null
  treeQuantity: number | null
  isDisable: boolean
}

export interface IAssetItemBussiness {
  changeDetail?: string
  juristicTypeId?: number;
  cbsCollateralNumber?: number
  juristicTypeOtherDetail?: string;
  registeredCountryId?: number;
  registrationNumber?: string;
  juristicNameTh?: string;
  assetBahtAmount?: number;
  guaranteeBahtAmount?: number;
  letterOfConsent?: ILetterOfConsentMaster
  address?: IAddress
  collacteralOwnerInfos?: IPersonInfo[];
}

export interface IAssetItemCar {
  isRegisteredNumber?: boolean;
  changeDetail?: string
  carPlateNumber?: string;
  carRegisteredDate?: string;
  registraName?: string;
  engineNumber?: string;
  cbsCollateralNumber?: number
  // chettleTypeId?: number
  referenceCarDocumentDate?: string;
  carTypeId?: number;
  carBrand?: string;
  carModel?: string;
  provinceId?: number;
  referenceCarDocumentTypeId?: number;
  referenceCarDocumentOtherDetail?: string;
  referenceCarDocumentNumber?: string;

  chassisNumber?: string;
  manufactureYear?: string;
  assetQuantity?: number;
  registraOrganization?: string;
  assetBahtAmount?: number;
  guaranteeBahtAmount?: number;
  otherCreditorPersonType?: IPersonType;
  otherCreditorIndividual?: IIndividualInfo;
  otherCreditorAddress?: IAddress;
  otherCreditorJuristic?: IJuristicInfo;
  address?: IAddress
  collacteralOwnerInfos?: IPersonInfo[];
}

export interface IChettleType {
  assetTypeId?: number
  cbsAssetName?: string
}
export interface IAssetItemShip {
  isRegisteredNumber?: boolean;
  changeDetail?: string
  shipPlateNumber?: string;
  registraName?: string;
  shipRegisteredDate?: string;
  shipName?: string;
  shipQuantity?: number;
  shipType?: string;
  imoNumber?: string;
  hullNumber?: string;
  cbsCollateralNumber?: number
  shipSize?: string;
  shipTonGross?: string;
  shipTonnage?: string;
  shipBrand?: string;
  shipModel?: string;
  manufactureYear?: string;
  assetQuantity?: number;
  assetBahtAmount?: number;
  guaranteeBahtAmount?: number;
  referenceShipDocumentTypeId?: number;
  referenceShipDocumentOtherDetail?: string;
  referenceShipDocumentNumber?: string;
  referenceShipDocumentDate?: string;
  collacteralOwnerInfos?: IPersonInfo[];
  otherCreditorPersonType?: IPersonType;
  otherCreditorIndividual?: IIndividualInfo;
  otherCreditorAddress?: IAddress;
  otherCreditorJuristic?: IJuristicInfo;
  address?: IAddress
}
export interface IAssetItemProperty {
  changeDetail?: string
  propertyDocumentTypeId?: number;
  propertyBuildingTypeId?: number;
  propertyRegisteredDate?: string;
  registraName?: string;
  propertyNumber?: string;
  utmMap?: string;
  utmLandNumber?: string;
  cbsCollateralNumber?: number
  surveyNumber?: string;
  raiQuantity?: number;
  constructionListItem?: string;
  assetBahtAmount?: number;
  guaranteeBahtAmount?: number;
  // propertyDocumentTypeMaster?: IPropertyDocumentTypeMaster
  parcelPageNumber?: string;
  parcelNumber?: string;
  parcelSheet?: string;

  totalAreaSquareMetreQuantity?: number;
  propertyBuildingTypeOtherDetail?: string;
  propertyLocation?: string;

  parcelBookNumber?: string;

  parcelFloor?: number;
  buildingNumber?: string;
  buildingName?: string;
  balconyAreaSquareMetreQuantity?: string;
  buildingRegisteredNumber?: string;
  buildingFloorQuantity?: string;

  collacteralOwnerInfos?: IPersonInfo[];
  otherCreditorPersonType?: IPersonType;
  otherCreditorIndividual?: IIndividualInfo;
  otherCreditorAddress?: IAddress;
  otherCreditorJuristic?: IJuristicInfo;
  address?: IAddress
}
export interface IAssetItemAircraft {
  aircraftModel?: string;
  serialNumber?: string;
  referenceAircraftDocumentTypeId?: number;
  referenceAircraftDocumentNumber?: string;
  referenceAircraftDocumentDate?: string;
  aircraftBrand?: string;
  cbsCollateralNumber?: number
  isRegisteredNumber?: boolean;
  registrationMark?: string;
  registraName?: string;
  manufacturingYear?: string;
  ageYear?: number;
  ageMonth?: number;
  ageDay?: number;
  engineType?: string;
  engineNumber?: string;
  engineQuantity?: number;
  maxTakeOffMass?: number;
  ownStatus?: string;
  aircraftRegisteredDate?: string;
  assetQuantity?: number;
  registraOrganization?: string;
  changeDetail?: string
  assetBahtAmount?: number;
  guaranteeBahtAmount?: number;
  otherCreditorPersonType?: IPersonType;
  otherCreditorIndividual?: IIndividualInfo;
  otherCreditorAddress?: IAddress;
  otherCreditorJuristic?: IJuristicInfo;
  collacteralOwnerInfos?: IPersonInfo[];
  address?: IAddress
}
export interface IAssetItemBeastOfBurden {
  isRegisteredNumber?: boolean;
  beastOfBurdenTypeId?: number;
  identityTicket?: string;
  beastOfBurdenQuantity?: number;
  unit?: string;
  receiveDate?: string;
  changeDetail?: string
  cbsCollateralNumber?: number
  assetBahtAmount?: number;
  guaranteeBahtAmount?: number;
  referenceBeastOfBurdenDocumentOtherDetail?: string;
  otherCreditorPersonType?: IPersonType;
  otherCreditorIndividual?: IIndividualInfo;
  otherCreditorAddress?: IAddress;
  otherCreditorJuristic?: IJuristicInfo;
  collacteralOwnerInfos?: IPersonInfo[];
}
export interface IAssetItemIntellectualProperty {
  isRegisteredNumber?: boolean;
  changeDetail?: string
  intellectualPropertyTypeId?: number;
  intellectualPropertyTypeOtherDetail?: string;
  cbsCollateralNumber?: number
  intellectualPropertyRequestNumber?: string;
  intellectualPropertyRegisteredNumber?: string;
  intellectualPropertyRegisteredDate?: string;
  expiryDate?: string;
  intellectualPropertyName?: string;
  registeredCountryId?: number;
  registraName?: string;
  registrationEvidenceDocument?: string;
  assetQuantity?: number;
  assetBahtAmount?: number;
  guaranteeBahtAmount?: number;
  otherCreditorPersonType?: IPersonType;
  otherCreditorIndividual?: IIndividualInfo;
  otherCreditorAddress?: IAddress;
  otherCreditorJuristic?: IJuristicInfo;
  collacteralOwnerInfos?: IPersonInfo[];
}
export interface IAssetItemOtherAsset {
  changeDetail?: string
  otherAssetDescription?: string;
  assetQuantity?: number;
  unit?: string;
  cbsCollateralNumber?: number
  receiveDate?: string;
  assetBahtAmount?: number;
  guaranteeBahtAmount?: number;
  collacteralOwnerInfos?: IPersonInfo[];
}

export interface IAssetItemTotal {
  changeDetail?: string
  assetBahtAmount?: number;
  cbsCollateralNumber?: number
  guaranteeBahtAmount?: number;
  collacteralOwnerInfos?: IPersonInfo[];
}