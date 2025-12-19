import { IIdentificationDocumentType, IInventoryGoodsTypeMaster, IInventoryGoodsUnitMaster } from "../model/master/masterdata.model";
import { api } from "./http.service";

const IdentificationDocumentTypeService = {
  async getDropDownIdentificationDocumentType(): Promise<
    IIdentificationDocumentType[]
  > {
    return api.get("/api/master/identification-document-type-master");
  },

}
export default IdentificationDocumentTypeService;