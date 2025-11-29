import React, { useEffect, useRef, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import DataTable from "../../../component/ui/datatable.component";
import Panel from "../../../component/ui/panel.component";
import InputText from "../../../component/ui/inputtext.component";
import BaseForm from "../../../component/ui/baseform.component";
import { Button } from "../../../component/ui/button.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import Dropdown from "../../../component/ui/dropdown.component";

import {
  IEmployee,
  IEmployeePayload,
  IEmployeePosition,
  IEmployeePositionPayload,
} from "../../../model/employee.model";
import { IRoleData } from "../../../model/role.model";
import EmployeeService from "../../../service/employee.service";
import { COLORS } from "../../../const/color.const";
import { EmployeeRoleList } from "./employeerole.component";
import { useLoading } from "../../../component/ui/loading.component";
import { IPaggingSearch } from "../../../model/common.model";
import RoleService from "../../../service/role.service";

interface IFormData {
  employeeCode: string;
  employeeRole: IRoleData | null;
  positionName: IEmployeePosition | null;
  positionRole: IRoleData | null;
  roleId: number;
}

const UserRoleList: React.FC = () => {
  const [employeePositionData, setEmployeePositionData] = useState<
    IEmployeePosition[]
  >([]);
  const [employeePositions, setEmployeePositions] = useState<
    IEmployeePosition[]
  >([]);
  const [roles, setRoles] = useState<IRoleData[]>([]);
  const [searchEmployeeAccountCode, setSearchEmployeeAccountCode] =
    useState("");
  const [searchSelectedRole, setSearchSelectedRole] =
    useState<IRoleData | null>(null);
  const [filteredEmployees, setFilteredEmployees] = useState<
    IEmployee[] | null
  >(null);

  const [formData, setFormData] = useState<IFormData>({
    employeeCode: "",
    employeeRole: null,
    positionName: null,
    positionRole: null,
    roleId: 0,
  });

  const popupRefUser = useRef<IPopupRef>(null);
  const popupRefPosition = useRef<IPopupRef>(null);
  const [mode, setMode] = useState<"add" | "edit">("add");

  const { showLoading, hideLoading } = useLoading();

  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);
  useEffect(() => {
    handleGetData(pagging);
    handleGetPositionData();
    handleGetRole();
    if (mode === "edit") {
      popupRefUser.current?.openPopup();
    }
  }, [mode]);

  const handleGetRole = () => {
    RoleService.getRole()
      .then((res: IRoleData[]) => {
        setRoles(res);
      })
      .catch((err) => console.error(err));
  };

  const handleGetData = (pagging: IPaggingSearch) => {
    handleGetPositionData();
  };

  const handleGetPositionData = () => {
    showLoading();
    EmployeeService.getEmployeePositionSearch()
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        const employeesWithRoleName = res.data.map((emp) => ({
          ...emp,
          roleName: emp.role?.roleName || "-", // เพิ่ม roleName สำหรับ DataTable
        }));
        setEmployeePositions(employeesWithRoleName);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      })
      .finally(() => hideLoading());
  };
  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleEditPosition = (row: IEmployeePosition) => {
    handleChange("positionName", row);
    handleChange(
      "positionRole",
      row.roleId ? roles.find((r) => r.roleId === row.roleId) || null : null
    );
    setMode("edit");
    popupRefPosition.current?.openPopup();
  };

  const handleSavePosition = () => {
    showLoading();
    const { positionName, positionRole } = formData;
    if (!positionName || !positionRole) {
      alert("กรุณาเลือกตำแหน่งและบทบาท");
      hideLoading();
      return;
    }

    const payload: IEmployeePositionPayload = {
      employeePositionId: positionName.employeePositionId,
      roleId: positionRole.roleId,
    };

    const isEdit = positionRole.roleId !== 0;

    if (isEdit) {
      setMode("edit");
    } else {
      setMode("add");
    }

    if (!isEdit) {
      showLoading();
      EmployeeService.postEmployeePosition(payload)
        .then((res) => {
          popupRefPosition.current?.closePopup();
          handleChange("positionName", null);
          handleChange("positionRole", null);
          handleGetData(pagging);
        })
        .catch((err) => {
          console.error(err);

          alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
        })
        .finally(() => {
          hideLoading();
        });
    } else {
      showLoading();
      EmployeeService.putEmployeePosition(payload)
        .then((res) => {
          popupRefPosition.current?.closePopup();
          handleChange("positionName", null);
          handleChange("positionRole", null);
          handleGetData(pagging);
        })
        .catch((err) => {
          console.error(err);
          hideLoading();
          alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
        });
    }
  };

  const handleDeletePosition = (row: IEmployeePosition) => {
    showLoading();
    EmployeeService.deleteEmployeePosition(row.employeePositionId)
      .then((res) => {
        // alert("ลบข้อมูลเรียบร้อย");
        handleGetData(pagging);
      })
      .catch((err) => {
        console.error(err);
        hideLoading();
        alert("เกิดข้อผิดพลาดในการลบข้อมูล");
      })
      .finally(() => {
        hideLoading();
      });
  };

  const handleSearch = (p: IPaggingSearch) => {
    const payload = {
      page: p.page,
      size: p.size,
    };
    showLoading();
    EmployeeService.getEmployeePosition(payload)
      .then((res) => {
        console.log("ssss: ", res.data);
        setEmployeePositionData(res.data);
        hideLoading();
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <Layout header="การจัดการผู้ใช้งาน">
        <div className="space-y-8">
          {/* Search Panel */}
          <Panel header="จัดการผู้ใช้งานและบทบาท">
            <EmployeeRoleList />
          </Panel>

          {/* Position Panel */}
          <Panel header="จัดการตำแหน่งและบทบาท">
            <PopupDialog
              header={mode === "add" ? "เพิ่มตำแหน่ง" : "แก้ไขตำแหน่ง"}
              ref={popupRefPosition}
              onClose={() => {
                handleChange("positionName", null);
                handleChange("positionRole", null);
              }}
            >
              <div className="w-full">
                <div className="flex gap-4 mx-8">
                  <div className="w-full">
                    <BaseForm label="ตำแหน่ง">
                      <Dropdown
                        data={employeePositions}
                        value={formData.positionName?.employeePositionId}
                        onChange={(val, emp) =>
                          emp && handleChange("positionName", emp)
                        }
                        labelKey="name"
                        valueKey="employeePositionId"
                        placeholder="ตำแหน่ง"
                        disabled={mode === "edit"}
                      />
                    </BaseForm>
                  </div>

                  <div className="w-full">
                    <BaseForm label="บทบาท">
                      <Dropdown
                        data={roles}
                        value={formData.roleId}
                        onChange={(val, role) =>
                          role && handleChange("roleId", role.roleId)
                        } // ต้องใช้ roleId
                        labelKey="roleName"
                        valueKey="roleId"
                        placeholder="บทบาท"
                      />
                    </BaseForm>
                  </div>
                </div>

                <div className="flex mt-6 space-x-4 mx-8 mb-4">
                  <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                    <Button
                      text="ยกเลิก"
                      bgColor={`${COLORS.BLACK[500]}`}
                      textColor="white"
                      onClick={() => {
                        popupRefPosition.current?.closePopup();
                        handleChange("positionName", null);
                        handleChange("positionRole", null);
                      }}
                    />
                    <Button text="บันทึก" onClick={handleSavePosition} />
                  </div>
                </div>
              </div>
            </PopupDialog>

            <DataTable<IEmployeePosition>
              header="รายการตำแหน่ง"
              addButtonText="เพิ่ม"
              showAdd
              showAction
              showEdit
              showDelete
              addMode="function"
              addFunction={() => {
                setMode("add");

                popupRefPosition.current?.openPopup();
              }}
              editMode="function"
              editFunction={handleEditPosition}
              deleteMode="function"
              deleteFunction={handleDeletePosition}
              data={employeePositions}
              columns={[
                { header: "ตำแหน่ง", key: "name" },
                { header: "บทบาท", key: "roleName" },
              ]}
              onPageChange={(newPage) => {
                const p = pagging;
                p.page = newPage;
                setPagging({ ...pagging, page: newPage });
                handleSearch(p);
              }}
              onSizeChange={(newSize) => {
                console.log(newSize);
                const p = pagging;
                p.page = 1;
                p.size = newSize;
                setPagging({ ...pagging, page: 1, size: newSize });
                handleGetData(p);
              }}
              totalItem={totalItem}
              totalPage={totalPage}
            />
          </Panel>
        </div>
      </Layout>
    </div>
  );
};

export default UserRoleList;
