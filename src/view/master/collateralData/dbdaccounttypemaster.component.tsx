import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
    IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
    IDbdAccountType,
    IDbdAccountTypePayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
    dbdAccountTypeCode: string;
    dbdAccountTypeName: string;
}

interface IErrorMessage {
    dbdAccountTypeCode?: string;
    dbdAccountTypeName?: string;
}

export const DbdAccountTypeMaster: React.FC = () => {
    //form
    const [formData, setFormData] = useState<IFormData>({
        dbdAccountTypeCode: "",
        dbdAccountTypeName: "",
    });
    const [submit, setSubmit] = useState<boolean>(false);
    const [mode, setMode] = useState<"add" | "edit">("add");
    const [editTarget, setEditTarget] = useState<IDbdAccountType>({
        dbdAccountTypeId: 0,
        dbdAccountTypeCode: "",
        dbdAccountTypeName: "",
        DbdAccountName: "",
        isDelete: false,
        createBy: 0,
        createDate: "",
        updateBy: 0,
        updateDate: "",
    });

    const [DbdAccountTypeData, setDbdAccountTypeData] = useState<IDbdAccountType[]>([]);

    const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    const [pagging, setPagging] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });

    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    //popup control ref
    const popupRef = useRef<IPopupRef>(null);

    useEffect(() => {
        handleGetData(pagging);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        MasterService.postGetSomeDbdAccountTypeMaster(pagging)
            .then((res) => {
                setTotalPage(res.total_pages);
                setTotalItem(res.total);
                setDbdAccountTypeData(res.data);
                hideLoading();
            })
            .catch((err) => {
                hideLoading();
            })
            .finally(() => { });
    };

    const handleAdd = () => {
        setSubmit(false);
        setErrorMessage({})
        setMode("add");
        setFormData({
            dbdAccountTypeCode: "",
            dbdAccountTypeName: "",
        });
        popupRef.current?.openPopup();
    };

    const handleEdit = (data: IDbdAccountType) => {
        setSubmit(false);
        setErrorMessage({})
        setMode("edit");
        setEditTarget(data);
        setFormData({
            dbdAccountTypeCode: data.dbdAccountTypeCode,
            dbdAccountTypeName: data.dbdAccountTypeName,
        });
        popupRef.current?.openPopup();
    };

    const handleChange = (key: keyof IFormData, value: any) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
        if (errorMessage[key]) {
            setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
        }
    };

    const handleSave = () => {
        setSubmit(true);

        if (!formData.dbdAccountTypeCode || !formData.dbdAccountTypeName) {
            return;
        }
        const payload: IDbdAccountTypePayload = {
            dbdAccountTypeId: 0,
            dbdAccountTypeCode: "",
            dbdAccountTypeName: "",
        };

        showLoading();
        if (mode === "add") {
            payload.dbdAccountTypeCode = formData.dbdAccountTypeCode;
            payload.dbdAccountTypeName = formData.dbdAccountTypeName;

            MasterService.postDbdAccountTypeMaster(payload)
                .then(() => {
                    success({ title: "เพิ่มข้อมูลสำเร็จ" });
                    popupRef.current?.closePopup();
                    setPagging({ ...pagging, page: 1 });
                    handleGetData(pagging);
                    hideLoading();
                })
                .catch((err) => {
                    if (err.status !== 409) {
                        error({ title: err.error })
                    }
                    setErrorMessage({ ...err.message })
                    hideLoading();
                })
                .finally(() => { });
        } else {
            payload.dbdAccountTypeId = editTarget.dbdAccountTypeId;
            payload.dbdAccountTypeCode = formData.dbdAccountTypeCode;
            payload.dbdAccountTypeName = formData.dbdAccountTypeName;

            MasterService.putDbdAccountTypeMaster(payload)
                .then(() => {
                    success({ title: "บันทึกข้อมูลสำเร็จ" });
                    popupRef.current?.closePopup();
                    setPagging({ ...pagging, page: 1 });
                    handleGetData(pagging);
                    hideLoading();
                })
                .catch((err) => {
                    if (err.status !== 409) {
                        error({ title: err.error })
                    }
                    setErrorMessage({ ...err.message })
                    hideLoading();
                })
                .finally(() => { });
        }
    };

    const handleDelete = (id: any) => {
        openConfirmDialog({
            title: "ยืนยันการลบข้อมูล",
            message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
            onConfirm: () => {
                showLoading();
                MasterService.deleteDbdAccountTypeMasterById(id)
                    .then(() => {
                        success({ title: "ลบข้อมูลสำเร็จ" });
                        handleGetData(pagging);
                        hideLoading();
                    })
                    .catch((err) => {
                        error({ title: err.error });
                        hideLoading();
                    })
                    .finally(() => { });
            },
            onClose: () => { },
        });
    };

    const handleSearch = (p: IPaggingSearch) => {
        setPagging(p);
        handleGetData(p);
    };

    return (
        <>
            <PopupDialog
                header={
                    mode === "add" ? "เพิ่มประเภทบัญชีเงินฝาก (DBD)" : "แก้ไขประเภทบัญชีเงินฝาก (DBD)"
                }
                ref={popupRef}
                onClose={() => {
                    handleChange("dbdAccountTypeCode", "");
                    handleChange("dbdAccountTypeName", "");
                }}
            >
                <div className="w-full">
                    <div className="flex gap-4 mx-8 flex-wrap">
                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="รหัสประเภทบัญชีเงินฝาก" required={true}>
                                <InputText
                                    placeholder="รหัสประเภทบัญชีเงินฝาก"
                                    value={formData.dbdAccountTypeCode}
                                    maxLength={1}
                                    onChange={(val: string) => {
                                        handleChange("dbdAccountTypeCode", val);
                                    }}
                                    required
                                    submited={submit}
                                    forceErrorMessage={errorMessage.dbdAccountTypeCode}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="ประเภทบัญชีเงินฝาก" required={true}>
                                <InputText
                                    placeholder="ประเภทบัญชีเงินฝาก"
                                    value={formData.dbdAccountTypeName}
                                    maxLength={50}
                                    onChange={(val: string) => {
                                        handleChange("dbdAccountTypeName", val);
                                    }}
                                    required
                                    submited={submit}
                                />
                            </BaseForm>
                        </div>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                        <div className="ml-auto flex space-x-4">
                            <Button
                                text="ยกเลิก"
                                className="p-[12px] w-[100px] h-[40px] text-[16px]"
                                bgColor={`${COLORS.BLACK[500]}`}
                                textColor="white"
                                onClick={() => {
                                    popupRef.current?.closePopup();
                                    handleChange("dbdAccountTypeCode", "");
                                    handleChange("dbdAccountTypeName", "");
                                }}
                            />
                            <Button
                                text="บันทึก"
                                className="p-[12px] w-[100px] h-[40px] text-[16px]"
                                onClick={() => {
                                    handleSave();
                                }}
                            />
                        </div>
                    </div>
                </div>
            </PopupDialog>

            <DataTable
                header="รายการประเภทบัญชีเงินฝาก"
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
                deleteFunction={(data: IDbdAccountType, index) => {
                    handleDelete(data.dbdAccountTypeId);
                }}
                data={DbdAccountTypeData}
                columns={[
                    {
                        header: "รหัสประเภทบัญชีเงินฝาก",
                        key: "dbdAccountTypeCode",
                        class: "whitespace-nowrap",
                        truncate: true,
                    },
                    {
                        header: "ประเภทบัญชีเงินฝาก",
                        key: "dbdAccountTypeName",
                        class: "whitespace-nowrap",
                        truncate: true,
                    },
                    {
                        header: "สร้างโดย",
                        key: "createByName",
                        class: "whitespace-nowrap",
                        truncate: true,
                    },
                    {
                        header: "วันที่สร้าง",
                        key: "createDate",
                        type: "datetime",
                        class: "whitespace-nowrap",
                        truncate: false,
                    },
                    {
                        header: "แก้ไขโดย",
                        key: "updateByName",
                        class: "whitespace-nowrap",
                        truncate: true,
                    },
                    {
                        // region วันที่แก้ไขตอนสร้างยังไม่แสดงเป็น - ที่ต้องแก้
                        header: "วันที่แก้ไข",
                        key: "updateDate",
                        type: "datetime",
                        class: "whitespace-nowrap",
                        truncate: false,
                    },
                ]}
                onPageChange={(newPage) => {
                    const p = { ...pagging, page: newPage };
                    setPagging(p);
                    handleSearch(p);
                }}
                onSizeChange={(newSize) => {
                    const p = { ...pagging, page: 1, size: newSize };
                    setPagging(p);
                    handleSearch(p);
                }}
                onSort={(sortKey, sortMode) => {
                    const p = {
                        ...pagging,
                        sortBy: sortMode ? String(sortKey) : undefined,
                        order: sortMode,
                    };
                    handleSearch(p);
                }}
                page={pagging.page}
                itemsPerPage={pagging.size}
                totalItem={totalItem}
                totalPage={totalPage}
            />
        </>
    );
};
