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
    ICustomerJuristicTypeMapping,
    ICustomerJuristicTypeMappingPayload,
    IJuristicType,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";
import Dropdown from "../../../component/ui/dropdown.component";
import TruncatedTextWithTooltip from "../../../component/ui/truncate.component";

interface IFormData {
    juristicTypeId: number;
    cbsCustomerTypeId: number;
    prefix: string;
    suffix: string;
}

interface IErrorMessage {
    juristicTypeId?: string;
    cbsCustomerTypeId?: string;
    prefix?: string;
    suffix?: string;
}

interface ISearchData {
    cbsCustomerName?: string;
    juristicName?: string;
}

export const CustomerJuristicMapping: React.FC = () => {
    //form
    const [formData, setFormData] = useState<IFormData>({
        juristicTypeId: 0,
        cbsCustomerTypeId: 0,
        prefix: "",
        suffix: "",
    });
    const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

    const [submit, setSubmit] = useState<boolean>(false);
    const [mode, setMode] = useState<"add" | "edit">("add");
    const [editTarget, setEditTarget] = useState<ICustomerJuristicTypeMapping>({
        customerJuristicTypeMappingId: 0,
        juristicTypeId: 0,
        cbsCustomerTypeId: 0,
        prefix: "",
        suffix: "",
        isDelete: false,
        createBy: 0,
        createDate: "",
        updateBy: 0,
        updateDate: "",
        juristicName: "",
        cbsCustomerName: ""
    });

    const [cbsList, setCbsList] = useState<ICbsCustomerType[]>([]);
    const [juristicTypeList, setJuristicTypeList] = useState<IJuristicType[]>([]);

    const [searchText, setSearchText] = useState<ISearchData>({});
    const [currentSearchText, setCurrentSearchText] = useState<ISearchData>({});

    const [customerJuristicTypeMappingData, setCustomerJuristicTypeMappingData] = useState<ICustomerJuristicTypeMapping[]>([]);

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
        MasterService.postGetSomeCustomerJuristicTypeMapping(pagging)
            .then((res) => {
                setTotalPage(res.total_pages);
                setTotalItem(res.total);
                setCustomerJuristicTypeMappingData(res.data);
                hideLoading();
            })
            .catch((err) => {
                hideLoading();
            })
            .finally(() => { });
    };

    const handleGetCbs = () => {
        MasterService.getCbsCustomerTypeMaster()

            .then((res) => {
                setCbsList(res);
            })
            .catch((err) => {
                error({ title: err.error })
            });
    };

    const handleGetDbd = () => {
        MasterService.getJuristicTypeMaster()
            .then((res) => {
                setJuristicTypeList(res);
            })
            .catch((err) => {
                error({ title: err.error })
            });
    };

    const handleAdd = () => {
        setSubmit(false);
        setMode("add");
        setFormData({
            juristicTypeId: 0,
            cbsCustomerTypeId: 0,
            prefix: "",
            suffix: "",
        });
        setErrorMessage({})
        popupRef.current?.openPopup();
    };

    const handleEdit = (data: ICustomerJuristicTypeMapping) => {
        setSubmit(false);
        setMode("edit");
        setEditTarget(data);
        setFormData({
            juristicTypeId: data.juristicTypeId,
            cbsCustomerTypeId: data.cbsCustomerTypeId,
            prefix: data.prefix,
            suffix: data.suffix,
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

        if (!formData.juristicTypeId || !formData.cbsCustomerTypeId) {
            return;
        }
        const payload: ICustomerJuristicTypeMappingPayload = {
            customerJuristicTypeMappingId: 0,
            juristicTypeId: 0,
            cbsCustomerTypeId: 0,
            prefix: "",
            suffix: "",
        };

        showLoading();
        if (mode === "add") {
            payload.juristicTypeId = formData.juristicTypeId;
            payload.cbsCustomerTypeId = formData.cbsCustomerTypeId;
            payload.prefix = formData.prefix;
            payload.suffix = formData.suffix;

            MasterService.postCustomerJuristicTypeMapping(payload)
                .then(() => {
                    success({ title: "เพิ่มข้อมูลสำเร็จ" });
                    popupRef.current?.closePopup();
                    handleGetData(pagging);
                    hideLoading();
                })
                .catch((err) => {
                    error({ title: err.error });
                    setErrorMessage({...err.message})
                    hideLoading();
                })
                .finally(() => { });
        } else {
            payload.customerJuristicTypeMappingId = editTarget.customerJuristicTypeMappingId;
            payload.juristicTypeId = formData.juristicTypeId;
            payload.cbsCustomerTypeId = formData.cbsCustomerTypeId;
            payload.prefix = formData.prefix;
            payload.suffix = formData.suffix;

            MasterService.putCustomerJuristicTypeMapping(payload)
                .then(() => {
                    success({ title: "แก้ไขข้อมูลสำเร็จ" });
                    popupRef.current?.closePopup();
                    handleGetData(pagging);
                    hideLoading();
                })
                .catch((err) => {
                    error({ title: err.error });
                    setErrorMessage({...err.message})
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
                MasterService.deleteCustomerJuristicTypeMappingById(id)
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

    const handleSearch = (pagging: IPaggingSearch, searchText?: ISearchData) => {
        setPagging(pagging);
        if (searchText) setCurrentSearchText(searchText);
        handleGetData({ ...pagging, filter: searchText ? searchText : currentSearchText });
    };

    const handleSearchClear = () => {
        setSearchText({
            cbsCustomerName: undefined,
            juristicName: undefined,
        });
    };

    console.log("customerJuristicTypeMappingData :", customerJuristicTypeMappingData);

    return (
        <>
            <div className="flex   ">
                <div className="w-full flex gap-4">
                    <BaseForm label="ประเภทลูกค้า (CBS)">
                        <Dropdown
                            data={cbsList}
                            value={searchText.cbsCustomerName ?? undefined}
                            onChange={(val, data) => {
                                if (data) {
                                    setSearchText((prev) => ({ ...prev, cbsCustomerName: data.customerTypeCode + "-" + data.customerTypeName }));
                                } else {
                                    setSearchText((prev) => ({ ...prev, cbsCustomerName: undefined }));
                                }
                            }}
                            labelKey="customerTypeName"
                            valueKey="cbsCustomerTypeId"
                            placeholder="ประเภทลูกค้า (CBS)"
                            onClear={() => setSearchText((prev) => ({ ...prev, cbsCustomerName: undefined }))}
                            onOpen={() => {
                                handleGetCbs();
                            }}
                            render={(data, index) => {
                                return (
                                    <div>
                                        {data.customerTypeCode}-{data.customerTypeName}
                                    </div>
                                )
                            }}
                        />
                    </BaseForm>

                    <BaseForm label="ประเภทนิติบุคคล (DBD)">
                        <Dropdown
                            data={juristicTypeList}
                            value={searchText.juristicName ?? undefined}
                            onChange={(val, data) => {
                                if (data) {
                                    setSearchText((prev) => ({ ...prev, juristicName: data.dbdJuristicTypeCode + "-" + data.dbdJuristicTypeName }));
                                } else {
                                    setSearchText((prev) => ({ ...prev, juristicName: undefined }));
                                }
                            }}
                            labelKey="dbdJuristicTypeName"
                            valueKey="juristicTypeId"
                            placeholder="ประเภทนิติบุคคล (DBD)"
                            onClear={() => setSearchText((prev) => ({ ...prev, juristicName: undefined }))}
                            onOpen={() => {
                                handleGetDbd();
                            }}
                            render={(data, index) => {
                                return (
                                    <div>
                                        {data.dbdJuristicTypeCode}-{data.dbdJuristicTypeName}
                                    </div>
                                )
                            }}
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
                                handleSearch(pagging, searchText);
                            }}
                        />
                    </div>
                </div>
            </BaseForm>

            <PopupDialog
                header={
                    mode === "add" ? "เพิ่มประเภทนิติบุคคล" : "แก้ไขประเภทนิติบุคคล"
                }
                ref={popupRef}
                onClose={() => { }}
            >
                <div className="w-full">
                    <div className="flex gap-4 mx-8 flex-wrap">
                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="ประเภทลูกค้า (CBS)" required={true}>
                                <Dropdown
                                    data={cbsList}
                                    value={formData.cbsCustomerTypeId ?? undefined}
                                    onChange={(val, data) => {
                                        if (data) {
                                            handleChange("cbsCustomerTypeId", data.cbsCustomerTypeId);
                                        } else {
                                            handleChange("cbsCustomerTypeId", undefined);
                                        }
                                    }}
                                    labelKey="customerTypeName"
                                    valueKey="cbsCustomerTypeId"
                                    placeholder="ประเภทลูกค้า (CBS)"
                                    onClear={() => handleChange("cbsCustomerTypeId", undefined)}
                                    required
                                    submited={submit}
                                    render={(data, index) => {
                                        return (
                                            <div>
                                                {data.customerTypeCode}-{data.customerTypeName}
                                            </div>
                                        )
                                    }}
                                    onOpen={() => {
                                        handleGetCbs();
                                    }}
                                    forceErrorMessage={errorMessage.cbsCustomerTypeId}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="ประเภทนิติบุคคล (DBD)" required={true}>
                                <Dropdown
                                    data={juristicTypeList}
                                    value={formData.juristicTypeId ?? undefined}
                                    onChange={(val, data) => {
                                        if (data) {
                                            handleChange("juristicTypeId", data.juristicTypeId);
                                        } else {
                                            handleChange("juristicTypeId", undefined);
                                        }
                                    }}
                                    labelKey="dbdJuristicTypeName"
                                    valueKey="juristicTypeId"
                                    placeholder="ประเภทนิติบุคคล (DBD)"
                                    onClear={() => handleChange("juristicTypeId", undefined)}
                                    required
                                    submited={submit}
                                    render={(data, index) => {
                                        return (
                                            <div>
                                                {data.dbdJuristicTypeCode}-{data.dbdJuristicTypeName}
                                            </div>
                                        )
                                    }}
                                    onOpen={() => {
                                        handleGetDbd();
                                    }}
                                />
                            </BaseForm>
                        </div>
                    </div>
                    <div className="flex gap-4 mx-8 flex-wrap">
                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="คำนำหน้า">
                                <InputText
                                    placeholder="คำนำหน้า"
                                    value={formData.prefix}
                                    onChange={(val: string) => {
                                        handleChange("prefix", val);
                                    }}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="คำต่อท้าย">
                                <InputText
                                    placeholder="คำต่อท้าย"
                                    value={formData.suffix}
                                    maxLength={50}
                                    onChange={(val: string) => {
                                        handleChange("suffix", val);
                                    }}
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
                                    handleChange("prefix", "");
                                    handleChange("suffix", "");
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
                deleteFunction={(data: ICustomerJuristicTypeMapping, index) => {
                    handleDelete(data.customerJuristicTypeMappingId);
                }}
                data={customerJuristicTypeMappingData}
                columns={[
                    {
                        header: "ประเภทนิติบุคคล (CBS)",
                        key: "cbsCustomerTypeCode",
                        class: "whitespace-nowrap",
                        render: (data: ICustomerJuristicTypeMapping) => {
                            return (
                                <TruncatedTextWithTooltip text={data.cbsCustomerName} width={"12rem"} truncate={true} />
                            )
                        },
                    },
                    {
                        header: "ประเภทนิติบุคคล (DBD)",
                        key: "dbdCustomerTypeCode",
                        class: "whitespace-nowrap",
                        render: (data: ICustomerJuristicTypeMapping) => {
                            return (
                                <TruncatedTextWithTooltip text={data.juristicName} width={"12rem"} truncate={true} />
                            )
                        },
                    },
                    {
                        header: "คำนำหน้า",
                        key: "prefix",
                        class: "whitespace-nowrap",
                    },
                    {
                        header: "คำต่อท้าย",
                        key: "suffix",
                        class: "whitespace-nowrap",
                    },
                    {
                        header: "สร้างโดย",
                        key: "createByName",
                        class: "whitespace-nowrap",
                        truncate: true,
                        width: "7rem",
                    },
                    {
                        header: "วันที่สร้าง",
                        key: "createDate",
                        type: "datetime",
                        class: "whitespace-nowrap",
                        truncate: true,
                        width: "8rem",
                    },
                    {
                        header: "แก้ไขโดย",
                        key: "updateByName",
                        class: "whitespace-nowrap",
                        truncate: true,
                        width: "7rem",
                    },
                    {
                        // region วันที่แก้ไขตอนสร้างยังไม่แสดงเป็น - ที่ต้องแก้
                        header: "วันที่แก้ไข",
                        key: "updateDate",
                        type: "datetime",
                        class: "whitespace-nowrap",
                        truncate: true,
                        width: "8rem",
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
