import { IPaggingSearch, IResPagging } from "../model/common.model";
import { api } from "./http.service";

const ReportService = {
    async GetStatistic(pagging: IPaggingSearch):  Promise<IResPagging<any>> {
        return api.post("/api/report/employee/getsome",{ ...pagging });
    },
}

export default ReportService;