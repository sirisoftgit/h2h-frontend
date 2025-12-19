import { useEffect, useRef, useState } from "react";
import { IEmployeePosition, IEmployeePositionPayload } from "../../../model/employee.model";
import { useLoading } from "../../../component/ui/loading.component";
import { IPaggingSearch } from "../../../model/common.model";
import { useToast } from "../../../component/ui/toastnotify.component";
import PopupDialog, { IPopupRef } from "../../../component/ui/popupdialog.component";
import BaseForm from "../../../component/ui/baseform.component";
import { IRoleData } from "../../../model/role.model";
import { Button } from "../../../component/ui/button.component";
import { COLORS } from "../../../const/color.const";
import Dropdown from "../../../component/ui/dropdown.component";
import DataTable from "../../../component/ui/datatable.component";
import EmployeeService from "../../../service/employee.service";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
    employeePositionId: number | null;
    roleId: number | null;
}

export const PosittionRoleList: React.FC = () => {
    //form
    const [formData, setFormData] = useState<IFormData>({
        employeePositionId: null,
        roleId: null,
    });
    const [submited, setSubmited] = useState<boolean>(false)
    const [mode, setMode] = useState<"add" | "edit">("add");
    /*const [editTarget, setEditTarget] = useState<IEmployeePosition>({
        employee: [],
        employeePositionId: 0,
        isDelete: false,
        name: "",
        role: {} as any,
        roleId: 0,
    });*/

    //util
    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    //pagging
    const [pagging, setPagging] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    //<dataName>data
    const [positionData, setPositionData] = useState<IEmployeePosition[]>([]);

    //popup control ref
    const popupRef = useRef<IPopupRef>(null);

    //Dropdown <dataName>Dropdown
    const [positionDropdown, setPositionDropdown] = useState<IEmployeePosition[]>([]);
    const [roleDropdown, setRoleDropdown] = useState<IRoleData[]>([]);

    //init
    useEffect(() => {
        handleGetData(pagging);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    //handle form change by field name
    const handleChange = (key: keyof IFormData, value: any) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        EmployeeService.getEmployeePositionSearch(pagging)
            .then((res) => {
                setTotalPage(res.total_pages);
                setTotalItem(res.total);
                const employeesWithRoleName = res.data.map((emp) => ({
                    ...emp,
                    roleName: emp.role?.roleName || "-",
                }));
                setPositionData(employeesWithRoleName);
                hideLoading()
            })
            .catch((err) => {
                error({ title: err.error })
                hideLoading()
            })
    };

    const handleSearch = (pagging: IPaggingSearch) => {
        handleGetData(pagging)
    }

    const handleSave = () => {
        setSubmited(true)
        //validate start
        if (!formData.employeePositionId) {
            return;
        }

        if (!formData.roleId) {
            return;
        }
        //validate end

        const payload: IEmployeePositionPayload = {
            employeePositionId: formData.employeePositionId,
            roleId: formData.roleId
        }
        showLoading()
        if (mode === "add") {
            EmployeeService.postEmployeePosition(payload).then(() => {
                success({ title: "เพิ่มข้อมูลสำเร็จ" })
                hideLoading()
                handleSearch(pagging);
                popupRef.current?.closePopup();
            }).catch(err => {
                error({ title: err.error })
                hideLoading()
            })
        }
        else {
            EmployeeService.putEmployeePosition(payload).then(() => {
                success({ title: "แก้ไขข้อมูลสำเร็จ" })
                hideLoading()
                handleSearch(pagging);
                popupRef.current?.closePopup();
            }).catch(err => {
                error({ title: err.error })
                hideLoading()
            })
        }
    }

    const handleAdd = () => {
        setSubmited(false)
        setFormData({
            employeePositionId: null,
            roleId: null,
        })
        setMode("add");
        //getDropdown
        showLoading()
        EmployeeService.getEmployeePositionCreateDropdown().then((res) => {
            setPositionDropdown(res.employeePosition)
            setRoleDropdown(res.role)
            hideLoading();
        }).catch((err) => {
            error({ title: err.error })
            hideLoading();
        }).finally(() => {
            popupRef.current?.openPopup();
        })
    }

    const handleEdit = (data: IEmployeePosition) => {
        //setEditTarget(data)
        setSubmited(false)
        setFormData({
            employeePositionId: data.employeePositionId,
            roleId: data.roleId,
        })
        setMode("edit");
        //getDropdown
        showLoading()
        EmployeeService.getEmployeePositionEditDropdown(data.employeePositionId).then((res) => {
            setPositionDropdown([res.employeePosition])
            setRoleDropdown(res.role)
            hideLoading();
        }).catch((err) => {
            error({ title: err.error })
            hideLoading();
        }).finally(() => {
            popupRef.current?.openPopup();
        })
    }

    const handleDelete = (data: IEmployeePosition) => {
        openConfirmDialog({
            title: "ยืนยันการลบข้อมูล",
            message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
            onConfirm: () => {
                showLoading();
                EmployeeService.deleteEmployeePosition(data.employeePositionId)
                    .then(() => {
                        handleSearch(pagging)
                        success({ title: "ลบข้อมูลสำเร็จ" })
                        hideLoading()
                    })
                    .catch((err) => {
                        error({ title: err.error })
                        hideLoading();
                    })
            },
            onClose: () => { }
        })
    }

    return (
        <>
            <PopupDialog
                header={mode === "add" ? "เพิ่มตำแหน่ง" : "แก้ไขตำแหน่ง"}
                ref={popupRef}
                onClose={() => {
                    handleChange("employeePositionId", null);
                    handleChange("roleId", null);
                }}
            >
                <div className="w-full">
                    <div className="flex gap-4 mx-8">
                        <div className="w-full">
                            <BaseForm label="ตำแหน่ง" required={true}>
                                <Dropdown
                                    data={positionDropdown}
                                    value={formData.employeePositionId ?? undefined}
                                    onChange={(val, position) => {
                                        if (position) { handleChange("employeePositionId", position.employeePositionId) }
                                        else { handleChange("employeePositionId", null) }
                                    }
                                    }
                                    labelKey="name"
                                    valueKey="employeePositionId"
                                    placeholder="ตำแหน่ง"
                                    disabled={mode === "edit"}
                                    onClear={() => {
                                        handleChange("employeePositionId", null)
                                    }}
                                    required
                                    submited={submited}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-full">
                            <BaseForm label="บทบาท" required={true}>
                                <Dropdown
                                    data={roleDropdown}
                                    value={formData.roleId ?? undefined}
                                    onChange={(val, role) => {
                                        if (role) { handleChange("roleId", role.roleId) }
                                        else { handleChange("roleId", undefined) }
                                    }
                                    }
                                    labelKey="roleName"
                                    valueKey="roleId"
                                    placeholder="บทบาท"
                                    onClear={() => {
                                        handleChange("roleId", null)
                                    }}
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
                                }}
                            />
                            <Button text="บันทึก" className="p-[12px] text-[16px]" onClick={() => handleSave()} />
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
                addFunction={handleAdd}
                editMode="function"
                editFunction={handleEdit}
                deleteMode="function"
                deleteFunction={handleDelete}
                data={positionData}
                columns={[
                    { header: "ตำแหน่ง", key: "name", class: "whitespace-nowrap", sort: true, },
                    { header: "บทบาท", key: "roleName", class: "whitespace-nowrap" },
                ]}
                onPageChange={(newPage) => {
                    const p = pagging;
                    p.page = newPage;
                    setPagging({ ...pagging, page: newPage });
                    handleSearch(p);
                }}
                onSizeChange={(newSize) => {
                    const p = pagging;
                    p.page = 1;
                    p.size = newSize;
                    setPagging({ ...pagging, page: 1, size: newSize });
                    handleSearch(p);
                }}
                onSort={(sortKey, sortMode) => {
                    setPagging({
                        ...pagging,
                        sortBy: sortMode ? sortKey : undefined,
                        order: sortMode
                    })
                    handleSearch({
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
        </>
    )
}