import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
    IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
    ICbsCustomerType,
    ICbsCustomerTypePayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
    customerTypeCode: string;
    customerTypeName: string;
}

interface IErrorMessage {
    customerTypeCode?: string;
    customerTypeName?: string;
}

export const CbsCustomerType: React.FC = () => {
    //form
    const [formData, setFormData] = useState<IFormData>({
        customerTypeCode: "",
        customerTypeName: "",
    });
    const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

    const [submit, setSubmit] = useState<boolean>(false);
    const [mode, setMode] = useState<"add" | "edit">("add");
    const [editTarget, setEditTarget] = useState<ICbsCustomerType>({
        cbsCustomerTypeId: 0,
        customerTypeCode: "",
        customerTypeName: "",
        cbsCustomerName: "",
        isActive: false,
        isDelete: false,
        createBy: 0,
        createDate: "",
        updateBy: 0,
        updateDate: "",
    });

    const [cbsCustomerTypeData, setCbsCustomerTypeData] = useState<ICbsCustomerType[]>([]);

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
        MasterService.postGetSomeCbsCustomerTypeMaster(pagging)
            .then((res) => {
                setTotalPage(res.total_pages);
                setTotalItem(res.total);
                setCbsCustomerTypeData(res.data);
                hideLoading();
            })
            .catch((err) => {
                hideLoading();
            })
            .finally(() => { });
    };

    const handleAdd = () => {
        setSubmit(false);
        setMode("add");
        setFormData({
            customerTypeCode: "",
            customerTypeName: "",
        });
        setErrorMessage({})
        popupRef.current?.openPopup();
    };

    const handleEdit = (data: ICbsCustomerType) => {
        setSubmit(false);
        setMode("edit");
        setEditTarget(data);
        setFormData({
            customerTypeCode: data.customerTypeCode,
            customerTypeName: data.customerTypeName,
        });
        setErrorMessage({})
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

        if (!formData.customerTypeCode || !formData.customerTypeName) {
            return;
        }
        const payload: ICbsCustomerTypePayload = {
            cbsCustomerTypeId: 0,
            customerTypeCode: "",
            customerTypeName: "",
            isActive: false,
        };

        showLoading();
        if (mode === "add") {
            payload.customerTypeCode = formData.customerTypeCode;
            payload.customerTypeName = formData.customerTypeName;

            MasterService.postCbsCustomerTypeMaster(payload)
                .then(() => {
                    success({ title: "เพิ่มข้อมูลสำเร็จ" });
                    popupRef.current?.closePopup();
                    setPagging({ ...pagging, page: 1 });
                    handleGetData({ ...pagging, page: 1 });
                    hideLoading();
                })
                .catch((err) => {
                    error({ title: err.error });
                    setErrorMessage({ ...err.message })
                    hideLoading();
                })
                .finally(() => { });
        } else {
            payload.cbsCustomerTypeId = editTarget.cbsCustomerTypeId;
            payload.customerTypeCode = formData.customerTypeCode;
            payload.customerTypeName = formData.customerTypeName;

            MasterService.putCbsCustomerTypeMaster(payload)
                .then(() => {
                    success({ title: "แก้ไขข้อมูลสำเร็จ" });
                    popupRef.current?.closePopup();
                    setPagging({ ...pagging, page: 1 });
                    handleGetData({ ...pagging, page: 1 });
                    hideLoading();
                })
                .catch((err) => {
                    error({ title: err.error });
                    setErrorMessage({ ...err.message })
                    hideLoading();
                })
                .finally(() => { });
        }
    };

    const handleDelete = (id: any) => {
        openConfirmDialog({
            title: "ยืนยันการลบข้อมูล",
            message: "ต้องการลบข้อมูลใช่หรือไม่ ?",
            onConfirm: () => {
                showLoading();
                MasterService.deleteCbsCustomerTypeMasterById(id)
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

        setPagging({ ...p });

        showLoading();
        MasterService.postGetSomeCbsCustomerTypeMaster({
            ...p,
        })
            .then((res) => {
                setCbsCustomerTypeData(res.data);
                hideLoading();
            })
            .catch((err) => {
                error({ title: err.error });
                hideLoading();
            });
    };

    return (
        <>
            <PopupDialog
                header={
                    mode === "add" ? "เพิ่มประเภทนิติบุคคล (CBS)" : "แก้ไขประเภทนิติบุคคล (CBS)"
                }
                ref={popupRef}
                onClose={() => { }}
            >
                <div className="w-full">
                    <div className="flex gap-4 mx-8 flex-wrap">
                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="รหัสประเภทลูกค้า" required={true}>
                                <InputText
                                    placeholder="รหัสประเภทลูกค้า"
                                    value={formData.customerTypeCode}
                                    maxLength={3}
                                    onChange={(val: string) => {
                                        handleChange("customerTypeCode", val);
                                    }}
                                    required
                                    submited={submit}
                                    forceErrorMessage={errorMessage.customerTypeCode}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="ประเภทลูกค้า" required={true}>
                                <InputText
                                    placeholder="ประเภทลูกค้า"
                                    value={formData.customerTypeName}
                                    maxLength={50}
                                    onChange={(val: string) => {
                                        handleChange("customerTypeName", val);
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
                                    handleChange("customerTypeCode", "");
                                    handleChange("customerTypeName", "");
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
                header="รายการประเภทนิติบุคคล"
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
                deleteFunction={(data: ICbsCustomerType, index) => {
                    handleDelete(data.cbsCustomerTypeId);
                }}
                data={cbsCustomerTypeData}
                columns={[
                    {
                        header: "รหัสประเภทลูกค้า",
                        key: "customerTypeCode",
                        class: "whitespace-nowrap",
                        truncate: true,
                    },
                    {
                        header: "ประเภทลูกค้า",
                        key: "customerTypeName",
                        class: "whitespace-nowrap",
                        truncate: true,
                        width: "16rem",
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
                        truncate: true,
                        width: "10rem",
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
                        truncate: true,
                        width: "10rem",
                    },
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
                    handleGetData(p);
                    handleSearch(p);
                }}
                onSort={(sortKey, sortMode) => {
                    setPagging({
                        ...pagging,
                        sortBy: sortMode ? sortKey : undefined,
                        order: sortMode,
                    });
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
