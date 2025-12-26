import { IPaggingSearch, IResPagging } from "../model/common.model";
import { IReportLoanProductDropdownRes, ReportCBSProductResult } from "../model/report/cbsproduct.model";
import { api } from "./http.service";

const ReportService = {
    async GetStatistic(pagging: IPaggingSearch):  Promise<IResPagging<any>> {
        return api.post("/api/report/employee/getsome",{ ...pagging });
    },

    //product

    async GetLoanProduct(pagging: IPaggingSearch):  Promise<IResPagging<ReportCBSProductResult>> {
        return api.post("/api/report/loanproduct/getsome",{ ...pagging });
    },

    async GetLoanProductDropdown():  Promise<IReportLoanProductDropdownRes> {
        return api.get("/api/report/loanproduct/getdropdown");
    },

    //dropdown

}

export default ReportService;