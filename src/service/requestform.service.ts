import { IAssetItemForCreate, IRequestFormSearchResult } from "../model/request-form/search.model";
import { api } from "./http.service";

const RequestFormService = {
    async searchAssetByLoanContractNo(
        loanContractNo: string
      ): Promise<IRequestFormSearchResult[]> {
        return api.get(`/api/registeration/search-loan-contract/${loanContractNo}`);
      },

    async registration(collacterals:IAssetItemForCreate[]): Promise<unknown>{
      return api.post(`/api/registeration/new`,{
        collacterals: collacterals
      })
    }
}
export default RequestFormService