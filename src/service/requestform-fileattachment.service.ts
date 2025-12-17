import { IFileAttachmentForRender } from "../model/request-form/fileattachment.model";
import { api } from "./http.service";

const RequestFormFileAttachmentService = {
    async getFileAttachmentTemplate(id: number|string): Promise<IFileAttachmentForRender> {
        return api.get(`/api/registeration/new/upload/${id}`,)
      },

    async uploadFileAttachment(id: number|string,body:FormData): Promise<unknown>{
      return api.uploadFiles(`/api/registeration/new/upload/${id}`,body)
    }
}
export default RequestFormFileAttachmentService;