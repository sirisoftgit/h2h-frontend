import { IPaggingSearch, IResPagging } from "../model/common.model";
import { api } from "./http.service";


const SuperCheckerService = {
    async GetTaskTracking(pagging: IPaggingSearch):  Promise<IResPagging<any>> {
        return api.post("/api/report/makerchecker/getsome",{ ...pagging });
    },
}

export default SuperCheckerService;