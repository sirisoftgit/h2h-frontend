import { IFileInfo } from "../file.model"

export interface IFileAttachmentTemplate {
    attachmentGroupName: string
    templates: IFileAttachmentTemplateItem[]
}

export interface IFileAttachmentTemplateItem {
    templateNameTh: string
    templateNameEn: string
    isRequired: boolean
    requiredIfDisable: unknown
    requiredIfDecease: unknown
    requiredIfOverdue: unknown
    attachmentItems:IFileInfo[]
}