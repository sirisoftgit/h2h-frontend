import { useEffect, useState } from "react";
import DataTable from "../../../component/ui/datatable.component";
import Layout from "../../../component/ui/layout.component";
import { IPaggingSearch } from "../../../model/common.model";
import { Descriptions } from "antd";
import { IRoleData } from "../../../model/role.model";
import { useLoading } from "../../../component/ui/loading.component";
import NotificationService, { IEmailFormProm, IInAppFormProm } from "../../../service/notification.service";
import { useToast } from "../../../component/ui/toastnotify.component";
import { IRequestFormList } from "../../../model/request-form/dashboard.model";


interface IPaggingWithCardStatus extends IPaggingSearch {
    cardStatus?: "all" | "pending" | "inprogress" | "done"
    isOwner: boolean
}

export interface IEmailForm {
    emailNotificationId?: number,
    emailNotificationName?: string,
    subject?: string,
    recive?: string[]
    cc?: string[]
    header?: string,
    body?: string,
    footer?: string
}

export interface IInAppForm {
    inAppNotificationId?: number,
    inAppNotificatioName?: string,
    roles?: IRoleData[]
    roleIds?: string[],
    icon?: string
    body?: string,
}

const NotificationsList: React.FC = () => {

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const [pagging, setPagging] = useState<IPaggingWithCardStatus>({
        page: 1,
        size: 20,
        isOwner: false
    });

    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [tableData, setTableData] = useState<IEmailFormProm[]>([])

    const [tableDatainapp, setTableDatainapp] = useState<IInAppFormProm[]>([])

    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        NotificationService.postGetSome(pagging)
            .then(res => {
                setTotalPage(res.total_pages);
                setTotalItem(res.total);
                setTableData(res.data)
                hideLoading();
            }).catch((err) => {
                error({ title: err.error })
                hideLoading();
            })

        NotificationService.postGetSomeInapp(pagging)
            .then(res => {
                setTotalPage(res.total_pages);
                setTotalItem(res.total);
                setTableDatainapp(res.data)
                hideLoading();
            }).catch((err) => {
                error({ title: err.error })
                hideLoading();
            })
    };

    useEffect(() => {
        handleGetData(pagging)

    }, [])
    const mockEmail = [
        {
            id: 1,
            descriptions: "แจ้งผลการจดทะเบียนใหม่",
            createBy: "นาย สวัสดี สุขสงบ",
            updateDate: "26/12/2568 12:00:00"
        },
        {
            id: 2,
            descriptions: "แจ้งผลการแก้ไข",
            createBy: "นาย สวัสดี สุขสงบ",
            updateDate: "26/12/2568 12:00:00"
        },
    ];

    const mockInApp = [
        {
            id: 1,
            descriptions: "แจ้งมอบหมายงานจาก Super Checker",
            createBy: "นาย สวัสดี สุขสงบ",
            updateDate: "26/12/2568 12:00:00"
        },
        {
            id: 2,
            descriptions: "แจ้งตรวจสอบสัญญาและเอกสาร",
            createBy: "นาย สวัสดี สุขสงบ",
            updateDate: "26/12/2568 12:00:00"
        },
    ];

    return (
        <div>
            <Layout header="การตั้งค่าการแจ้งเตือน">
                <>
                    <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">
                        <DataTable
                            header="การตั้งค่าการแจ้งเตือน (E-mail)"
                            showAdd={false}
                            showAction
                            showPagging={false}
                            // showView
                            showEdit
                            showDelete={false}
                            viewMode="redirect"
                            // viewRedirectTo={{
                            //     path: "/setting/role/form/view",
                            //     key: "roleId",
                            // }}
                            editMode="redirect"
                            editRedirectTo={{
                                path: "/setting/notifications/editform",
                                key: "emailNotificationId",
                            }}
                            data={tableData}
                            columns={[
                                {
                                    header: "หัวข้อแจ้งเตือน",
                                    key: "emailNotificationName",
                                    class: "whitespace-nowrap",
                                    width: "40rem",
                                },
                                {
                                    header: "แก้ไขโดย",
                                    key: "updateBy",
                                    class: "whitespace-nowrap",
                                },
                                {
                                    header: "วันที่แก้ไข",
                                    key: "updateDate",
                                    class: "whitespace-nowrap",
                                    type: "datetime",
                                },
                            ]}
                        />
                    </div>
                    <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">
                        <DataTable
                            header="การตั้งค่าการแจ้งเตือน (In-App Notification)"
                            showAdd={false}
                            showAction
                            showPagging={false}
                            // showView
                            showEdit
                            showDelete={false}
                            viewMode="redirect"
                            // viewRedirectTo={{
                            //     path: "/setting/role/form/view",
                            //     key: "roleId",
                            // }}
                            editMode="redirect"
                            editRedirectTo={{
                                path: "/setting/notifications/inapp",
                                key: "inAppNotificationId",
                            }}
                            data={tableDatainapp}
                            columns={[
                                {
                                    header: "หัวข้อแจ้งเตือน",
                                    key: "inAppNotificationName",
                                    class: "whitespace-nowrap",
                                    width: "40rem",
                                },
                                {
                                    header: "แก้ไขโดย",
                                    key: "updateBy",
                                    class: "whitespace-nowrap",
                                },
                                {
                                    header: "วันที่แก้ไข",
                                    key: "updateDate",
                                    type: "datetime",
                                    class: "whitespace-nowrap",
                                },
                            ]}
                        />
                    </div>
                </>
            </Layout>
        </div>

    );
}

export default NotificationsList;