import React, { useEffect, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import DataTable from "../../../component/ui/datatable.component";
import { IRoleData } from "../../../model/role.model";
import RoleService from "../../../service/role.service";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

const RoleList: React.FC = () => {
  const [DocData, setDocData] = useState<IRoleData[]>([]);

  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);

  const { showLoading, hideLoading } = useLoading();

  //  สร้างข้อมูลจำลอง
  useEffect(() => {
    handleGetData(pagging);
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    RoleService.postRoleGetSome(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setDocData(res.data);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        hideLoading();
      });
  };

  const handleDelete = async (row: IRoleData, index: number) => {
    showLoading();
    RoleService.deleteRole(row.roleId)
      .then((res) => {
        handleGetData(pagging);
      })
      .catch(() => {})
      .finally(() => {
        hideLoading();
      });
  };

  return (
    <div>
      <Layout header="การจัดการสิทธิ์">
        <DataTable
          header="รายการบทบาท"
          addButtonText="เพิ่ม"
          showAdd
          showAction
          // showView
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
          onPageChange={(newPage) => {
            console.log(newPage);
            const p = pagging;
            p.page = newPage;
            setPagging({ ...pagging, page: newPage });
            handleGetData(p);
          }}
          totalItem={totalItem}
          totalPage={totalPage}
        />
      </Layout>
    </div>
  );
};

export default RoleList;
