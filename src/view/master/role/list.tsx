import React, { useEffect, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import DataTable from "../../../component/ui/datatable.component";
import { IRoleData } from "../../../model/role.model";
import RoleService from "../../../service/role.service";
import LoadingPopup from "../../../component/ui/loading.component";

const RoleList: React.FC = () => {
  const [loading,setLoading] = useState(true);
  const [DocData, setDocData] = useState<IRoleData[]>([]);

  //  สร้างข้อมูลจำลอง
  useEffect(() => {
    
    RoleService.getRole()
      .then((res) => {
        setDocData(res);
      })
      .catch((err) => {
        console.log(err);
      }).finally(() =>{
        setLoading(false);
      });
  }, []);

  const handleDelete = (row: IRoleData, index: number) => {
    const confirmDelete = window.confirm(
      ` ต้องการลบ "${row.rolename}" ใช่หรือไม่?`
    );
    if (confirmDelete) {
      setDocData((prev) => prev.filter((_, i) => i !== index));
      alert(` ลบ "${row.rolename}" แล้ว`);
    }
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
              path: "/master/role/form/add",
            }}
            viewMode="redirect"
            viewRedirectTo={{
              path: "/master/role/form/view",
              key: "roleid",
              queryParam: ["name", "project"],
            }}
            editMode="redirect"
            editRedirectTo={{
              path: "/master/role/form/edit",
              key: "roleid",
            }}
            deleteMode="function"
            deleteFunction={handleDelete}
            data={DocData}
            columns={[
              {
                header: "ชื่อบทบาท",
                key: "rolename",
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
