import React, { useEffect, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import DataTable from "../../../component/ui/datatable.component";
import { IRoleData } from "../../../model/role.model";
import RoleService from "../../../service/role.service";
import LoadingPopup from "../../../component/ui/loading.component";

const RoleList: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [DocData, setDocData] = useState<IRoleData[]>([]);

  //  สร้างข้อมูลจำลอง
  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    RoleService.getRole()
      .then((res) => {
        setDocData(res);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleDelete = async (row: IRoleData, index: number) => {
    setLoading(true);
    console.log(row.roleId);
    RoleService.deleteRole(row.roleId)
      .then((res) => {
        console.log(res);
        setLoading(false);
        handleGetData();
      })
      .catch(() => {
        setLoading(false);
      })
      .finally(() => {});
  };

  return (
    <div>
      <LoadingPopup open={loading} />
      <Layout header="การจัดการสิทธิ์">
        {!loading && (
          <DataTable
            header="รายการบทบาท"
            addButtonText="เพิ่ม"
            showAdd
            showAction
            showView
            showEdit
            showDelete
            addMode="redirect"
            addRedirectTo={{
              path: "/setting/role/form/add",
            }}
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
            deleteMode="function"
            deleteFunction={handleDelete}
            data={DocData}
            columns={[
              {
                header: "บทบาท",
                key: "roleName",
                class: "whitespace-nowrap",
              },
              {
                header: "รายละเอียด",
                key: "description",
                class: "whitespace-nowrap",
              },
            ]}
          />
        )}
      </Layout>
    </div>
  );
};

export default RoleList;
