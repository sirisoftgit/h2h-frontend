import { api } from "./http.service";
import { IAssetTypeMaster, IAssetTypeMasterPayload, IDepositAccountType, IDepositAccountTypePayload, IHolidayData, IHolidayDataPayload,  IInventoryGoodsTypeMaster, IInventoryGoodsTypeMasterPayload, IInventoryGoodsUnitMaster, IInventoryGoodsUnitMasterPayload, IMachineDocumentTypeId, IMachineDocumentTypeIdPayload, ITreeTypeMaster, ITreeTypeMasterPayload } from "../model/master/masterdata.model";

const MasterService = {
  async getHolidayData(): Promise<IHolidayData[]> {
    return api.get("/api/master/holiday-master");
  },

  async postHolidayData(payload: IHolidayDataPayload): Promise<IHolidayDataPayload>{
    return api.post("/api/master/holiday-master", payload);
  },

  async putHolidayById(payload: IHolidayDataPayload): Promise<IHolidayData>{
    return api.put(`/api/master/holiday-master`, payload);
  },

  async getAssetTypeMaster(): Promise<IAssetTypeMaster[]> {
    return api.get("/api/master/asset-type-master")
  },

  async postAssetTypeMaster(payload: IAssetTypeMasterPayload): Promise<IAssetTypeMasterPayload>{
    return api.post("/api/master/asset-type-master", payload)
  },

  async getAssetTypeMasterById(assetTypeId: number): Promise<IAssetTypeMaster>{
    return api.get(`/api/master/asset-type-master/${assetTypeId}`)
  },

  async putAssetTypeMasterById(payload: IAssetTypeMasterPayload): Promise<IAssetTypeMasterPayload>{
    return api.put("/api/master/asset-type-master",payload)
  },

  async getDepositAccountType(): Promise<IDepositAccountType[]>{
    return api.get("/api/master/deposit-account-type-master")
  },

  async postDepositAccountType(payload: IDepositAccountTypePayload): Promise<IDepositAccountTypePayload>{
    return api.post("/api/master/deposit-account-type-master", payload)
  },

  async postMachine(payload: IMachineDocumentTypeIdPayload): Promise<IMachineDocumentTypeIdPayload>{
    return api.post("/api/master/machine-document-type-master",payload)
  },

  async getMachine(): Promise<IMachineDocumentTypeId[]>{
    return api.get("/api/master/machine-document-type-master")
  },

  async getTreeTypeMaster(): Promise<ITreeTypeMaster[]>{
    return api.get("/api/master/tree-type-master");
  },

  async postTreeTypeMaster(payload: ITreeTypeMasterPayload): Promise<ITreeTypeMasterPayload>{
    return api.post("/api/master/tree-type-master",payload)
  },

  async getInventoryGoodsTypeMaster(): Promise<IInventoryGoodsTypeMaster[]>{
    return api.get("/api/master/inventory-goods-type-master")
  },

  async postInventoryGoodsTypeMaster(payload: IInventoryGoodsTypeMasterPayload): Promise<IInventoryGoodsTypeMasterPayload>{
    return api.post("/api/master/inventory-goods-type-master", payload)
  },

  async postInventoryGoodsUnitMaster(payload: IInventoryGoodsUnitMasterPayload): Promise<IInventoryGoodsUnitMasterPayload>{
    return api.post("/api/master/inventory-goods-unit-master",payload)
  },

  async getInventoryGoodsUnitMaster(): Promise<IInventoryGoodsUnitMaster[]>{
    return api.get("/api/master/inventory-goods-unit-master")
  }
  
};

export default MasterService;
