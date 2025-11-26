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
  IDepositAccountType,
  IDepositAccountTypePayload,
  IHolidayData,
  IHolidayDataPayload,
  IIntellectualPropertyTypeMaster,
  IIntellectualPropertyTypeMasterPayload,
  IInventoryGoodsTypeMaster,
  IInventoryGoodsTypeMasterPayload,
  IInventoryGoodsUnitMaster,
  IInventoryGoodsUnitMasterPayload,
  IMachineDocumentTypeId,
  IMachineDocumentTypeIdPayload,
  IPropertyDocumentTypeMaster,
  IPropertyDocumentTypeMasterPayload,
  IRentalAssetTypeMaster,
  IRentalAssetTypeMasterPayload,
  IShipDocumentTypeMaster,
  IShipDocumentTypeMasterPayload,
  ITreeTypeMaster,
  ITreeTypeMasterPayload,
} from "../model/master/masterdata.model";

const MasterService = {
  // _________________________________Holiday____________________________________
  async getHolidayData(): Promise<IHolidayData[]> {
    return api.get("/api/master/holiday-master");
  },

  async postHolidayData(
    payload: IHolidayDataPayload
  ): Promise<IHolidayDataPayload> {
    return api.post("/api/master/holiday-master", payload);
  },

  async putHolidayById(payload: IHolidayDataPayload): Promise<IHolidayData> {
    return api.put(`/api/master/holiday-master`, payload);
  },

  // _________________________________Asset____________________________________
  async getAssetTypeMaster(): Promise<IAssetTypeMaster[]> {
    return api.get("/api/master/asset-type-master");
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
    payload: IAssetTypeMasterPayload
  ): Promise<IAssetTypeMasterPayload> {
    return api.put("/api/master/asset-type-master", payload);
  },

  // _________________________________Deposit____________________________________
  async getDepositAccountType(): Promise<IDepositAccountType[]> {
    return api.get("/api/master/deposit-account-type-master");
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

  // _________________________________BeastOfBurdenTypeMaster____________________________________
  async getRentalAssetTypeMaster(): Promise<IRentalAssetTypeMaster[]> {
    return api.get("/api/master/rental-asset-type-master");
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

  // _________________________________PropertyDocumentTypeMaster____________________________________
  async getPropertyDocumentTypeMasterr(): Promise<
    IPropertyDocumentTypeMaster[]
  > {
    return api.get("/api/master/property-building-type-master");
  },

  async postPropertyDocumentTypeMaster(
    payload: IPropertyDocumentTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/property-building-type-master", payload);
  },

  async putPropertyDocumentTypeMaster(
    payload: IPropertyDocumentTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/property-building-type-master", payload);
  },

  async deletePropertyDocumentTypeMasterById(
    propertyDocumentTypeId: number
  ): Promise<IPropertyDocumentTypeMasterPayload> {
    return api.delete(
      `/api/master/property-building-type-master/${propertyDocumentTypeId}`
    );
  },

  // _________________________________AircraftDocumentTypeMaster____________________________________
  async getAircraftDocumentTypeMaster(): Promise<
    IAircraftDocumentTypeMaster[]
  > {
    return api.get("/api/master/aircraft-document-type-master");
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
    return api.get("/api/master/car-type-master");
  },

  async postCarDocumentTypeMaster(
    payload: ICarDocumentTypeMasterPayload
  ): Promise<unknown> {
    return api.post("/api/master/car-type-master", payload);
  },

  async putCarDocumentTypeMaster(
    payload: ICarDocumentTypeMasterPayload
  ): Promise<unknown> {
    return api.put("/api/master/car-type-master", payload);
  },

  async deleteCarDocumentTypeMasterById(
    carDocumentTypeId: number
  ): Promise<ICarDocumentTypeMasterPayload> {
    return api.delete(`/api/master/car-type-master/${carDocumentTypeId}`);
  },

  // _________________________________ShipDocumentTypeMaster____________________________________
  async getShipDocumentTypeMaster(): Promise<IShipDocumentTypeMaster[]> {
    return api.get("/api/master/ship-document-type-master");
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
    return api.delete(`/api/master/ship-document-type-master/${shipDocumentTypeId}`);
  },


    // _________________________________ContractTypeMaster____________________________________
  async getContractTypeMaster(): Promise<IContractTypeMaster[]> {
    return api.get("/api/master/contract-type-master");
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


 
};

export default MasterService;
