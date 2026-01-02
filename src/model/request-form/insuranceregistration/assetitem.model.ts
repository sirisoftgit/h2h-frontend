import { ILetterOfConsentMaster, IRentalAssetTypeMaster, IRentalTypeMaster } from "../../master/masterdata.model";
import { IAddress, IIndividualInfo, IJuristicInfo, IPersonInfo, IPersonType } from "./insuranceregistration";

export interface IAssetItem {
  assetTypeId?: number[]
  assetItemClaimRight?: IAssetItemClaimRight[];
  assetItemDepositAccount?: IAssetItemDepositAccount[];
  assetItemInventoryGoods?: IAssetItemInventoryGoods[];
  assetItemMachine?: IAssetItemMachine[];
  assetItemRentalRight?: IAssetItemRentalRight[];
  assetItemTree?: IAssetItemTree[];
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

  inventoryGoodsTypeId?: number;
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
  machineRegisterationDocumentDate?: string
  addressId?: number;
  address?: IAddress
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
  yearOfManufacture?: number;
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

  rentalType?: IRentalTypeMaster;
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