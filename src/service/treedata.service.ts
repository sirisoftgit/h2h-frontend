import { IInventoryGoodsTypeMaster, IInventoryGoodsUnitMaster, ITitleDeedTypeMaster, ITreeTypeMaster } from "../model/master/masterdata.model";
import { api } from "./http.service";

const ITitleDeedTypeMasterService = {
    async getDropDownITitleDeedTypeMaster(): Promise<ITitleDeedTypeMaster[]> {
        return api.get("/api/master/title-deed-type-master");
    },
}
export default ITitleDeedTypeMasterService;