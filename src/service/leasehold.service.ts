

import { IRentalAssetTypeMaster } from "../model/master/masterdata.model";
import { api } from "./http.service";

const LeaseholdService = {

    async getDropDownRentalAssetType(): Promise<IRentalAssetTypeMaster[]> {
        return api.get("/api/master/rental-asset-type-master");
    },




}
export default LeaseholdService;