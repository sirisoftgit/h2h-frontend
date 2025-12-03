import { ICountryMaster, IDistrictMaster, IProvinceMaster, ISubDistrictMaster } from "../model/master/masterdata.model";
import { api } from "./http.service";

const AddressService = {
    async getProvinceMaster(): Promise<IProvinceMaster[]> {
        return api.get("/api/master/province-master");
    },

    async getDistrictMasterByProvinceId(provinceId:number): Promise<{district:IDistrictMaster[]}>{
        return api.get("/api/master/district-master/dropdown?provinceId="+provinceId);
    },

    async getCountryMaster(): Promise<ICountryMaster[]> {
        return api.get("/api/master/country-master");
    },

    async getSubDistrictByDistrictId(districtId:number): Promise<{subDistricts:ISubDistrictMaster[]}>{
        return api.get("/api/master/sub-district-master/dropdown?districtId="+districtId)
    }
}

export default AddressService;