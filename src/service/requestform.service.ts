import { IPaggingSearch, IResPagging } from "../model/common.model";
import { IRequestFormDashboard, IRequestFormList } from "../model/request-form/dashboard.model";
import {  IRegistrationCreate } from "../model/request-form/approvalrequest.model";
import {
  IAssetItemForCreate,
  IRequestFormSearchResult,
} from "../model/request-form/search.model";
import { api } from "./http.service";
import { IRegistrationGetEditResponse, IRegistrationPayload } from "../model/request-form/insuranceregistration/insuranceregistration";

const RequestFormService = {
  async searchAssetByLoanContractNo(
    loanContractNo: string
  ): Promise<IRequestFormSearchResult[]> {
    return api.get(`/api/registeration/search-loan-contract/${loanContractNo}`);
  },

  async registration(payload:IRequestFormSearchResult[]): Promise<{requestFormId:string|null}> {
    return api.post(`/api/registeration/new`, payload);
  },

  //dashboard
  async dashboardOption(): Promise<IRequestFormDashboard>{
    return api.get(`/api/registeration/filter-option`);
  },

  async dashboardSearch(paging:IPaggingSearch): Promise<IResPagging<IRequestFormList>>{
    return api.post(`/api/registeration/getsome`,{...paging});
  },

    async getRegistrationCreate(): Promise<IRegistrationCreate> {
    return api.get(`/api/registeration/create`,)
  },

  async getRegistrationById(id: number): Promise<IRegistrationGetEditResponse> {
    return api.get(`/api/registeration/edit/${id}`,)
  },

async putRegistrationMode(mode: string, payload: IRegistrationPayload): Promise<IRegistrationPayload> {
  const queryMode = mode === "edit" ? "edit" : "draft";
  return api.put(`/api/registeration/new?mode=${queryMode}`, payload);
}

};
export default RequestFormService;
