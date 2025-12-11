import { IRequestFormSearchResult } from "../model/request-form/search.model";
import { api } from "./http.service";

const RequestFormService = {
    async searchAssetByLoanContractNo(
        loanContractNo: string
      ): Promise<IRequestFormSearchResult[]> {
        return api.get(`/api/registeration/search-loan-contract/${loanContractNo}`);
      },
}
export default RequestFormService