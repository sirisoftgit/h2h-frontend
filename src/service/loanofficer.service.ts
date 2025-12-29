import { IResPagging } from "../model/common.model";
import { ILoanOfficerRes } from "../model/loanofficer.model";
import { api } from "./http.service";

const LoanOfficerService = {
    async GetSearchLoan(loanContractNumber: number|string):  Promise<IResPagging<ILoanOfficerRes>> {
        return api.get("/api/search-loan-contract/"+loanContractNumber);
    },
}

export default LoanOfficerService;