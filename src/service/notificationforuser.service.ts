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
        return api.put("/api/notification/mark-as-read", {notificationIds:[...ids]})
    },

    async markAsReadAll(): Promise<any> {
        return api.post("/api/notification/read-all", {})
    },
}

export default UserNotificationService;