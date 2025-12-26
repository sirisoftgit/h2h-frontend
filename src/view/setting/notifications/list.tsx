import { useState } from "react";
import DataTable from "../../../component/ui/datatable.component";
import Layout from "../../../component/ui/layout.component";
import { IPaggingSearch } from "../../../model/common.model";
import { Descriptions } from "antd";
import { IRoleData } from "../../../model/role.model";

export interface IEmailForm {
    emailNotificationId?: number,
    emailNotificationName?: string,
    subject?: string,
    recive?: IRoleData
    cc?: IRoleData
    header?: string,
    body?: string,
    footer?: string
}

const NotificationsList: React.FC = () => {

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
                                key: "id",
                            }}
                            data={mockEmail}
                            columns={[
                                {
                                    header: "หัวข้อแจ้งเตือน",
                                    key: "descriptions",
                                    class: "whitespace-nowrap",
                                    width: "40rem",
                                },
                                {
                                    header: "แก้ไขโดย",
                                    key: "createBy",
                                    class: "whitespace-nowrap",
                                },
                                {
                                    header: "วันที่แก้ไข",
                                    key: "updateDate",
                                    class: "whitespace-nowrap",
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
                                key: "id",
                            }}
                            data={mockInApp}
                            columns={[
                                {
                                    header: "หัวข้อแจ้งเตือน",
                                    key: "descriptions",
                                    class: "whitespace-nowrap",
                                    width: "40rem",
                                },
                                {
                                    header: "แก้ไขโดย",
                                    key: "createBy",
                                    class: "whitespace-nowrap",
                                },
                                {
                                    header: "วันที่แก้ไข",
                                    key: "updateDate",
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