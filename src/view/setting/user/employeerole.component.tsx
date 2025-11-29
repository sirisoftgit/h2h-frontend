import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IEmployee, IEmployeePayload } from "../../../model/employee.model";
import EmployeeService from "../../../service/employee.service";
import Dropdown from "../../../component/ui/dropdown.component";
import { IRoleData } from "../../../model/role.model";
import RoleService from "../../../service/role.service";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

interface IFormData {
  employeeCode: string;
  roleId: number;
  employeeRoleId: number;
}

export const EmployeeRoleList: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    employeeCode: "",
    roleId: 0,
    employeeRoleId: 0,
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IEmployee>({
    employeeRoleId: 0,
    roleId: 0,
    employeeCode: "",
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
    role: {
      roleId: 0,
      roleName: "",
      description: "",
      isDelete: false,
      employeePosition: null,
      employeeRole: null,
      moduleAccessible: null,
      menuItem: [],
    },
  });

  const { showLoading, hideLoading } = useLoading();

  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);

  const [employeeData, setEmployeeData] = useState<IEmployee[]>([]);

  useEffect(() => {
    handleGetData(pagging);
    handleGetRole();
  }, []);

  const handleGetRole = () => {
    RoleService.getRole() // ปรับให้เป็น method จริงที่เรียก roles
      .then((res: IRoleData[]) => {
        setRoles(res);
      })
      .catch((err) => console.error(err));
  };
  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    EmployeeService.getEmployee(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);

        setEmployeeData(res.data || []);
        console.log(res.data);
        hideLoading();
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IEmployeePayload = {
      employeeCode: "",
      roleId: 0,
      employeeRoleId:0,
  
    };

    if (mode === "add") {
      payload.employeeCode = formData.employeeCode;
      payload.roleId = formData.roleId;
      payload.employeeRoleId = formData.employeeRoleId

      console.log(payload)
      EmployeeService.postEmployee(payload)
        .then(() => {
          popupRefUser.current?.closePopup();
          handleGetData(pagging);
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.employeeCode = formData.employeeCode;
      payload.roleId = formData.roleId;
      payload.employeeRoleId = editTarget.employeeRoleId;

      console.log("payload: ",payload)
      EmployeeService.postEditEmployee(payload)
        .then(() => {
          popupRefUser.current?.closePopup();
          handleGetData(pagging);
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    EmployeeService.deleteEmployee(id)
      .then(() => {
        handleGetData(pagging);
      })
      .catch(() => {})
      .finally(() => {});
  };
  const [roles, setRoles] = useState<IRoleData[]>([]);
  const [searchSelectedRole, setSearchSelectedRole] =
    useState<IRoleData | null>(null);

  const popupRefUser = useRef<IPopupRef>(null);
  const [searchEmployeeAccountCode, setSearchEmployeeAccountCode] =
    useState("");

  const handleClear = () => {
    setSearchEmployeeAccountCode("");
    setSearchSelectedRole(null);
  };

  const handleSearch = (p: IPaggingSearch) => {
    const payload = {
      employeeCode: searchEmployeeAccountCode || "",
      roleId: searchSelectedRole?.roleId || 0,
      page: p.page,
      size: p.size,
    };
    showLoading();
    EmployeeService.getEmployee(payload)
      .then((res) => {
        console.log("ssss: ", res.data);
        setEmployeeData(res.data);
        hideLoading();
      })
      .catch((err) => console.error(err));
  };

  return (
    <>
      <div className="flex -translate-y-7">
        <div className="w-full">
          <BaseForm label="รหัสพนักงาน">
            <InputText
              placeholder="รหัสพนักงาน"
              value={searchEmployeeAccountCode}
              maxLength={11}
              onChange={setSearchEmployeeAccountCode}
            />
          </BaseForm>
        </div>

        <div className="w-full">
          <BaseForm label="บทบาท">
            <Dropdown
              data={roles}
              value={searchSelectedRole?.roleId}
              onChange={(val, role) => role && setSearchSelectedRole(role)}
              labelKey="roleName"
              valueKey="roleId"
              placeholder="บทบาท"
            />
          </BaseForm>
        </div>
      </div>

      <BaseForm>
        <div className="flex justify-end gap-4">
          <div className="w-[140px] h-[45px]">
            <Button
              text="ล้างการค้นหา"
              outline
              iconSrc={"/icons/cross.svg"}
              onClick={handleClear}
            />
          </div>

          <div className="w-[120px] h-[45px]">
            <Button
              text="ค้นหา"
              onClick={() => {
                const p = pagging;
                p.page = 1;
                setPagging({ ...pagging, page: 1 });
                handleSearch(p);
              }}
            />
          </div>
        </div>
      </BaseForm>

      {/* Employee Popup */}

      <PopupDialog
        header={
          mode === "add" ? "เพิ่มข้อมูลผู้ใช้งาน" : "แก้ไขข้อมูลผู้ใช้งาน"
        }
        ref={popupRefUser}
        onClose={() => {
          handleChange("employeeCode", "");
          handleChange("roleId", null);
        }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสพนักงาน">
                <InputText
                  placeholder="รหัสพนักงาน"
                  value={formData.employeeCode}
                  maxLength={11}
                  disabled={mode === "edit"}
                  onChange={(e) => handleChange("employeeCode", e)}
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
                  popupRefUser.current?.closePopup();
                  handleChange("employeeCode", "");
                  handleChange("roleId", null);
                }}
              />
              <Button text="บันทึก" onClick={handleSave} />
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
        addFunction={() => {
          setMode("add");
          popupRefUser.current?.openPopup();
        }}
        editMode="function"
        editFunction={(data: IEmployee, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            employeeCode: data.employeeCode,
            roleId: data.roleId,
            employeeRoleId: data.employeeRoleId,
          });
          popupRefUser.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={handleDelete}
        data={employeeData}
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
            render: (row: IEmployee) => {
              const role = roles.find((r) => r.roleId === row.roleId);
              return role?.roleName ?? "-";
            },
          },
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
    </>
  );
};
