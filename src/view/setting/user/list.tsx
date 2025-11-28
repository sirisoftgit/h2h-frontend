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

interface IFormData {
  employeeCode: string;
  employeeRole: IRoleData | null;
  positionName: IEmployeePosition | null;
  positionRole: IRoleData | null;
}

const UserRoleList: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [employeeData, setEmployeeData] = useState<IEmployee[]>([]);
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
  });

  const popupRefUser = useRef<IPopupRef>(null);
  const popupRefPosition = useRef<IPopupRef>(null);
  const [mode, setMode] = useState<"add" | "edit">("add");

  useEffect(() => {
    handleGetData();
    handleGetPositionData();
    if (mode === "edit") {
      popupRefUser.current?.openPopup();
    }
  }, [mode]);

  const handleGetData = () => {
    handleGetPositionData();
    // EmployeeService.getEmployeePositionMeta();
    // .then((meta: IEmployeePositionMeta) => {
    //   setEmployeePositions(meta.employeePositions ?? []); // ป้องกัน undefined
    //   setRoles(meta.roles ?? []);
    //   return EmployeeService.getEmployee();
    // })
    // .then((employees: IEmployee[]) => {
    //   setEmployeeData(employees);
    // })
    // .catch((err) => {
    //   console.error("Error fetching data:", err);
    //   alert("เกิดข้อผิดพลาดในการดึงข้อมูล");
    // })
    // .finally(() => setLoading(false));
  };

  const handleGetPositionData = () => {
    EmployeeService.getEmployeePositionSearch()
      .then((res) => {
        console.log("search Position: ", res);
        console.log(res);
        // setTotalPage(res.total_pages);
        // setTotalItem(res.total);
        const employeesWithRoleName = res.data.map((emp) => ({
          ...emp,
          roleName: emp.role?.roleName || "-", // เพิ่ม roleName สำหรับ DataTable
        }));
        setEmployeePositions(employeesWithRoleName);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      })
      .finally(() => setLoading(false));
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
    setLoading(true);
    const { positionName, positionRole } = formData;
    if (!positionName || !positionRole) {
      alert("กรุณาเลือกตำแหน่งและบทบาท");
      setLoading(false);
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

    console.log("mode: ", isEdit);
    if (!isEdit) {
      console.log(payload);
      EmployeeService.postEmployeePosition(payload)
        .then((res) => {
          // alert("บันทึกข้อมูลเรียบร้อย");
          popupRefPosition.current?.closePopup();
          handleChange("positionName", null);
          handleChange("positionRole", null);
          handleGetData();
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
          alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
        });
    } else {
      EmployeeService.putEmployeePosition(payload)
        .then((res) => {
          // alert("แก้ไขข้อมูลเรียบร้อย");
          popupRefPosition.current?.closePopup();
          handleChange("positionName", null);
          handleChange("positionRole", null);
          handleGetData();
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
          alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
        });
    }
  };

  const handleDeletePosition = (row: IEmployeePosition) => {
    setLoading(true);
    console.log(row.employeePositionId);
    EmployeeService.deleteEmployeePosition(row.employeePositionId)
      .then((res) => {
        // alert("ลบข้อมูลเรียบร้อย");
        handleGetData();
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
        alert("เกิดข้อผิดพลาดในการลบข้อมูล");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleDeleteEmployee = (row: IEmployee) => {
    setLoading(true);
    EmployeeService.deleteEmployee(row.employeeCode)
      .then((res) => {
        // alert("ลบข้อมูลเรียบร้อย");
        handleGetData();
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
        alert("เกิดข้อผิดพลาดในการลบข้อมูล");
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const handleSearch = () => {
    const employeesWithRole = employeeData.map((emp) => ({
      ...emp,
      roleName: roles.find((r) => r.roleId === emp.roleId)?.roleName || "-",
    }));

    const filtered = employeesWithRole.filter((emp) => {
      const matchesCode = emp.employeeCode
        .toLowerCase()
        .includes(searchEmployeeAccountCode.toLowerCase());
      const matchesRole = searchSelectedRole
        ? emp.roleName === searchSelectedRole.roleName
        : true;
      return matchesCode && matchesRole;
    });

    setFilteredEmployees(filtered);
  };

  const handleClear = () => {
    setSearchEmployeeAccountCode("");
    setSearchSelectedRole(null);

    const employeesWithRole = employeeData.map((emp) => ({
      ...emp,
      roleName: roles.find((r) => r.roleId === emp.roleId)?.roleName || "-",
    }));

    setFilteredEmployees(employeesWithRole);
  };

  const employeePositionsWithRole = employeePositions.map((pos) => {
    const role = roles.find((r) => r.roleId === pos.roleId);
    return {
      ...pos,
      roleName: role?.roleName || "-", // ถ้าไม่เจอ role ให้ "-"
    };
  });

  return (
    <div>
      <Layout header="การจัดการผู้ใช้งาน">
        {!loading && (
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
                          value={formData.positionRole?.roleId}
                          onChange={(val, role) =>
                            role && handleChange("positionRole", role)
                          }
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
                  console.log("A");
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
              />
            </Panel>
          </div>
        )}
      </Layout>
    </div>
  );
};

export default UserRoleList;
