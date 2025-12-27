import { IPaggingSearch, IResPagging } from "../model/common.model";
import { IRoleData } from "../model/role.model";
import { api } from "./http.service";

export interface IEmailForm {
    emailNotificationId?: number,
    emailNotificationName?: string,
    subject?: string,
    recive?: string[]
    cc?: string[]
    roles?: IRoleData[]
    header?: string,
    body?: string,
    footer?: string
}

export interface IInAppForm {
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
    ): Promise<IResPagging<IEmailForm>> {
        return api.post("/api/master/notification/email/getsome", { ...pagging });
    },

    async createNotificationEmail(payload: IEmailForm): Promise<IEmailForm[]> {
        return api.post("/api/master/notification/email", payload);
    },

    async updateNotificationEmail(payload: IEmailForm): Promise<IEmailForm[]> {
        return api.put("/api/master/notification/email", payload);
    },

    async getCreateEmapl(): Promise<IInAppForm> {
        return api.get("/api/master/notification/email/create");
    },

    async postGetSomeInapp(
        pagging: IPaggingSearch
    ): Promise<IResPagging<IInAppForm>> {
        return api.post("/api/master/notification/in-app/getsome", { ...pagging });
    },

    async createNotificationInApp(payload: IInAppForm): Promise<IInAppForm[]> {
        return api.post("/api/master/notification/in-app", payload);
    },

    async updateNotificationInApp(payload: IInAppForm): Promise<IInAppForm[]> {
        return api.put("/api/master/notification/in-app", payload);
    },

    async getCreateInApp(): Promise<IInAppForm> {
        return api.get("/api/master/notification/in-app/create");
    },
}


export default NotificationService;