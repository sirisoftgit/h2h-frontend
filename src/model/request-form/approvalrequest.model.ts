import { IBaacBranchMaster } from "../master/masterdata.model";


export interface IRegistrationCreate {
    baacBranchMasterClass: IBaacBranchMaster[],
    employeeClass: [],
    provinces:[],
    districts:[],
    subDistricts:[],
    countryClass:[],
}