import { IFileAttachmentTemplate } from "../model/request-form/fileattachment.model";
import { api } from "./http.service";

const RequestFormFileAttachmentService = {
    async getFileAttachmentTemplate(id: number|string): Promise<IFileAttachmentTemplate[]> {
        return api.get(`/api/registeration/new/upload/${id}`,)
      },
}
export default RequestFormFileAttachmentService;