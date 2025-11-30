import { IPaggingSearch, IResPagging } from "../model/common.model";
import {
  IMachineDocumentTypeId,
  IMachineDocumentTypeIdPayload,
} from "../model/master/masterdata.model";
import { api } from "./http.service";

const MachineDocumentTypeService = {
  async postMachineDocumentType(
    payload: IMachineDocumentTypeIdPayload
  ): Promise<unknown> {
    return api.post("/api/master/machine-document-type-master", payload);
  },

  async putMachineDocumentType(
    payload: IMachineDocumentTypeIdPayload
  ): Promise<unknown> {
    return api.put("/api/master/machine-document-type-master", payload);
  },

  async deleteMachineDocumentType(id: number | string): Promise<unknown> {
    return api.delete("/api/master/machine-document-type-master/" + id);
  },

  async getMachineDocumentTypeServiceList(
    search: string
  ): Promise<IMachineDocumentTypeId[]> {
    return api.get("/api/master/machine-document-type-master");
  },

  async postGetSomeMachineDocumentTypeServiceList(
    pagging: IPaggingSearch
  ): Promise<IResPagging<IMachineDocumentTypeId>> {
    return api.post("/api/master/machine-document-type-master/getsome",{...pagging});
  },
};

export default MachineDocumentTypeService;
