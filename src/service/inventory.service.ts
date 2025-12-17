import { IInventoryGoodsTypeMaster, IInventoryGoodsUnitMaster } from "../model/master/masterdata.model";
import { api } from "./http.service";

const InventoryService = {
    async getDropdownInventoryGoodsType(): Promise<IInventoryGoodsTypeMaster[]> {
        return api.get("/api/master/inventory-goods-type-master");
    },

    async getDropdownInventoryGoodsUnit(): Promise<IInventoryGoodsUnitMaster[]> {
        return api.get("/api/master/inventory-goods-unit-master");
    },

}
export default InventoryService;