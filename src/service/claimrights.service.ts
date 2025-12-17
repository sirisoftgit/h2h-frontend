
import { IClaimSpecificDebtorMaster, IContractTypeMaster } from "../model/master/masterdata.model";
import { api } from "./http.service";

const ClaimRightsService = {

    async getDropDownContractType(): Promise<IContractTypeMaster[]> {
        return api.get("/api/master/contract-type-master");
    },

    async getDropDownClaimSpecificDebtor(): Promise<IClaimSpecificDebtorMaster[]> {
        return api.get("/api/master/claim-specific-debtor-master");
    },


}
export default ClaimRightsService;