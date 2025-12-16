import { IInventoryGoodsTypeMaster, IInventoryGoodsUnitMaster, IRentalTypeMaster } from "../../master/masterdata.model";
import { IAddress, IIndividualInfo, IJuristicInfo, IPersonType } from "./insuranceregistration";

export interface IAssetItem {
  assetItemClaimRight?: IAssetItemClaimRight[];
  assetItemDepositAccount?: IAssetItemDepositAccount[];
  assetItemInventoryGoods?: IAssetItemInventoryGoods[];
  assetItemMachine?: IAssetItemMachine[];
  assetItemRentalRight?: IAssetItemRentalRight[];
  assetItemTree?: IAssetItemTree[];
}

export interface IAssetItemClaimRight {
  assetItemClaimRightId?: number;
  assetGroupId?: number;
  collateralOwnerId?: number;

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

  clainRightAssetQuantity?: string;
  claimSpecificDebtorId?: number;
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

  snapDbdClaimSpecificDebtorCode?: string;
  snapDbdClaimSpecificDebtorName?: string;
  snapDbdContactTypeCode?: string;
  snapDbdContactTypeName?: string;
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
}

export interface IAssetItemInventoryGoods {
  assetItemInventoryGoodsId?: number;
  assetGroupId?: number;
  collateralOwnerId?: number;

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
}

export interface IAssetItemMachine {
  assetItemMachineId?: number;
  assetGroupId?: number;
  collateralOwnerId?: number;

  addressId?: number;
  dbdAssetNumber?: string;

  machineName?: string;
  machineBrand?: string;
  machineModel?: string;
  machineSubModel?: string;
  machineType?: string;
  machineSerialNumber?: string;

  machineQuantity?: number;
  yearOfManufacture?: number;

  isRegisteredNumber?: boolean;
  machineRegisteredNumber?: string;
  machineRegisteredDate?: string;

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
}

export interface IAssetItemRentalRight {
  assetItemRentalRightId?: number;
  address?: IAddress;
  assetGroupId?: number;
  collateralOwnerId?: number;

  contractName?: string;
  contractNumber?: string;
  contractDate?: string;
  contractPeriod?: number;

  rentalType?: IRentalTypeMaster;
  rentalTypeId?: number;
  rentalAssetTypeId?: number;
  rentalAssetTypeOtherDetail?: string;
  rentalAssetSize?: string;
  rentalAssetOtherLocation?: string;
  rentalAssetOtherDetail?: string;
  rentalUnitQuantity?: number;

  isRegisteredWithLandOffice?: boolean;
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
}

export interface IAssetItemTree {
  assetItemTreeId?: number;
  assetGroupId?: number;
  collateralOwnerId?: number;

  provinceId?: number;
  districtId?: number;
  subDistrictId?: number;

  titleDeedTypeId?: number;
  titleDeedTypeOtherDetail?: string;
  titleDeedNumber?: string;

  treeTypeId?: number;
  treeTypeOtherDetail?: string;
  treeQuantity?: number;

  raiQuantity?: number;
  nganQuantity?: number;
  squareWaQuantity?: number;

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

  snapDbdTitleDeedTypeCode?: string;
  snapDbdTitleDeedTypeName?: string;
  snapDbdTreeTypeCode?: string;
  snapDbdTreeTypeName?: string;
}
