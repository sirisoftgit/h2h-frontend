export interface IUserNotify {
    notificationId: number
    reciever: number
    inAppNotificationId: number
    isRead: boolean
    message: string
    notificationDate: string
    employee: unknown
    inAppNotification: {
        inAppNotificationId: number
        inAppNotificationName: string
        subject: string
        receiver: string
        iconPath: string
        body: string
        createBy: null
        createDate: null
        updateBy: number
        updateDate: string
        emplyeeInAppNotification: unknown
    }
    transactionRequestForm: {
        requestFormId: number
        requestType: string
        statusId: number
        assignedRm1: number
        assignedRm2: number
        assignedMaker: number
        assignedChecker: number
    }
}
