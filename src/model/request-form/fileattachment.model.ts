import { IFileInfo } from "../file.model"
import { IPersonInfo, IPersonType } from "./insuranceregistration/insuranceregistration"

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
    attachmentItems: IFileInfo[]

    errorRequired?: boolean
    cancelType: number[] | null
    personType: number[] | null
}

export interface IFileAttachmentCancelReason {
    cancelReasonId: number
    cancelReasonTh: string
    cancelReasonEn: string
    attachmentGroup: unknown
}

export interface IFileAttachmentPersonReason {
    personTypeId: number
    personTypeTh: string
    personReasonEn: string
    attachmentGroup: unknown
}

export interface IFileAttachmentForRender {
    attachmentGroups: IFileAttachmentTemplate[]
    cancelReasons: IFileAttachmentCancelReason[]
    cancelReasonId?: number
    statusName: string
    statusId: number
    requestType: string
    personTypes: IFileAttachmentPersonReason[]
    personReasonId?: number
}