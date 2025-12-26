import { IPaggingSearch, IResPagging } from "../model/common.model";
import { IReportLoanProductDropdownRes, ReportCBSProductResult } from "../model/report/cbsproduct.model";
import { IReportDebtorDropdownRes, ReportDebtorResult } from "../model/report/debtor.model";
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

    //debtor
    async GetDebtor(pagging: IPaggingSearch):  Promise<IResPagging<ReportDebtorResult>> {
        return api.post("/api/report/debtor/getsome",{ ...pagging });
    },

    async GetDebtorDropdown():  Promise<IReportDebtorDropdownRes> {
        return api.get("/api/report/debtor/getdropdown");
    },

    //dropdown

    async GetBaacRegionDropdown():Promise<any> {
        return api.get("/api/report/baacregion/getdropdown");
    },
    async GetBaacProvinceDropdown(regionId:number|string|undefined):Promise<any> {
        return api.get("/api/report/baacprovince/getdropdown"+(regionId?"?regionId="+regionId:""));
    },
    async GetBaacBranchDropdown(provinceId:number|string|undefined):Promise<any> {
        return api.get("/api/report/baacbranch/getdropdown"+(provinceId?"?provinceId="+provinceId:""));
    },

}

export default ReportService;