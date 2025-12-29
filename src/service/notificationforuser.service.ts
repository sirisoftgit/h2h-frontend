import { api } from "./http.service";

const UserNotificationService = {
    async getNotificationForUser(): Promise<any> {
        return api.get("/api/notification");
    },

    async putNotificationForUser(payload:{}): Promise<any> {
        return api.put("/api/notification",payload);
    },
}

export default UserNotificationService;