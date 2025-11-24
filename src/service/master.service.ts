import { api } from "./http.service";
import {
  IAssetTypeMaster,
  IAssetTypeMasterPayload,
  ICarTypeMaster,
  ICarTypeMasterPayload,
  IDepositAccountType,
  IDepositAccountTypePayload,
  IHolidayData,
  IHolidayDataPayload,
  IInventoryGoodsTypeMaster,
  IInventoryGoodsTypeMasterPayload,
  IInventoryGoodsUnitMaster,
  IInventoryGoodsUnitMasterPayload,
  IMachineDocumentTypeId,
  IMachineDocumentTypeIdPayload,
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

  async putAssetTypeMasterById(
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

  async deleteTreeTypeMaster(treeTypeId: number): Promise<ITreeTypeMaster> {
    return api.delete(`/api/master/deposit-account-type-master/${treeTypeId}`);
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

  async deleteCarTypeMasterById(carTypeId: number): Promise<ICarTypeMaster>{
    return api.delete(`/api/master/car-type-master/${carTypeId}`);
  }
};

export default MasterService;
