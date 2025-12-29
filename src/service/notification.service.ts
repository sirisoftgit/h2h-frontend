import { IPaggingSearch, IResPagging } from "../model/common.model";
import { IRoleData } from "../model/role.model";
import { api } from "./http.service";

export interface IEmailForm {
    emailAppNotification?: IEmailFormProm
    roles?: IRoleData[]
    notificationPlaceholder?: INotificationPlaceholder[]
}

export interface INotificationPlaceholder {
    notificationPlaceholderId?: number,
    placeholderFor?: string
    placeholderName?: string
}

export interface IEmailFormProm {
    emailNotificationId?: number,
    emailNotificationName?: string,
    subject?: string,
    receiver?: string[]
    cc?: string[]
    header?: string,
    body?: string,
    footer?: string
}

export interface IInAppForm {
    InAppNotification?: IInAppFormProm
    roles?: IRoleData[]
    notificationPlaceholder?: INotificationPlaceholder[]
}

export interface IInAppFormProm {
    inAppNotificationId?: number,
    inAppNotificatioName?: string,
    roleIds?: string[],
    roles?: IRoleData[]
    icon?: string
    body?: string,
}


const NotificationService = {

    async postGetSome(
        pagging: IPaggingSearch
    ): Promise<IResPagging<IEmailFormProm>> {
        return api.post("/api/master/notification/email/getsome", { ...pagging });
    },

    async createNotificationEmail(payload: IEmailFormProm): Promise<IEmailFormProm[]> {
        return api.post("/api/master/notification/email", payload);
    },

    async updateNotificationEmail(payload: IEmailFormProm): Promise<IEmailFormProm[]> {
        return api.put("/api/master/notification/email", payload);
    },

    async getCreateEmapl(): Promise<IEmailForm> {
        return api.get("/api/master/notification/email/create");
    },

    async getEmailFormById(id: number): Promise<IEmailForm> {
        return api.get(`/api/master/notification/email/edit/${id}`,)
    },


    async postGetSomeInapp(
        pagging: IPaggingSearch
    ): Promise<IResPagging<IInAppFormProm>> {
        return api.post("/api/master/notification/in-app/getsome", { ...pagging });
    },

    async createNotificationInApp(payload: IInAppFormProm): Promise<IInAppFormProm[]> {
        return api.post("/api/master/notification/in-app", payload);
    },

    async updateNotificationInApp(payload: IInAppFormProm): Promise<IInAppFormProm[]> {
        return api.put("/api/master/notification/in-app", payload);
    },

    async getInAppFormById(id: number): Promise<IInAppForm> {
        return api.get(`/api/master/notification/in-app/edit/${id}`,)
    },


    async getCreateInApp(): Promise<IInAppFormProm> {
        return api.get("/api/master/notification/in-app/create");
    },
}


export default NotificationService;