import React, { useEffect, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import DataTable from "../../../component/ui/datatable.component";
import { IRoleData } from "../../../model/role.model";
import RoleService from "../../../service/role.service";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

const RoleList: React.FC = () => {
  const [DocData, setDocData] = useState<IRoleData[]>([]);

  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();

  //  สร้างข้อมูลจำลอง
  useEffect(() => {
    handleGetData(pagging);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    RoleService.postRoleGetSome(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setDocData(res.data);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error })
        hideLoading();
      })
      .finally(() => {
      });
  };

  const handleDelete = async (row: IRoleData, index: number) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        RoleService.deleteRole(row.roleId)
          .then((res) => {
            hideLoading();
            success({ title: "ลบข้อมูลสำเร็จ" })
            handleGetData(pagging);
          })
          .catch((err) => {
            error({ title: err.error })
            hideLoading();
          })
      },
      onClose: () => { }
    })
  };

  return (
    <div>
      <Layout header="การจัดการสิทธิ์">
        <div className="bg-white p-4 rounded-lg">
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
                sort: true,
              },
              {
                header: "รายละเอียด",
                key: "description",
                class: "whitespace-nowrap",
                sort: true,
              },
            ]}
            onPageChange={(newPage) => {
              const p = pagging;
              p.page = newPage;
              setPagging({ ...pagging, page: newPage });
              handleGetData(p);
            }}
            onSizeChange={(newSize) => {
              const p = pagging;
              p.page = 1;
              p.size = newSize;
              setPagging({ ...pagging, page: 1, size: newSize });
              handleGetData(p);
            }}
            onSort={(sortKey, sortMode) => {
              setPagging({
                ...pagging,
                sortBy: sortMode ? sortKey : undefined,
                order: sortMode
              })
              handleGetData({
                ...pagging,
                sortBy: sortMode ? sortKey : undefined,
                order: sortMode
              });
            }}
            totalItem={totalItem}
            totalPage={totalPage}
            page={pagging.page}
            itemsPerPage={pagging.size}
          />
        </div>
      </Layout>
    </div>
  );
};

export default RoleList;
