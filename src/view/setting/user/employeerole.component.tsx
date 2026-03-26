import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import { } from "../../../model/master/masterdata.model";
import { COLORS } from "../../../const/color.const";
import { IEmployee, IEmployeePayload } from "../../../model/employee.model";
import EmployeeService from "../../../service/employee.service";
import Dropdown from "../../../component/ui/dropdown.component";
import { IRoleData } from "../../../model/role.model";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  employeeCode: string | null;
  roleId: number | null;
}

interface IErrorMessage {
  employeeCode?: string;
  roleId?: string;
}

interface ISearchData {
  employeeCode?: string;
  roleId?: number;
}

export const EmployeeRoleList: React.FC = () => {
  const [formData, setFormData] = useState<IFormData>({
    employeeCode: null,
    roleId: null,
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({
    employeeCode: undefined,
    roleId: undefined,
  });

  const [search, setSearch] = useState<ISearchData>({});
  const [submited, setSubmited] = useState<boolean>(false);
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
  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();

  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });
  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);

  const [employeeData, setEmployeeData] = useState<IEmployee[]>([]);

  const popupRef = useRef<IPopupRef>(null);

  const [roleDropdown, setRoleDropdown] = useState<IRoleData[]>([]);

  useEffect(() => {
    showLoading();
    EmployeeService.getEmployeeCreateDropdown()
      .then((res) => {
        setRoleDropdown(res.role);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error });
        hideLoading();
      })
      .finally(() => {
        handleGetData(pagging);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    EmployeeService.getEmployeeSearch(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        const employeesWithRoleName = res.data.map((emp) => ({
          ...emp,
          roleName: emp.role?.roleName || "-",
        }));
        setEmployeeData(employeesWithRoleName);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error });
        hideLoading();
      });
  };

  const handleSearch = (pagging: IPaggingSearch) => {
    setPagging({ ...pagging });
    handleGetData({ ...pagging, filter: search });
  };

  const handleSave = () => {
    setSubmited(true);
    //validate start
    if (!formData.employeeCode || formData.employeeCode === "") {
      return;
    }

    if (!formData.roleId) {
      return;
    }
    //validate end

    const payload: IEmployeePayload = {
      employeeRoleId: 0,
      employeeCode: formData.employeeCode,
      roleId: formData.roleId,
    };
    showLoading();
    if (mode === "add") {
      EmployeeService.postEmployee(payload)
        .then(() => {
          success({ title: "เพิ่มข้อมูลสำเร็จ" });
          hideLoading();
          handleSearch(pagging);
          popupRef.current?.closePopup();
        })
        .catch((err) => {
          error({ title: err.error });
          setErrorMessage({ ...err.message });
          hideLoading();
        });
    } else {
      payload.employeeRoleId = editTarget.employeeRoleId;
      EmployeeService.putEmployee(payload)
        .then(() => {
          success({ title: "แก้ไขข้อมูลสำเร็จ" });
          hideLoading();
          handleSearch(pagging);
          popupRef.current?.closePopup();
        })
        .catch((err) => {
          error({ title: err.error });
          setErrorMessage({ ...err.message });
          hideLoading();
        });
    }
  };

  const handleAdd = () => {
    setSubmited(false);
    setFormData({
      employeeCode: null,
      roleId: null,
    });
    setErrorMessage({});
    setMode("add");
    //getDropdown
    popupRef.current?.openPopup();
  };

  const handleEdit = (data: IEmployee) => {
    setSubmited(false);
    setEditTarget(data);
    setFormData({
      employeeCode: data.employeeCode,
      roleId: data.roleId,
    });
    setErrorMessage({});
    setMode("edit");

    popupRef.current?.openPopup();
  };

  const handleDelete = (data: IEmployee) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        EmployeeService.deleteEmployee(data.employeeRoleId)
          .then(() => {
            handleSearch(pagging);
            success({ title: "ลบข้อมูลสำเร็จ" });
            hideLoading();
          })
          .catch((err) => {
            error({ title: err.error });
            hideLoading();
          });
      },
      onClose: () => { },
    });
  };

  //search method
  const handleSearchChange = (key: keyof ISearchData, value: any) => {
    setSearch((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearchClear = () => {
    setSearch({
      employeeCode: undefined,
      roleId: undefined,
    });
    const p = { ...pagging, page: 1 };
    setPagging(p);
    handleGetData(p);
  };

  return (
    <>
      <div className="flex">
        <div className="w-full flex gap-4">
          <BaseForm label="รหัสพนักงาน">
            <InputText
              placeholder="รหัสพนักงาน"
              value={search.employeeCode ?? undefined}
              maxLength={10}
              onChange={(e) => handleSearchChange("employeeCode", e)}
            />
          </BaseForm>

          <BaseForm label="บทบาท">
            <Dropdown
              data={roleDropdown}
              value={search.roleId ?? undefined}
              onChange={(val, role) => {
                if (role) {
                  handleSearchChange("roleId", role.roleId);
                } else {
                  handleSearchChange("roleId", undefined);
                }
              }}
              labelKey="roleName"
              valueKey="roleId"
              placeholder="บทบาท"
              onClear={() => handleSearchChange("roleId", undefined)}
            />
          </BaseForm>
        </div>
      </div>

      <BaseForm>
        <div className="flex justify-end gap-4">
          <div className="w-[140px] h-[40px]">
            <Button
              text="ล้างการค้นหา"
              outline
              iconSrc={"/icons/cross.svg"}
              onClick={handleSearchClear}
              iconSize={13}
            />
          </div>

          <div className="w-[120px] h-[40px]">
            <Button
              text="ค้นหา"
              onClick={() => {
                const p = pagging;
                p.page = 1;
                p.sortBy = undefined;
                p.order = undefined;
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
        ref={popupRef}
        onClose={() => {
          handleChange("employeeCode", "");
          handleChange("roleId", null);
        }}
      >
        <div className="w-full">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสพนักงาน" required>
                <InputText
                  placeholder="รหัสพนักงาน"
                  value={formData.employeeCode ?? undefined}
                  maxLength={10}
                  disabled={mode === "edit"}
                  onChange={(e) => handleChange("employeeCode", e)}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.employeeCode}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="บทบาท" required>
                <Dropdown
                  data={roleDropdown}
                  value={formData.roleId ?? undefined}
                  onChange={(val, role) => {
                    if (role) {
                      handleChange("roleId", role.roleId);
                    } else {
                      handleChange("roleId", null);
                    }
                  }}
                  labelKey="roleName"
                  valueKey="roleId"
                  placeholder="บทบาท"
                  onClear={() => handleChange("roleId", null)}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>
          </div>

          <div className="flex mt-6 space-x-4 mx-8 mb-4">
            <div className="ml-auto flex space-x-4">
              <Button
                text="ยกเลิก"
                bgColor={`${COLORS.BLACK[500]}`}
                textColor="white"
                className="p-[12px] text-[16px]"
                onClick={() => {
                  popupRef.current?.closePopup();
                  handleChange("employeeCode", "");
                  handleChange("roleId", null);
                }}
              />
              <Button
                text="บันทึก"
                className="p-[12px] text-[16px]"
                onClick={handleSave}
              />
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
        addFunction={handleAdd}
        editMode="function"
        editFunction={handleEdit}
        deleteMode="function"
        deleteFunction={handleDelete}
        data={employeeData}
        columns={[
          {
            header: "รหัสพนักงาน",
            key: "employeeCode",
            class: "whitespace-nowrap",
            sort: true,
          },
          {
            header: "บทบาท",
            key: "roleName",
            class: "whitespace-nowrap",
          },
        ]}
        onPageChange={(newPage) => {
          const p = pagging;
          p.page = newPage;
          handleSearch(p);
        }}
        onSizeChange={(newSize) => {
          const p = pagging;
          p.page = 1;
          p.size = newSize;
          handleSearch(p);
        }}
        onSort={(sortKey, sortMode) => {
          handleSearch({
            ...pagging,
            sortBy: sortMode ? sortKey : undefined,
            order: sortMode,
          });
        }}
        totalItem={totalItem}
        totalPage={totalPage}
        page={pagging.page}
        itemsPerPage={pagging.size}
      />
    </>
  );
};
