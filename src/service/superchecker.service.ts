import { IPaggingSearch, IResPagging } from "../model/common.model";
import { ISuperCheckerReportSearchRes } from "../model/superchecker/report.model";
import { api } from "./http.service";


const SuperCheckerService = {
    async GetTaskTracking(pagging: IPaggingSearch):  Promise<ISuperCheckerReportSearchRes> {
        return api.post("/api/report/makerchecker/getsome",{ ...pagging });
    },
}

export default SuperCheckerService;