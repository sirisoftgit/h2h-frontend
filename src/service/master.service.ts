import { api } from "./http.service";
import {
  IAircraftDocumentTypeMaster,
  IAircraftDocumentTypeMasterPayload,
  IAssetTypeMaster,
  IAssetTypeMasterPayload,
  IBeastOfBurdenTypeMaster,
  IBeastOfBurdenTypeMasterPayload,
  ICarDocumentTypeMaster,
  ICarDocumentTypeMasterPayload,
  ICarTypeMaster,
  ICarTypeMasterPayload,
  IContractTypeMaster,
  IContractTypeMasterPayload,
  ICountryMaster,
  ICountryMasterPayload,
  IDepositAccountType,
  IDepositAccountTypePayload,
  IDistrictMaster,
  IDistrictMasterPayload,
  IHolidayMaster,
  IHolidayMasterPayload,
  IIdentificationDocumentType,
  IIdentificationDocumentTypePaylod,
  IIntellectualPropertyTypeMaster,
  IIntellectualPropertyTypeMasterPayload,
  IInventoryGoodsTypeMaster,
  IInventoryGoodsTypeMasterPayload,
  IInventoryGoodsUnitMaster,
  IInventoryGoodsUnitMasterPayload,
  IMachineDocumentTypeId,
  IMachineDocumentTypeIdPayload,
  IPayerInfoMaster,
  IPayerInfoMasterPayload,
  IPrefixMaster,
  IPrefixMasterPayload,
  IPropertyBuildingTypeMaster,
  IPropertyBuildingTypeMasterPayload,
  IPropertyDocumentTypeMaster,
  IPropertyDocumentTypeMasterPayload,
  IProvinceMaster,
  IProvinceMasterPayload,
  IBaacProvinceOfficeMaster,
  IBaacProvinceOfficeMasterPayload,
  IRentalAssetTypeMaster,
  IRentalAssetTypeMasterPayload,
  IRentalTypeMaster,
  IRentalTypeMasterPayload,
  IShipDocumentTypeMaster,
  IShipDocumentTypeMasterPayload,
  ITitleDeedTypeMaster,
  ITitleDeedTypeMasterPayload,
  ITreeTypeMaster,
  ITreeTypeMasterPayload,
  IBaacBranchMasterPayload,
  IBaacBranchMaster,
  IBaacRegionMasterPayload,
  IBaacRegionMaster,
  ISubDistrictMaster,
  ISubDistrictMasterPayload,
  IDebtDescriptionMasterPayload,
  IJuristicTypePayload,
  IJuristicType,
  IClaimSpecificDebtorMaster,
  IClaimSpecificDebtorMasterPayload,
  ISubDistrictMasterRespone,
  ICbsCustomerTypePayload,
  ICbsCustomerType,
  ICustomerJuristicTypeMappingPayload,
  ICustomerJuristicTypeMapping,
  IDbdAccountType,
  IDbdAccountTypePayload,
} from "../model/master/masterdata.model";
import { IDebtControlMaster } from "../model/master/masterdata.model";
import { IDebtControlMasterPayload } from "../model/master/masterdata.model";
import { IPaggingSearch, IResPagging } from "../model/common.model";
import { IBaacBranchMasterCreate } from "../model/request-form/approvalrequest.model";

const MasterService = {
  // _________________________________Holiday____________________________________
  async postGetSometHolidayMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IHolidayMaster>> {
    return api.post("/api/master/holiday-master/getsome", { ...pagging });
  },

  async postHolidayMaster(
    payload: IHolidayMasterPayload
  ): Promise<IHolidayMasterPayload> {
    return api.post("/api/master/holiday-master", payload);
  },

  async putHolidayMaster(
    payload: IHolidayMasterPayload
  ): Promise<IHolidayMaster> {
    return api.put(`/api/master/holiday-master`, payload);
  },

  async deleteHolidayMaster(holidayId: number): Promise<IHolidayMasterPayload> {
    return api.delete(`/api/master/holiday-master/${holidayId}`);
  },

  // _________________________________Asset____________________________________
  async getAssetTypeMaster(): Promise<IResPagging<IAssetTypeMaster>> {
    return api.get("/api/master/asset-type-master");
  },

  async postGetSomeAssetTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IAssetTypeMaster>> {
    return api.post("/api/master/asset-type-master/getsome", { ...pagging });
  },

  async postAssetTypeMaster(
    payload: IAssetTypeMasterPayload
  ): Promise<IAssetTypeMasterPayload> {
    return api.post("/api/master/asset-type-master", payload);
  },

  async getAssetTypeMasterById(assetTypeId: number): Promise<IAssetTypeMaster> {
    return api.get(`/api/master/asset-type-master/${assetTypeId}`);
  },

  async putAssetTypeMaster(
    payload: IAssetTypeMasterPayload[]
  ): Promise<IAssetTypeMasterPayload> {
    return api.put("/api/master/asset-type-master", payload);
  },

  // _________________________________Deposit____________________________________
  async getDepositAccountType(): Promise<IDepositAccountType[]> {
    return api.get("/api/master/deposit-account-type-master");
  },

  async postGetSomeDepositAccountType(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IDepositAccountType>> {
    return api.post("/api/master/deposit-account-type-master/getsome", {
      ...pagging,
    });
  },

  async postDepositAccountType(
    payload: IDepositAccountTypePayload
  ): Promise<IDepositAccountTypePayload> {
    return api.post("/api/master/deposit-account-type-master", payload);
  },

  async getDepositAccountTypeById(
    depositAccountTypeId: number
  ): Promise<IDepositAccountType> {
    return api.get(
      `/api/master/deposit-account-type-master/${depositAccountTypeId}`
    );
  },

  async putDepositAccountType(
    payload: IDepositAccountTypePayload
  ): Promise<IDepositAccountTypePayload> {
    return api.put("/api/master/deposit-account-type-master", payload);
  },

  async deleteDepositAccountTypeById(
    depositAccountTypeId: number
  ): Promise<IDepositAccountTypePayload> {
    return api.delete(
      `/api/master/deposit-account-type-master/${depositAccountTypeId}`
    );
  },

  // _________________________________Machine____________________________________
  async postMachine(
    payload: IMachineDocumentTypeIdPayload
  ): Promise<IMachineDocumentTypeIdPayload> {
    return api.post("/api/master/machine-document-type-master", payload);
  },

  async getMachine(): Promise<IMachineDocumentTypeId[]> {
    return api.get("/api/master/machine-document-type-master");
  },

  // _________________________________Tree____________________________________
  async getTreeTypeMaster(): Promise<ITreeTypeMaster[]> {
    return api.get("/api/master/tree-type-master");
  },

  async postGetSomeTreeTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<ITreeTypeMaster>> {
    return api.post("/api/master/tree-type-master/getsome", { ...pagging });
  },

  async getTreeTypeMasterById(treeTypeId: number): Promise<ITreeTypeMaster> {
    return api.get(`/api/master/tree-type-master/${treeTypeId}`);
  },

  async postTreeTypeMaster(
    payload: ITreeTypeMasterPayload
  ): Promise<ITreeTypeMasterPayload> {
    return api.post("/api/master/tree-type-master", payload);
  },

  async putTreeTypeMaster(
    payload: ITreeTypeMasterPayload
  ): Promise<ITreeTypeMasterPayload> {
    return api.put("/api/master/tree-type-master", payload);
  },

  async deleteTreeTypeMasterById(treeTypeId: number): Promise<ITreeTypeMaster> {
    return api.delete(`/api/master/tree-type-master/${treeTypeId}`);
  },

  // _________________________________InventoryGoodsType____________________________________
  async getInventoryGoodsTypeMaster(): Promise<IInventoryGoodsTypeMaster[]> {
    return api.get("/api/master/inventory-goods-type-master");
  },

  async postGetSomeInventoryGoodsTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IInventoryGoodsTypeMaster>> {
    return api.post("/api/master/inventory-goods-type-master/getsome", {
      ...pagging,
    });
  },

  async getInventoryGoodsTypeMasterById(
    inventoryGoodsTypeId: number
  ): Promise<IInventoryGoodsTypeMaster> {
    return api.get(
      `/api/master/inventory-goods-type-master/${inventoryGoodsTypeId}`
    );
  },

  async postInventoryGoodsTypeMaster(
    payload: IInventoryGoodsTypeMasterPayload
  ): Promise<IInventoryGoodsTypeMasterPayload> {
    return api.post("/api/master/inventory-goods-type-master", payload);
  },

  async putInventoryGoodsTypeMaster(
    payload: IInventoryGoodsTypeMasterPayload
  ): Promise<IInventoryGoodsTypeMasterPayload> {
    return api.put("/api/master/inventory-goods-type-master", payload);
  },

  async deleteInventoryGoodsTypeMaster(
    inventoryGoodsTypeId: number
  ): Promise<IInventoryGoodsTypeMasterPayload> {
    return api.delete(
      `/api/master/inventory-goods-type-master/${inventoryGoodsTypeId}`
    );
  },

  // _________________________________InventoryGoodsUnit____________________________________
  async postInventoryGoodsUnitMaster(
    payload: IInventoryGoodsUnitMasterPayload
  ): Promise<IInventoryGoodsUnitMasterPayload> {
    return api.post("/api/master/inventory-goods-unit-master", payload);
  },

  async getInventoryGoodsUnitMaster(): Promise<IInventoryGoodsUnitMaster[]> {
    return api.get("/api/master/inventory-goods-unit-master");
  },

  async postGetSomeInventoryGoodsUnitMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IInventoryGoodsUnitMaster>> {
    return api.post("/api/master/inventory-goods-unit-master/getsome", {
      ...pagging,
    });
  },

  async getInventoryGoodsUnitMasterById(
    inventoryGoodsUnitId: number
  ): Promise<IInventoryGoodsUnitMaster> {
    return api.get(
      `/api/master/inventory-goods-unit-master/${inventoryGoodsUnitId}`
    );
  },

  async putInventoryGoodsUnitMaster(
    payload: IInventoryGoodsUnitMasterPayload
  ): Promise<IInventoryGoodsUnitMasterPayload> {
    return api.put("/api/master/inventory-goods-unit-master", payload);
  },

  async deleteInventoryGoodsUnitMaster(
    inventoryGoodsUnitId: number
  ): Promise<IInventoryGoodsUnitMaster> {
    return api.delete(
      `/api/master/inventory-goods-unit-master/${inventoryGoodsUnitId}`
    );
  },

  // _________________________________CarType____________________________________
  async getCarTypeMaster(): Promise<ICarTypeMaster[]> {
    return api.get("/api/master/car-type-master");
  },

  async postGetSomeCarTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<ICarTypeMaster>> {
    return api.post("/api/master/car-type-master/getsome", { ...pagging });
  },

  async postCarTypeMaster(
    payload: ICarTypeMasterPayload
  ): Promise<ICarTypeMasterPayload> {
    return api.post("/api/master/car-type-master", payload);
  },

  async putCarTypeMaster(
    payload: ICarTypeMasterPayload
  ): Promise<ICarTypeMasterPayload> {
    return api.put("/api/master/car-type-master", payload);
  },

  async getCarTypeMasterById(carTypeId: number): Promise<ICarTypeMaster> {
    return api.get(`/api/master/car-type-master/${carTypeId}`);
  },

  async deleteCarTypeMasterById(carTypeId: number): Promise<ICarTypeMaster> {
    return api.delete(`/api/master/car-type-master/${carTypeId}`);
  },

  // _________________________________InventoryGoodsUnit____________________________________
  async getIntellectualPropertyTypeMaster(): Promise<
    IIntellectualPropertyTypeMaster[]
  > {
    return api.get("/api/master/intellectual-property-type-master");
  },

  async postGetSomeIntellectualPropertyTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IIntellectualPropertyTypeMaster>> {
    return api.post("/api/master/intellectual-property-type-master/getsome", {
      ...pagging,
    });
  },

  async postIntellectualPropertyTypeMaster(
    payload: IIntellectualPropertyTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/intellectual-property-type-master", payload);
  },

  async putIntellectualPropertyTypeMaster(
    payload: IIntellectualPropertyTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/intellectual-property-type-master", payload);
  },

  async deleteIntellectualPropertyTypeMasterById(
    intellectualPropertyTypeId: number
  ): Promise<IIntellectualPropertyTypeMaster> {
    return api.delete(
      `/api/master/intellectual-property-type-master/${intellectualPropertyTypeId}`
    );
  },

  // _________________________________BeastOfBurdenTypeMaster____________________________________

  async getBeastOfBurdenTypeMaster(): Promise<IBeastOfBurdenTypeMaster[]> {
    return api.get("/api/master/beast-of-burden-type-master");
  },

  async postGetSomeBeastOfBurdenTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IBeastOfBurdenTypeMaster>> {
    return api.post("/api/master/beast-of-burden-type-master/getsome", {
      ...pagging,
    });
  },

  async postBeastOfBurdenTypeMaster(
    payload: IBeastOfBurdenTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/beast-of-burden-type-master", payload);
  },

  async putBeastOfBurdenTypeMaster(
    payload: IBeastOfBurdenTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/beast-of-burden-type-master", payload);
  },

  async deleteBeastOfBurdenTypeMasterById(
    beastOfBurdenTypeId: number
  ): Promise<IBeastOfBurdenTypeMasterPayload> {
    return api.delete(
      `/api/master/beast-of-burden-type-master/${beastOfBurdenTypeId}`
    );
  },

  // region Rental
  // _________________________________BeastOfBurdenTypeMaster____________________________________
  async getRentalAssetTypeMaster(): Promise<IRentalAssetTypeMaster[]> {
    return api.get("/api/master/rental-asset-type-master");
  },

  async postGetSomeRentalAssetTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IRentalAssetTypeMaster>> {
    return api.post("/api/master/rental-asset-type-master/getsome", {
      ...pagging,
    });
  },

  async postRentalAssetTypeMaster(
    payload: IRentalAssetTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/rental-asset-type-master", payload);
  },

  async putRentalAssetTypeMaster(
    payload: IRentalAssetTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/rental-asset-type-master", payload);
  },

  async deleteRentalAssetTypeMasterById(
    rentalAssetTypeId: number
  ): Promise<IRentalAssetTypeMasterPayload> {
    return api.delete(
      `/api/master/rental-asset-type-master/${rentalAssetTypeId}`
    );
  },
  // Endregion Rental

  // _________________________________PropertyDocumentTypeMaster____________________________________
  async getPropertyDocumentTypeMaster(): Promise<
    IPropertyDocumentTypeMaster[]
  > {
    return api.get("/api/master/property-document-type-master");
  },

  async postGetSomePropertyDocumentTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IPropertyDocumentTypeMaster>> {
    return api.post("/api/master/property-document-type-master/getsome", {
      ...pagging,
    });
  },
  async postPropertyDocumentTypeMaster(
    payload: IPropertyDocumentTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/property-document-type-master", payload);
  },

  async putPropertyDocumentTypeMaster(
    payload: IPropertyDocumentTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/property-document-type-master", payload);
  },

  async deletePropertyDocumentTypeMasterById(
    propertyDocumentTypeId: number
  ): Promise<IPropertyDocumentTypeMasterPayload> {
    return api.delete(
      `/api/master/property-document-type-master/${propertyDocumentTypeId}`
    );
  },

  // _________________________________AircraftDocumentTypeMaster____________________________________
  async getAircraftDocumentTypeMaster(): Promise<
    IAircraftDocumentTypeMaster[]
  > {
    return api.get("/api/master/aircraft-document-type-master");
  },

  async postGetSomeAircraftDocumentTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IAircraftDocumentTypeMaster>> {
    return api.post("/api/master/aircraft-document-type-master/getsome", {
      ...pagging,
    });
  },

  async postAircraftDocumentTypeMaster(
    payload: IAircraftDocumentTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/aircraft-document-type-master", payload);
  },

  async putAircraftDocumentTypeMaster(
    payload: IAircraftDocumentTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/aircraft-document-type-master", payload);
  },

  async deleteAircraftDocumentTypeMasterById(
    aircraftDocumentTypeId: number
  ): Promise<IAircraftDocumentTypeMasterPayload> {
    return api.delete(
      `/api/master/aircraft-document-type-master/${aircraftDocumentTypeId}`
    );
  },

  // _________________________________CarDocumentTypeMaster____________________________________
  async getCarDocumentTypeMaster(): Promise<ICarDocumentTypeMaster[]> {
    return api.get("/api/master/car-document-type-master");
  },

  async postGetSomeCarDocumentTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<ICarDocumentTypeMaster>> {
    return api.post("/api/master/car-document-type-master/getsome", {
      ...pagging,
    });
  },

  async postCarDocumentTypeMaster(
    payload: ICarDocumentTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/car-document-type-master", payload);
  },

  async putCarDocumentTypeMaster(
    payload: ICarDocumentTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/car-document-type-master", payload);
  },

  async deleteCarDocumentTypeMasterById(
    carDocumentTypeId: number
  ): Promise<ICarDocumentTypeMasterPayload> {
    return api.delete(
      `/api/master/car-document-type-master/${carDocumentTypeId}`
    );
  },

  // _________________________________ShipDocumentTypeMaster____________________________________
  async getShipDocumentTypeMaster(): Promise<IShipDocumentTypeMaster[]> {
    return api.get("/api/master/ship-document-type-master");
  },

  async postGetSomeShipDocumentTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IShipDocumentTypeMaster>> {
    return api.post("/api/master/ship-document-type-master/getsome", {
      ...pagging,
    });
  },

  async postShipDocumentTypeMaster(
    payload: IShipDocumentTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/ship-document-type-master", payload);
  },

  async putShipDocumentTypeMaster(
    payload: IShipDocumentTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/ship-document-type-master", payload);
  },

  async deleteShipDocumentTypeMasterById(
    shipDocumentTypeId: number
  ): Promise<IShipDocumentTypeMasterPayload> {
    return api.delete(
      `/api/master/ship-document-type-master/${shipDocumentTypeId}`
    );
  },

  // _________________________________ContractTypeMaster____________________________________
  async getContractTypeMaster(): Promise<IContractTypeMaster[]> {
    return api.get("/api/master/contract-type-master");
  },

  async postGetSomeContractTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IContractTypeMaster>> {
    return api.post("/api/master/contract-type-master/getsome", { ...pagging });
  },

  async postContractTypeMaster(
    payload: IContractTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/contract-type-master", payload);
  },

  async putContractTypeMaster(
    payload: IContractTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/contract-type-master", payload);
  },

  async deleteContractTypeMasterById(
    contractTypeId: number
  ): Promise<IContractTypeMasterPayload> {
    return api.delete(`/api/master/contract-type-master/${contractTypeId}`);
  },

  // _________________________________PropertyBuildingTypeMaster____________________________________
  async getPropertyBuildingTypeMaster(): Promise<
    IPropertyBuildingTypeMaster[]
  > {
    return api.get("/api/master/property-building-type-master");
  },

  async postGetSomePropertyBuildingTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IPropertyBuildingTypeMaster>> {
    return api.post("/api/master/property-building-type-master/getsome", {
      ...pagging,
    });
  },

  async postPropertyBuildingTypeMaster(
    payload: IPropertyBuildingTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/property-building-type-master", payload);
  },

  async putPropertyBuildingTypeMaster(
    payload: IPropertyBuildingTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/property-building-type-master", payload);
  },

  async deletePropertyBuildingTypeMasterById(
    contractTypeId: number
  ): Promise<IPropertyBuildingTypeMasterPayload> {
    return api.delete(
      `/api/master/property-building-type-master/${contractTypeId}`
    );
  },

  // _________________________________PrefixMaster____________________________________
  async getPrefixMaster(): Promise<IPrefixMaster[]> {
    return api.get("/api/master/prefix-master");
  },

  async getPrefixMasterCreateDropdown(): Promise<{ prefix: IPrefixMaster[] }> {
    return api.get(`/api/master/prefix-master/create`);
  },

  async postGetSomePrefixMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IPrefixMaster>> {
    return api.post("/api/master/prefix-master/getsome", { ...pagging });
  },

  async postPrefixMaster(payload: IPrefixMasterPayload): Promise<unknown> {
    return api.post("/api/master/prefix-master", payload);
  },

  async putPrefixMaster(payload: IPrefixMasterPayload): Promise<unknown> {
    return api.put("/api/master/prefix-master", payload);
  },

  async deletePrefixMasterById(
    prefixId: number
  ): Promise<IPrefixMasterPayload> {
    return api.delete(`/api/master/prefix-master/${prefixId}`);
  },

  // _________________________________IdentificationDocumentType____________________________________
  async getIdentificationDocumentType(): Promise<
    IIdentificationDocumentType[]
  > {
    return api.get("/api/master/identification-document-type-master");
  },

  async postGetSomeIdentificationDocumentType(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IIdentificationDocumentType>> {
    return api.post("/api/master/identification-document-type-master/getsome", {
      ...pagging,
    });
  },

  async postIdentificationDocumentType(
    payload: IIdentificationDocumentTypePaylod
  ): Promise<unknown> {
    return api.post("/api/master/identification-document-type-master", payload);
  },

  async putIdentificationDocumentType(
    payload: IIdentificationDocumentTypePaylod
  ): Promise<unknown> {
    return api.put("/api/master/identification-document-type-master", payload);
  },

  async deleteIdentificationDocumentTypeById(
    identificationDocumentTypeId: number
  ): Promise<IIdentificationDocumentTypePaylod> {
    return api.delete(
      `/api/master/identification-document-type-master/${identificationDocumentTypeId}`
    );
  },

  // _________________________________TitleDeedTypeMaster____________________________________
  async getTitleDeedTypeMaster(): Promise<ITitleDeedTypeMaster[]> {
    return api.get("/api/master/title-deed-type-master");
  },

  async postGetSomeTitleDeedTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<ITitleDeedTypeMaster>> {
    return api.post("/api/master/title-deed-type-master/getsome", {
      ...pagging,
    });
  },

  async postTitleDeedTypeMaster(
    payload: ITitleDeedTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/title-deed-type-master", payload);
  },

  async putTitleDeedTypeMaster(
    payload: ITitleDeedTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/title-deed-type-master", payload);
  },

  async deleteTitleDeedTypeMasterById(
    titleDeedTypeId: number
  ): Promise<IIdentificationDocumentTypePaylod> {
    return api.delete(`/api/master/title-deed-type-master/${titleDeedTypeId}`);
  },

  // _________________________________RentalTypeMaster____________________________________
  async getRentalTypeMaster(): Promise<IRentalTypeMaster[]> {
    return api.get("/api/master/rental-type-master");
  },

  async postGetSomeRentalTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IRentalTypeMaster>> {
    return api.post("/api/master/rental-type-master/getsome", { ...pagging });
  },

  async postRentalTypeMaster(
    payload: IRentalTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/rental-type-master", payload);
  },

  async putRentalTypeMaster(
    payload: IRentalTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/rental-type-master", payload);
  },

  async deleteRentalTypeMasterById(
    rentalTypeId: number
  ): Promise<IRentalTypeMasterPayload> {
    return api.delete(`/api/master/rental-type-master/${rentalTypeId}`);
  },

  // _________________________________CountryMaster____________________________________
  async getCountryMaster(
    payload: IPaggingSearch
  ): Promise<IResPagging<ICountryMaster>> {
    return api.post("/api/master/country-master/getsome", { ...payload });
  },
  async postGetSomeCountryMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<ICountryMaster>> {
    return api.post("/api/master/country-master/getsome", { ...pagging });
  },

  async postCountryMaster(payload: ICountryMasterPayload): Promise<unknown> {
    return api.post("/api/master/country-master", payload);
  },

  async putCountryMaster(payload: ICountryMasterPayload): Promise<unknown> {
    return api.put("/api/master/country-master", payload);
  },

  async deleteCountryMasterById(
    countryId: number
  ): Promise<ICountryMasterPayload> {
    return api.delete(`/api/master/country-master/${countryId}`);
  },

  // _________________________________CountryMaster____________________________________
  async getProvinceMaster(): Promise<IProvinceMaster[]> {
    return api.get("/api/master/province-master");
  },

  async postGetSomeProvinceMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IProvinceMaster>> {
    return api.post("/api/master/province-master/getsome", { ...pagging });
  },

  async postProvinceMaster(payload: IProvinceMasterPayload): Promise<unknown> {
    return api.post("/api/master/province-master", payload);
  },

  async putProvinceMaster(payload: IProvinceMasterPayload): Promise<unknown> {
    return api.put("/api/master/province-master", payload);
  },

  async deleteProvinceMasterById(
    provinceId: number
  ): Promise<IProvinceMasterPayload> {
    return api.delete(`/api/master/province-master/${provinceId}`);
  },

  // _________________________________DistrictMaster____________________________________
  async getDistrictMaster(): Promise<IDistrictMaster[]> {
    return api.get("/api/master/district-master");
  },

  async postGetSomeDistrictMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IDistrictMaster>> {
    return api.post("/api/master/district-master/getsome", { ...pagging });
  },

  async postDistrictMaster(payload: IDistrictMasterPayload): Promise<unknown> {
    return api.post("/api/master/district-master", payload);
  },

  async putDistrictMaster(payload: IDistrictMasterPayload): Promise<unknown> {
    return api.put("/api/master/district-master", payload);
  },

  async deleteDistrictMasterById(
    districtId: number
  ): Promise<IDistrictMasterPayload> {
    return api.delete(`/api/master/district-master/${districtId}`);
  },

  // _________________________________DebtControlMaster____________________________________
  async getDebtControlMaster(): Promise<IDebtControlMaster[]> {
    return api.get("/api/master/debt-control-master");
  },

  async postGetSomeDebtControlMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IDebtControlMaster>> {
    return api.post("/api/master/debt-control-master/getsome", { ...pagging });
  },

  async postDebtControlMaster(
    payload: IDebtControlMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/debt-control-master", payload);
  },

  async putDebtControlMaster(
    payload: IDebtControlMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/debt-control-master", payload);
  },

  async deleteDebtControlMasterById(
    debtControlId: number
  ): Promise<IDebtControlMasterPayload> {
    return api.delete(`/api/master/debt-control-master/${debtControlId}`);
  },

  // _________________________________DebtDescriptionMaster____________________________________
  async getDebtDescriptionMaster(): Promise<IDebtControlMaster[]> {
    return api.get("/api/master/debt-description-master");
  },

  async postDebtDescriptionMaster(
    payload: IDebtDescriptionMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/debt-description-master", payload);
  },

  async putDebtDescriptionMaster(
    payload: IDebtDescriptionMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/debt-description-master", payload);
  },

  async deleteDebtDescriptionMasterById(
    debtDescriptionId: number
  ): Promise<IDebtDescriptionMasterPayload> {
    return api.delete(
      `/api/master/debt-description-master/${debtDescriptionId}`
    );
  },

  // _________________________________PayerInfoMaster____________________________________
  async getPayerInfoMaster(): Promise<IPayerInfoMaster[]> {
    return api.get("/api/master/payer-info-master");
  },

  async postPayerInfoMaster(
    payload: IPayerInfoMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/payer-info-master", payload);
  },

  async putPayerInfoMaster(payload: IPayerInfoMasterPayload): Promise<unknown> {
    return api.put("/api/master/payer-info-master", payload);
  },

  async deletePayerInfoMasterById(
    payerId: number
  ): Promise<IPayerInfoMasterPayload> {
    return api.delete(`/api/master/payer-info-master/${payerId}`);
  },

  // _________________________________BaacProvinceMaster____________________________________
  async postGetSomeBaacProvinceMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IBaacProvinceOfficeMaster>> {
    return api.post(
      "/api/master/baac-organization-master/baac-province-office-master/getsome",
      { ...pagging }
    );
  },

  async getBaacProvinceMaster(): Promise<IBaacProvinceOfficeMaster[]> {
    return api.get(
      "/api/master/baac-organization-master/baac-province-office-master"
    );
  },

  async postBaacProvinceMasterByName(
    payload: IBaacProvinceOfficeMasterPayload
  ): Promise<unknown> {
    return api.post(
      "/api/master/baac-organization-master/baac-province-office-master/getsome",
      payload
    );
  },

  async postBaacProvinceMaster(
    payload: IBaacProvinceOfficeMasterPayload
  ): Promise<unknown> {
    return api.post(
      "/api/master/baac-organization-master/baac-province-office-master",
      payload
    );
  },

  async putBaacProvinceMaster(
    payload: IBaacProvinceOfficeMasterPayload
  ): Promise<unknown> {
    return api.put(
      "/api/master/baac-organization-master/baac-province-office-master",
      payload
    );
  },

  async deleteBaacProvinceMasterById(
    provinceId: number
  ): Promise<IBaacProvinceOfficeMasterPayload> {
    return api.delete(
      `/api/master/baac-organization-master/baac-province-office-master/${provinceId}`
    );
  },

  // //drop down baac province
  // async getBaacRegionMasterCreate(): Promise<{}> {
  //   return api.get(`/api/master/baac-organization-master/baac-province-office-master/create`);
  // },

  // _________________________________BaacRegionMaster____________________________________
  async getBaacRegionMaster(): Promise<IBaacRegionMaster[]> {
    return api.get(
      "/master/baac-organization-master/baac-region-master/getsome"
    );
  },

  async getBaacRegionMasterSearch(
    pagging: IPaggingSearch
  ): Promise<IBaacRegionMaster[]> {
    return api.post(
      "/api/master/baac-organization-master/baac-region-master/getsome",
      { ...pagging }
    );
  },

  async postGetSomeBaacRegionMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IBaacRegionMaster>> {
    return api.post(
      "/api/master/baac-organization-master/baac-region-master/getsome",
      { ...pagging }
    );
  },

  async postBaacRegionMaster(
    payload: IBaacRegionMasterPayload
  ): Promise<unknown> {
    return api.post(
      "/api/master/baac-organization-master/baac-region-master",
      payload
    );
  },

  async putBaacRegionMaster(
    payload: IBaacRegionMasterPayload
  ): Promise<unknown> {
    return api.put(
      "/api/master/baac-organization-master/baac-region-master",
      payload
    );
  },

  async deleteBaacRegionMasterById(
    regionId: number
  ): Promise<IBaacRegionMasterPayload> {
    return api.delete(
      `/api/master/baac-organization-master/baac-region-master/${regionId}`
    );
  },

  // _________________________________BaacBranchMaster____________________________________
  async postGetSomeBaacBranchMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IBaacBranchMaster>> {
    return api.post(
      "/api/master/baac-organization-master/baac-branch-master/getsome",
      { ...pagging }
    );
  },

  async getBaacBranchMaster(): Promise<IBaacBranchMaster> {
    return api.get(
      "/api/master/baac-organization-master/baac-organization-master"
    );
  },

    async getBaacBranchMasterCreateDropdown(): Promise<IBaacBranchMasterCreate> {
    return api.get(
      "/api/master/baac-organization-master/baac-branch-master/create"
    );
  },


  async postBaacBranchMasterByName(
    payload: IBaacBranchMasterPayload
  ): Promise<unknown> {
    return api.post(
      "/api/master/baac-organization-master/baac-branch-master/getsome",
      payload
    );
  },

  async postBaacBranchMaster(
    payload: IBaacBranchMasterPayload
  ): Promise<unknown> {
    return api.post(
      "/api/master/baac-organization-master/baac-branch-master",
      payload
    );
  },

  async putBaacBranchMaster(
    payload: IBaacBranchMasterPayload
  ): Promise<unknown> {
    return api.put(
      "/api/master/baac-organization-master/baac-branch-master",
      payload
    );
  },

  async deleteBaacBranchMasterById(
    branchId: number
  ): Promise<IBaacBranchMasterPayload> {
    return api.delete(
      `/api/master/baac-organization-master/baac-branch-master/${branchId}`
    );
  },

  //drop down baac province
  async getBaacProvinceMasterCreate(): Promise<{
    baacRegion: IBaacRegionMaster[];
  }> {
    return api.get(
      `/api/master/baac-organization-master/baac-province-office-master/create`
    );
  },

  // _________________________________JuristicTypeMaster____________________________________


  // _________________________________SubDistrictMaster____________________________________
  async postGetSomeSubDistrictMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<ISubDistrictMaster>> {
    return api.post("/api/master/sub-district-master/getsome", { ...pagging });
  },

  async getSubDistrictMasterCreateDropdown(provinceId?: number): Promise<ISubDistrictMasterRespone> {
    let url = "/api/master/sub-district-master/create";
    if (provinceId !== undefined) {
      url += `?provinceId=${provinceId}`;
    }
    return api.get(url);
  },

  async getSubDistrictMasterEditDropdown(subDistrictId: string | number, provinceId?: number): Promise<ISubDistrictMasterRespone> {
    return api.get("/api/master/sub-district-master/edit/" + subDistrictId);

  },

  async getSubDistrictMaster(): Promise<ISubDistrictMaster[]> {
    return api.get("/api/master/sub-district-master");
  },

  async postSubDistrictMaster(
    payload: ISubDistrictMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/sub-district-master", payload);
  },

  async putSubDistrictMaster(
    payload: ISubDistrictMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/sub-district-master", payload);
  },

  async deleteSubDistrictMasterById(
    branchId: number
  ): Promise<ISubDistrictMasterPayload> {
    return api.delete(`/api/master/sub-district-master/${branchId}`);
  },

  // _________________________________JuristicType____________________________________
  async getJuristicTypeMaster(): Promise<IJuristicType[]> {
    return api.get("/api/master/juristic-type-master");
  },

  async postJuristicTypeMaster(
    payload: IJuristicTypePayload
  ): Promise<unknown> {
    return api.post("/api/master/juristic-type-master", payload);
  },

  async postGetSomeJuristicTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IJuristicType>> {
    return api.post("/api/master/juristic-type-master/getsome", { ...pagging });
  },

  async putJuristicTypeMaster(payload: IJuristicTypePayload): Promise<unknown> {
    return api.put("/api/master/juristic-type-master", payload);
  },

  async deleteJuristicTypeMasterById(
    juristicTypeId: number
  ): Promise<IJuristicTypePayload> {
    return api.delete(`/api/master/juristic-type-master/${juristicTypeId}`);
  },

  // _________________________________CbsCustomerTypeMaster____________________________________
  async getCbsCustomerTypeMaster(): Promise<ICbsCustomerType[]> {
    return api.get("/api/master/cbs-customer-type-master");
  },

  async postCbsCustomerTypeMaster(
    payload: ICbsCustomerTypePayload
  ): Promise<unknown> {
    return api.post("/api/master/cbs-customer-type-master", payload);
  },

  async postGetSomeCbsCustomerTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<ICbsCustomerType>> {
    return api.post("/api/master/cbs-customer-type-master/getsome", { ...pagging });
  },

  async putCbsCustomerTypeMaster(payload: ICbsCustomerTypePayload): Promise<unknown> {
    return api.put("/api/master/cbs-customer-type-master", payload);
  },

  async deleteCbsCustomerTypeMasterById(
    cbsCustomerTypeId: number
  ): Promise<ICbsCustomerTypePayload> {
    return api.delete(`/api/master/cbs-customer-type-master/${cbsCustomerTypeId}`);
  },

  // _________________________________CustomerJuristicTypeMapping____________________________________
  async postCustomerJuristicTypeMapping(
    payload: ICustomerJuristicTypeMappingPayload
  ): Promise<unknown> {
    return api.post("/api/master/customer-juristic-type-mapping", payload);
  },

  async postGetSomeCustomerJuristicTypeMapping(
    pagging: IPaggingSearch
  ): Promise<IResPagging<ICustomerJuristicTypeMapping>> {
    return api.post("/api/master/customer-juristic-type-mapping/getsome", { ...pagging });
  },

  async putCustomerJuristicTypeMapping(payload: ICustomerJuristicTypeMappingPayload): Promise<unknown> {
    return api.put("/api/master/customer-juristic-type-mapping", payload);
  },

  async deleteCustomerJuristicTypeMappingById(
    customerJuristicTypeMappingId: number
  ): Promise<ICustomerJuristicTypeMappingPayload> {
    return api.delete(`/api/master/customer-juristic-type-mapping/${customerJuristicTypeMappingId}`);
  },

  // _________________________________ClaimSpecificDebtorMaster____________________________________
  async getClaimSpecificDebtorMaster(): Promise<IClaimSpecificDebtorMaster[]> {
    return api.get("/api/master/claim-specific-debtor-master");
  },

  async postGetSomeClaimSpecificDebtorMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IClaimSpecificDebtorMaster>> {
    return api.post("/api/master/claim-specific-debtor-master/getsome", {
      ...pagging,
    });
  },

  async postClaimSpecificDebtorMaster(
    payload: IClaimSpecificDebtorMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/claim-specific-debtor-master", payload);
  },

  async putClaimSpecificDebtorMaster(
    payload: IClaimSpecificDebtorMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/claim-specific-debtor-master", payload);
  },

  async deleteClaimSpecificDebtorMasterById(
    claimSpecificDebtorId: number
  ): Promise<IClaimSpecificDebtorMasterPayload> {
    return api.delete(
      `/api/master/claim-specific-debtor-master/${claimSpecificDebtorId}`
    );
  },

  // _________________________________DbdAccountTypeMaster____________________________________
  async getDbdAccountTypeMaster(): Promise<IDbdAccountType[]> {
    return api.get("/api/master/dbd-account-type-master");
  },

  async postGetSomeDbdAccountTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IDbdAccountType>> {
    return api.post("/api/master/dbd-account-type-master/getsome", {
      ...pagging,
    });
  },

  async postDbdAccountTypeMaster(
    payload: IDbdAccountTypePayload
  ): Promise<unknown> {
    return api.post("/api/master/dbd-account-type-master", payload);
  },

  async putDbdAccountTypeMaster(
    payload: IDbdAccountTypePayload
  ): Promise<unknown> {
    return api.put("/api/master/dbd-account-type-master", payload);
  },

  async deleteDbdAccountTypeMasterById(
    dbdAccountTypeId: number
  ): Promise<IDbdAccountTypePayload> {
    return api.delete(`/api/master/dbd-account-type-master/${dbdAccountTypeId}`);
  },

  // _________________________________DepositAccountTypeMaster____________________________________
  async getDepositAccountTypeMaster(): Promise<IDepositAccountType[]> {
    return api.get("/api/master/deposit-account-type-master");
  },

  async postGetSomeDepositAccountTypeMaster(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IDepositAccountType>> {
    return api.post("/api/master/deposit-account-type-master/getsome", {
      ...pagging,
    });
  },

  async getDepositAccountTypeMasterEdit(
    depositAccountTypeId: number
  ): Promise<IDepositAccountTypePayload> {
    return api.get(`/api/master/deposit-account-type-master/${depositAccountTypeId}`);
  },

  async getDepositAccountTypeMasterById(
    depositAccountTypeId: number
  ): Promise<IDepositAccountTypePayload> {
    return api.get(`/api/master/deposit-account-type-master/create?cbsaccountId=${depositAccountTypeId}`);
  },

  async postDepositAccountTypeMaster(
    payload: IDepositAccountTypePayload
  ): Promise<unknown> {
    return api.post("/api/master/deposit-account-type-master", payload);
  },

  async putDepositAccountTypeMaster(
    payload: IDepositAccountTypePayload
  ): Promise<unknown> {
    return api.put("/api/master/deposit-account-type-master", payload);
  },

  async deleteDepositAccountTypeMasterById(
    depositAccountTypeId: number
  ): Promise<IDepositAccountTypePayload> {
    return api.delete(`/api/master/deposit-account-type-master/${depositAccountTypeId}`);
  },
};

export default MasterService;
