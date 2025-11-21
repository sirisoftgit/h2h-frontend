import React, { useEffect, useRef, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import DataTable from "../../../component/ui/datatable.component";
import LoadingPopup from "../../../component/ui/loading.component";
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
  IEmployeePositionMeta,
  IEmployeePositionPayload,
} from "../../../model/employee.model";
import { IRoleData } from "../../../model/role.model";
import EmployeeService from "../../../service/employee.service";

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


  useEffect(() => {
    EmployeeService.getEmployeePositionMeta()
      .then((meta: IEmployeePositionMeta) => {
        setEmployeePositions(meta.employeePositions);
        setRoles(meta.roles);
        return EmployeeService.getEmployee();
      })
      .then((employees: IEmployee[]) => {
        setEmployeeData(employees);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        alert("เกิดข้อผิดพลาดในการดึงข้อมูล");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };


  const handleEditEmployee = (row: IEmployee) => {
    EmployeeService.getEmployeeById(row.employeeCode)
      .then((res) => {
        handleChange("employeeCode", res.employeeCode);
        handleChange(
          "employeeRole",
          res.roleId ? roles.find((r) => r.roleId === res.roleId) || null : null
        );
        popupRefUser.current?.openPopup();
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการดึงข้อมูลผู้ใช้งาน");
      });
  };


  const handleEditPosition = (row: IEmployeePosition) => {
    handleChange("positionName", row);
    handleChange(
      "positionRole",
      row.roleId ? roles.find((r) => r.roleId === row.roleId) || null : null
    );
    popupRefPosition.current?.openPopup();
  };


  const handleSaveEmployee = () => {
    const { employeeCode, employeeRole } = formData;
    if (!employeeCode || !employeeRole) {
      alert("กรุณากรอกรหัสพนักงานและเลือกบทบาท");
      return;
    }

    const payload: IEmployeePayload = {
      employeeCode,
      roleId: employeeRole.roleId,
    };

    console.log("payload: ",payload)

    EmployeeService.postEmployee(payload)
      .then((res) => {
        alert("บันทึกข้อมูลเรียบร้อย");
        popupRefUser.current?.closePopup();
        handleChange("employeeCode", "");
        handleChange("employeeRole", null);
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      });
  };


  const handleSavePosition = () => {
    const { positionName, positionRole } = formData;
    if (!positionName || !positionRole) {
      alert("กรุณาเลือกตำแหน่งและบทบาท");
      return;
    }

    const payload: IEmployeePositionPayload = {
      employeePositionId: positionName.employeePositionId,
      roleId: positionRole.roleId,
    };

    EmployeeService.putEmployeePosition(payload)
      .then((res) => {
        alert("บันทึกข้อมูลเรียบร้อย");
        popupRefPosition.current?.closePopup();
        handleChange("positionName", null);
        handleChange("positionRole", null);
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      });
  };


  const handleDeletePosition = (row: IEmployeePosition) => {
    EmployeeService.deleteEmployeePosition(row.employeePositionId)
      .then((res) => {
        alert("ลบข้อมูลเรียบร้อย");
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการลบข้อมูล");
      });
  };

  const handleDeleteEmployee = (row: IEmployee) => {
    EmployeeService.deleteEmployee(row.employeeCode)
      .then((res) => {
        alert("ลบข้อมูลเรียบร้อย");
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการลบข้อมูล");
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

  const employeePositionsWithRole = employeePositions.map((pos) => ({
    ...pos,
    roleName: roles.find((r) => r.roleId === pos.roleId)?.roleName || "-",
  }));

  return (
    <div>
      <LoadingPopup open={loading} />
      <Layout header="การจัดการผู้ใช้งาน">
        {!loading && (
          <div className="space-y-8">
            {/* Search Panel */}
            <Panel header="จัดการผู้ใช้งานและบทบาท">
              <div className="flex flex-col lg:flex-row gap-4 ml-[35px]">
                <BaseForm label="รหัสพนักงาน">
                  <div className="w-[352px]">
                    <InputText
                      placeholder="รหัสพนักงาน"
                      value={searchEmployeeAccountCode}
                      maxLength={11}
                      onChange={setSearchEmployeeAccountCode}
                    />
                  </div>
                </BaseForm>

                <BaseForm label="บทบาท">
                  <div className="w-[352px]">
                    <Dropdown
                      data={roles}
                      value={searchSelectedRole?.roleId}
                      onChange={(val, role) =>
                        role && setSearchSelectedRole(role)
                      }
                      labelKey="roleName"
                      valueKey="roleId"
                      placeholder="บทบาท"
                    />
                  </div>
                </BaseForm>

                <BaseForm>
                  <div className="w-[120px] h-[40px]">
                    <Button text="ค้นหา" onClick={handleSearch} />
                  </div>
                </BaseForm>
              </div>

              {/* Employee Popup */}
              <PopupDialog
                header="เพิ่มข้อมูลผู้ใช้งาน"
                ref={popupRefUser}
                onClose={() => {
                  handleChange("employeeCode", "");
                  handleChange("employeeRole", null);
                }}
              >
                <div className="w-[761px]">
                  <div className="flex gap-4 mx-8">
                    <BaseForm label="รหัสพนักงาน">
                      <div className="w-[347px]">
                        <InputText
                          placeholder="รหัสพนักงาน"
                          value={formData.employeeCode}
                          maxLength={11}
                          onChange={(e) =>
                            handleChange("employeeCode", e)
                          }
                        />
                      </div>
                    </BaseForm>

                    <BaseForm label="บทบาท">
                      <div className="w-[347px]">
                        <Dropdown
                          data={roles}
                          value={formData.employeeRole?.roleId}
                          onChange={(val, role) =>
                            role && handleChange("employeeRole", role)
                          }
                          labelKey="roleName"
                          valueKey="roleId"
                          placeholder="บทบาท"
                        />
                      </div>
                    </BaseForm>
                  </div>

                  <div className="flex mt-6 space-x-4 mx-8 mb-4">
                    <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                      <Button
                        text="ยกเลิก"
                        outline
                        bgColor="black"
                        textColor="gray"
                        onClick={() => popupRefUser.current?.closePopup()}
                      />
                      <Button text="บันทึก" onClick={handleSaveEmployee} />
                    </div>
                  </div>
                </div>
              </PopupDialog>

              {/* Employee Table */}
              <DataTable<IEmployee>
                header="รายการชื่อผู้ใช้งาน"
                addButtonText="เพิ่ม"
                showAdd
                showAction
                showEdit
                showDelete
                addMode="function"
                addFunction={() => popupRefUser.current?.openPopup()}
                editMode="function"
                editFunction={handleEditEmployee}
                deleteMode="function"
                deleteFunction={handleDeleteEmployee}
                data={
                  filteredEmployees ??
                  employeeData.map((emp) => ({
                    ...emp,
                    roleName:
                      roles.find((r) => r.roleId === emp.roleId)?.roleName ||
                      "-",
                  }))
                }
                columns={[
                  {
                    header: "ชื่อผู้ใช้",
                    key: "employeeCode",
                    class: "whitespace-nowrap",
                  },
                  {
                    header: "บทบาท",
                    key: "roleName",
                    class: "whitespace-nowrap",
                  },
                ]}
              />
            </Panel>

            {/* Position Panel */}
            <Panel header="จัดการตำแหน่งและบทบาท">
              <PopupDialog
                header="เพิ่มตำแหน่ง"
                ref={popupRefPosition}
                onClose={() => {
                  handleChange("positionName", null);
                  handleChange("positionRole", null);
                }}
              >
                <div className="w-[761px]">
                  <div className="flex gap-4 mx-8">
                    <BaseForm label="ตำแหน่ง">
                      <div className="w-[352px]">
                        <Dropdown
                          data={employeePositions}
                          value={formData.positionName?.employeePositionId}
                          onChange={(val, emp) =>
                            emp && handleChange("positionName", emp)
                          }
                          labelKey="name"
                          valueKey="employeePositionId"
                          placeholder="ตำแหน่ง"
                        />
                      </div>
                    </BaseForm>

                    <BaseForm label="บทบาท">
                      <div className="w-[352px]">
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
                      </div>
                    </BaseForm>
                  </div>

                  <div className="flex mt-6 space-x-4 mx-8 mb-4">
                    <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                      <Button
                        text="ยกเลิก"
                        outline
                        bgColor="black"
                        textColor="gray"
                        onClick={() => popupRefPosition.current?.closePopup()}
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
                addFunction={() => popupRefPosition.current?.openPopup()}
                editMode="function"
                editFunction={handleEditPosition}
                deleteMode="function"
                deleteFunction={handleDeletePosition}
                data={employeePositionsWithRole}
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
