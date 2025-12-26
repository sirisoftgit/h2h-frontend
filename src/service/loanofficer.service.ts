import { api } from "./http.service";

const LoanOfficerService = {
    async GetSearchLoan(loanContractNumber: number|string):  Promise<any[]> {
        return api.post("/api/search-loan-contract/"+loanContractNumber);
    },
}

export default LoanOfficerService;