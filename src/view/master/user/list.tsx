import React, { useEffect, useRef, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import DataTable from "../../../component/ui/datatable.component";
import { IRoleData } from "../../../model/role.model";
import RoleService from "../../../service/role.service";
import LoadingPopup from "../../../component/ui/loading.component";
import Panel from "../../../component/ui/panel.component";
import InputText from "../../../component/ui/inputText.component";
import BaseForm from "../../../component/ui/baseform.component";
import { Button } from "../../../component/ui/button.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { IEmployee, IEmployeePayload } from "../../../model/employee.model";
import EmployeeService from "../../../service/employee.service";

const UserRoleList: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [employeeData, setEmployeeData] = useState<IEmployee[]>([]);
  const popupRefUser = useRef<IPopupRef>(null);
  const popupRefPosition = useRef<IPopupRef>(null); 

  const [role, setRole] = useState("");
  const [newRole, setNewRole] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPosition, setNewPosition] = useState("");

  useEffect(() => {
    EmployeeService.getEmployee()
      .then((res) => {
        setEmployeeData(res);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleDelete = (row: IEmployee, index: number) => {};

  const handleSave = () => {
    const payload: IEmployeePayload = {
      employeeAccountCode: "",
      employeeRoleId: 0,
      roleId: 0,
    };

    console.log("Payload to save:", payload);

    EmployeeService.postEmployee(payload)
      .then((res) => {
        alert("บันทึกข้อมูลเรียบร้อย");
        popupRefUser.current?.closePopup();
      })
      .catch((err) => {
        console.log(err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      });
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
                    <InputText
                      placeholder="รหัสพนักงาน"
                      value={password}
                      onChange={(val) => setPassword(val)}
                    />
                  </BaseForm>

                  <BaseForm label="บทบาท">
                    <InputText
                      placeholder="บทบาท"
                      value={role}
                      onChange={(val) => setRole(val)}
                    />
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px]">
                      <Button text="ค้นหา" className="h-[40px]" />
                    </div>
                  </BaseForm>
                </div>

                {/* for test popup */}
                {/* <div className="w-[116px] mt-[50px] ml-[50px]">
                  <Button text="edit" className="h-[40px]" bgColor="#555555" />
                </div> */}

                <PopupDialog header="เพิ่มข้อมูลผู้ใช้งาน" ref={popupRefUser}>
                  <div className="w-[761px]">
                    <div className="flex gap-4 mx-8">
                      <BaseForm label="รหัสพนักงาน">
                        <InputText
                          placeholder="รหัสพนักงาน"
                          value={newPassword}
                          onChange={(val) => setNewPassword(val)}
                        />
                      </BaseForm>

                      <BaseForm label="บทบาท">
                        <InputText
                          placeholder="บทบาท"
                          value={newRole}
                          onChange={(val) => setNewRole(val)}
                        />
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
                            setNewPassword("");
                            setNewRole("");
                            popupRefUser.current?.closePopup();
                          }}
                        />
                        <Button text="บันทึก" onClick={handleSave} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการชื่อผู้ใช้งาน"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showView
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  viewMode="redirect"
                  viewRedirectTo={{
                    path: "/master/role/form/view",
                    key: "id",
                    queryParam: ["name", "project"],
                  }}
                  editMode="redirect"
                  editRedirectTo={{
                    path: "/master/role/form/edit",
                    key: "id",
                  }}
                  deleteMode="function"
                  deleteFunction={handleDelete}
                  data={employeeData}
                  columns={[
                    {
                      header: "ชื่อผู้ใช้",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "บทบาท",
                      key: "employeeRole",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              <Panel header="จัดการตำแหน่งและบทบาท">
                {/* for test popup */}
                {/* <div className="w-[116px] mt-[50px] ml-[50px]">
                  <Button text="edit" className="h-[40px]" bgColor="#555555" />
                </div> */}

                <PopupDialog header="เพิ่มตำแหน่ง" ref={popupRefPosition}>
                  <div className="w-[761px]">
                    <div className="flex gap-4 mx-8">
                      <BaseForm label="ตำแหน่ง">
                        <InputText
                          placeholder="ตำแหน่ง"
                          value={newPosition}
                          onChange={(val) => setNewPosition(val)}
                        />
                      </BaseForm>

                      <BaseForm label="บทบาท">
                        <InputText
                          placeholder="บทบาท"
                          value={newRole}
                          onChange={(val) => setNewRole(val)}
                        />
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => popupRefPosition.current?.closePopup()}
                        />
                        <Button text="บันทึก" onClick={handleSave} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการตำแหน่ง"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showView
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefPosition.current?.openPopup()}
                  viewMode="redirect"
                  viewRedirectTo={{
                    path: "/master/role/form/view",
                    key: "id",
                    queryParam: ["name", "project"],
                  }}
                  editMode="redirect"
                  editRedirectTo={{
                    path: "/master/role/form/edit",
                    key: "id",
                  }}
                  deleteMode="function"
                  deleteFunction={handleDelete}
                  data={employeeData}
                  columns={[
                    {
                      header: "ตำแหน่ง",
                      key: "employeePosition",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "บทบาท",
                      key: "employeeRole",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>
            </div>
          </>
        )}
      </Layout>
    </div>
  );
};

export default UserRoleList;
