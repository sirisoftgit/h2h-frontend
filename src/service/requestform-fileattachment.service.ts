import { IFileAttachmentForRender } from "../model/request-form/fileattachment.model";
import { api } from "./http.service";

const RequestFormFileAttachmentService = {
  async getFileAttachmentTemplate(id: number | string): Promise<IFileAttachmentForRender> {
    return api.get(`/api/registeration/new/upload/${id}`,)
  },

  async uploadFileAttachment(id: number | string, body: FormData, documentUrl: string, save?: boolean): Promise<unknown> {
    return api.uploadFiles(`/api/registeration/${documentUrl}/upload/${id}${save ? "?mode=save" : ""}`, body)
  },


}
export default RequestFormFileAttachmentService;