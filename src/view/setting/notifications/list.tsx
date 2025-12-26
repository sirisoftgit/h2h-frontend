import { useState } from "react";
import DataTable from "../../../component/ui/datatable.component";
import Layout from "../../../component/ui/layout.component";
import { IPaggingSearch } from "../../../model/common.model";

const NotificationsList: React.FC = () => {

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
                            viewRedirectTo={{
                                path: "/setting/role/form/view",
                                key: "roleId",
                            }}
                            editMode="redirect"
                            editRedirectTo={{
                                path: "/setting/role/form/edit",
                                key: "roleId",
                            }}
                            data={[]}
                            columns={[
                                {
                                    header: "หัวข้อแจ้งเตือน",
                                    key: "roleName",
                                    class: "whitespace-nowrap",
                                },
                                {
                                    header: "แก้ไขโดย",
                                    key: "description",
                                    class: "whitespace-nowrap",
                                },
                                {
                                    header: "วันที่แก้ไข",
                                    key: "description",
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
                            viewRedirectTo={{
                                path: "/setting/role/form/view",
                                key: "roleId",
                            }}
                            editMode="redirect"
                            editRedirectTo={{
                                path: "/setting/role/form/edit",
                                key: "roleId",
                            }}
                            data={[]}
                            columns={[
                                {
                                    header: "หัวข้อแจ้งเตือน",
                                    key: "roleName",
                                    class: "whitespace-nowrap",
                                },
                                {
                                    header: "แก้ไขโดย",
                                    key: "description",
                                    class: "whitespace-nowrap",
                                },
                                {
                                    header: "วันที่แก้ไข",
                                    key: "description",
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