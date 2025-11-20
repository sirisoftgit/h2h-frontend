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
import {
  IEmployee,
  IEmployeePayload,
  IEmployeePosition,
  IEmployeePositionMeta,
  IEmployeePositionPayload,
} from "../../../model/employee.model";
import EmployeeService from "../../../service/employee.service";
import Dropdown from "../../../component/ui/dropdown.component";
import { IRoleData } from "../../../model/role.model";

const UserRoleList: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [employeeData, setEmployeeData] = useState<IEmployee[]>([]);
  const [employeeAccountCode, setEmployeeAccountCode] = useState("");

  const [searchEmployeeAccountCode, setSearchEmployeeAccountCode] =
    useState("");
  const [searchSelectedRole, setSearchSelectedRole] =
    useState<IRoleData | null>(null);

  const [employeePositions, setEmployeePositions] = useState<
    IEmployeePosition[]
  >([]);
  const [roles, setRoles] = useState<IEmployeePositionMeta["roles"]>([]);

  const [selectedEmployeePosition, setSelectedEmployeePosition] =
    useState<IEmployeePosition | null>(null);

  const [selectedRole, setSelectedRole] = useState<IRoleData | null>(null);

  const popupRefUser = useRef<IPopupRef>(null);
  const popupRefPosition = useRef<IPopupRef>(null);

  useEffect(() => {
    EmployeeService.getEmployeePositionMeta()
      .then((res: IEmployeePositionMeta) => {
        setEmployeePositions(res.employeePositions);
        setRoles(res.roles);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });

    EmployeeService.getEmployee()
      .then((res: IEmployee[]) => {
        setEmployeeData(res);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleEditEmployee = (row: IEmployee, index: number) => {
    console.log("AccountCode", row.employeeCode);

    EmployeeService.getEmployeeById(row.employeeCode)
      .then((res) => {
        console.log("Fetched Employee:", res);
        setEmployeeAccountCode(res.employeeCode);

        setSelectedRole(
          res.roleId ? roles.find((r) => r.roleId === res.roleId) || null : null
        );
      })
      .catch((err) => {
        console.log(err);
        alert("เกิดข้อผิดพลาดในการดึงข้อมูลผู้ใช้งาน");
      });

    popupRefUser.current?.openPopup();
  };
  const handleEditPosition = (row: IEmployeePosition, index: number) => {
    setSelectedEmployeePosition(row);
    setSelectedRole(
      row.roleId ? roles.find((r) => r.roleId === row.roleId) || null : null
    );
    popupRefPosition.current?.openPopup();

    console.log("Editing row:", row, "at index:", index);
  };

  const handleDelete = (row: IEmployeePosition, index: number) => {
    EmployeeService.deleteEmployeePosition(row.employeePositionId)
      .then((res) => {
        alert("ลบข้อมูลเรียบร้อย");
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
        alert("เกิดข้อผิดพลาดในการลบข้อมูล");
      });
    console.log("Deleting row:", row, "at index:", index);
  };

  const handleSavePosition = () => {
    if (!selectedEmployeePosition || !selectedRole) {
      alert("กรุณาเลือกตำแหน่งและบทบาท");
      return;
    }

    const payload: IEmployeePositionPayload = {
      employeePositionId: selectedEmployeePosition.employeePositionId,
      // name: selectedEmployeePosition.name,
      roleId: selectedRole.roleId,
    };

    console.log("Payload to save:", payload);

    EmployeeService.putEmployeePosition(payload)
      .then(() => {
        alert("บันทึกข้อมูลเรียบร้อย");
        popupRefPosition.current?.closePopup();
      })
      .catch((err) => {
        console.log(err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      });
  };

  const handleSaveEmployee = () => {
    console.log(
      "Saving employee with account code:",
      employeeAccountCode,
      "and role:",
      selectedRole
    );
    if (!employeeAccountCode || !selectedRole) {
      alert("กรุณากรอกรหัสพนักงานและเลือกบทบาท");
      return;
    }

    const payload: IEmployeePayload = {
      employeeAccountCode: employeeAccountCode,
      roleId: selectedRole.roleId,
    };

    console.log("Payload to save employee:", payload);

    EmployeeService.postEmployee(payload)
      .then(() => {
        alert("บันทึกข้อมูลเรียบร้อย");
        popupRefUser.current?.closePopup();
      })
      .catch((err) => {
        console.log(err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      });
  };

  console.log("Selected employeePositions:", employeePositions);
  console.log("Selected roles:", roles);

  // map employeePositions กับ roleName
  const employeePositionsWithRole = employeePositions.map((pos) => ({
    ...pos,
    roleName: roles.find((r) => r.roleId === pos.roleId)?.roleName || "-",
  }));

  const employeeUsernamesWithRole = employeeData.map((emp) => ({
    ...emp,
    roleName: roles.find((r) => r.roleId === emp.roleId)?.roleName || "-",
  }));

  const [filteredEmployeeUsernames, setFilteredEmployeeUsernames] = useState<
    IEmployee[] | null
  >(null);

  const handleSearch = () => {
    const filtered = employeeUsernamesWithRole.filter((emp) => {
      const matchesCode = emp.employeeCode
        .toLowerCase()
        .includes(searchEmployeeAccountCode.toLowerCase());

      const matchesRole = searchSelectedRole
        ? emp.roleName === searchSelectedRole.roleName
        : true;

      return matchesCode && matchesRole;
    });

    setFilteredEmployeeUsernames(filtered);
  };

  return (
    <div>
      <LoadingPopup open={loading} />
      <Layout header="การจัดการผู้ใช้งาน">
        {!loading && (
          <>
            <div className="space-y-8">
              <Panel header="จัดการผู้ใช้งานและบทบาท">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px]">
                  <BaseForm label="รหัสพนักงาน">
                    <div className="w-[352px]">
                      <InputText
                        placeholder="รหัสพนักงาน"
                        value={searchEmployeeAccountCode}
                        maxLength={11}
                        onChange={(val) => setSearchEmployeeAccountCode(val)}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm label="บทบาท">
                    <div className="w-[352px]">
                      <Dropdown
                        data={roles}
                        value={searchSelectedRole?.roleId}
                        onChange={(val, role) => {
                          if (role) setSearchSelectedRole(role);
                        }}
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
                <PopupDialog
                  header="เพิ่มข้อมูลผู้ใช้งาน"
                  ref={popupRefUser}
                  onClose={() => {
                    setEmployeeAccountCode("");
                    setSelectedRole(null);
                  }}
                >
                  <div className="w-[761px]">
                    <div className="flex gap-4 mx-8">
                      <BaseForm label="รหัสพนักงาน">
                        <div className="w-[347px]">
                          <InputText
                            placeholder="รหัสพนักงาน"
                            value={employeeAccountCode}
                            maxLength={11}
                            onChange={(val) => setEmployeeAccountCode(val)}
                          />
                        </div>
                      </BaseForm>

                      <BaseForm label="บทบาท">
                        <div className="w-[347px]">
                          <Dropdown
                            data={roles}
                            value={selectedRole?.roleId}
                            onChange={(val, role) => {
                              if (role) setSelectedRole(role);
                            }}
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
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                            setEmployeeAccountCode("");
                            setSelectedRole(null);
                          }}
                        />
                        <Button text="บันทึก" onClick={handleSaveEmployee} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable<IEmployee>
                  header="รายการชื่อผู้ใช้งาน"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  // showView
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  // viewMode="function"
                  // viewFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={handleEditEmployee}
                  // deleteMode="function"
                  // deleteFunction={handleDelete}
                  data={filteredEmployeeUsernames ?? employeeUsernamesWithRole}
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

              <Panel header="จัดการตำแหน่งและบทบาท">
                <PopupDialog
                  header="เพิ่มตำแหน่ง"
                  ref={popupRefPosition}
                  onClose={() => {
                    setSelectedEmployeePosition(null);
                    setSelectedRole(null);
                  }}
                >
                  <div className="w-[761px]">
                    <div className="flex gap-4 mx-8">
                      <BaseForm label="ตำแหน่ง">
                        <div className="w-[352px]">
                          <Dropdown
                            data={employeePositions}
                            value={selectedEmployeePosition?.employeePositionId}
                            onChange={(val, emp) => {
                              if (emp) setSelectedEmployeePosition(emp);
                            }}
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
                            value={selectedRole?.roleId}
                            onChange={(val, role) => {
                              if (role) setSelectedRole(role);
                            }}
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
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefPosition.current?.closePopup();
                            setSelectedEmployeePosition(null);
                            setSelectedRole(null);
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
                  // showView
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefPosition.current?.openPopup()}
                  // viewMode="function"
                  // viewFunction={() => popupRefPosition.current?.openPopup()}
                  editMode="function"
                  editFunction={handleEditPosition}
                  deleteMode="function"
                  deleteFunction={handleDelete}
                  data={employeePositionsWithRole}
                  columns={[
                    { header: "ตำแหน่ง", key: "name" },
                    { header: "บทบาท", key: "roleName" },
                  ]}
                />
              </Panel>
            </div>
          </>
        )}

        {/* <div className="mt-[150px] w-[550px] px-[750px]">
        <DatePickerComponent className="w-[350px]"/>
        </div> */}
      </Layout>
    </div>
  );
};

export default UserRoleList;
