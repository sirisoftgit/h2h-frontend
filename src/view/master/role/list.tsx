import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../../component/ui/layout.component";
import DataTable from "../../../component/ui/datatable.component";

interface IDoc {
  id: number;
  name: string;
  desc: string;
  project: string;
  sub_doc: any[];
}

const RoleList: React.FC = () => {
  const [DocData, setDocData] = useState<IDoc[]>([]);
  const navigate = useNavigate();

  //  สร้างข้อมูลจำลอง
  useEffect(() => {
    const temp: IDoc[] = [];
    for (let a = 0; a < 10; a++) {
      temp.push({
        id: a + 1,
        name: "Role " + (a + 1),
        desc: a % 2 === 0 ? "พนักงานสาขา" : "ผู้จัดการสำนักงานใหญ่",
        project: "-",
        sub_doc: [],
      });
    }
    setDocData(temp);
  }, []);

  const handleDelete = (row: IDoc, index: number) => {
    const confirmDelete = window.confirm(
      ` ต้องการลบ "${row.name}" ใช่หรือไม่?`
    );
    if (confirmDelete) {
      setDocData((prev) => prev.filter((_, i) => i !== index));
      alert(` ลบ "${row.name}" แล้ว`);
    }
  };

  const handleAdd = () => {
    alert(" กดปุ่มเพิ่มข้อมูล (ทดสอบ onAddClick)");
    navigate("/doc/add");
  };

  return (
    <Layout header="การจัดการสิทธิ์">
      <DataTable
        header="รายการบทบาท"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        showView
        showEdit
        showDelete
        addFunction={handleAdd}
        viewMode="redirect"
        viewRedirectTo={{
          path: "/doc/view",
          key: "id",
          queryParam: ["name", "project"],
        }}
        editMode="redirect"
        editRedirectTo={{
          path: "/doc/edit",
          key: "id",
        }}
        deleteMode="function"
        deleteFunction={handleDelete}
        data={DocData}
        columns={[
          { header: "ชื่อบทบาท", key: "name", class: "whitespace-nowrap" },
          { header: "รายละเอียด", key: "desc", class: "whitespace-nowrap" },
        ]}
      />
    </Layout>
  );
};

export default RoleList;
