import { IUserNotify } from "../model/usernotify.model";
import { api } from "./http.service";

const UserNotificationService = {
    async getUnReadCount(): Promise<number> {
        return api.get("/api/notification/count");
    },

    async getNotificationForUser(lastId?: string | number): Promise<IUserNotify[]> {
        return api.get("/api/notification" + (lastId ? "?notificationId=" + lastId : ""));
    },

    async markAsRead(ids: number[]): Promise<any> {
        return api.put("/api/notification", {})
    },

    async markAsReadAll(): Promise<any> {
        return api.put("/api/notification", {})
    },
}

export default UserNotificationService;