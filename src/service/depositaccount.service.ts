import { IPaggingSearch, IResPagging } from "../model/common.model";
import { ICBSAccountTypeList, ICBSAccountTypePayload } from "../model/master/depositaccounttype.model";
import { api } from "./http.service";

const DepositAccountService = {
  async postCBSAccountTypeSearch(pagging: IPaggingSearch): Promise<IResPagging<ICBSAccountTypeList>> {
    return api.post("/api/master/cbs-account-type-master/getsome", { ...pagging, });
  },

  async postCBSAccountTypeCreate(payload:ICBSAccountTypePayload): Promise<unknown> {
    return api.post("/api/master/cbs-account-type-master", payload);
  },

  async putCBSAccountTypeEdit(payload:ICBSAccountTypePayload): Promise<unknown> {
    return api.put("/api/master/cbs-account-type-master", payload);
  },

  async deleteCBSAccountTypeById(id:number|string): Promise<unknown> {
    return api.delete("/api/master/cbs-account-type-master/"+id);
  },

  async getCBSAccountTypeEdit(id:number|string): Promise<ICBSAccountTypePayload> {
    return api.get("/api/master/cbs-account-type-master/edit/"+id);
  },
};

export default DepositAccountService;