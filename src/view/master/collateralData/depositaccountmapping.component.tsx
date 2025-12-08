import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import PopupDialog, {
    IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import MasterService from "../../../service/master.service";
import DepositAccountService from "../../../service/depositaccount.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";

import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";
import Dropdown from "../../../component/ui/dropdown.component";
import { ICBSAccountTypeList } from "../../../model/master/depositaccounttype.model";
import { IDbdAccountType } from "../../../model/master/masterdata.model";

interface IDepositAccountMapping {
    depositAccountTypeId: number;
    cbsAccountTypeId: number;
    cbsAccountTypeName: string;
    cbsProductTypeId: number;
    cbsProductTypeCode: string;
    cbsProductTypeName: string;
    dbdAccountTypeId: number;
    dbdAccountTypeCode: string;
    dbdAccountTypeName: string;
    createBy: number;
    createByName: string;
    createDate: string;
    updateBy: number;
    updateByName: string;
    updateDate: string;
    isDelete: boolean;
}

interface ICbsProductType {
    depositAccountTypeId: number;
    cbsProductTypeCode: string;
    cbsProductTypeName: string;
    dbdDepositAccountTypeCode: string;
    dbdDepositAccountTypeName: string;
    cbsAccountTypeId: number;
}

interface IFormData {
    cbsAccountTypeId: number;
    cbsProductTypeId: number;
    dbdAccountTypeId: number;
}

interface ISearchData {
    cbsAccountTypeId?: number;
    cbsProductTypeId?: number;
    dbdAccountTypeId?: number;
}

export const DepositAccountMapping: React.FC = () => {
    //form
    const [formData, setFormData] = useState<IFormData>({
        cbsAccountTypeId: 0,
        cbsProductTypeId: 0,
        dbdAccountTypeId: 0,
    });
    const popupRef = useRef<IPopupRef>(null);
    const [submited, setSubmited] = useState<boolean>(false);
    const [mode, setMode] = useState<"add" | "edit">("add");
    const [editTarget, setEditTarget] = useState<IDepositAccountMapping | null>(null);

    const [depositAccountMappingData, setDepositAccountMappingData] = useState<IDepositAccountMapping[]>([]);

    const [cbsAccountSearchDropdown, setCbsAccountSearchDropdown] = useState<ICBSAccountTypeList[]>([]);
    const [cbsProductSearchDropdown, setCbsProductSearchDropdown] = useState<ICbsProductType[]>([]);
    const [dbdAccountSearchDropdown, setDbdAccountSearchDropdown] = useState<IDbdAccountType[]>([]);

    const [cbsAccountFormDropdown, setCbsAccountFormDropdown] = useState<ICBSAccountTypeList[]>([]);
    const [cbsProductFormDropdown, setCbsProductFormDropdown] = useState<ICbsProductType[]>([]);
    const [dbdAccountFormDropdown, setDbdAccountFormDropdown] = useState<IDbdAccountType[]>([]);

    const [search, setSearch] = useState<ISearchData>({});
    const [currentSearch, setCurrentSearch] = useState<ISearchData>({});

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();
    const [pagging, setPagging] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });

    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    useEffect(() => {
        handleGetData(pagging);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        MasterService.postGetSomeDepositAccountTypeMaster(pagging)
            .then((res) => {
                setTotalPage(res.total_pages);
                setTotalItem(res.total);
                setDepositAccountMappingData(res.data as unknown as IDepositAccountMapping[]);
                hideLoading();
            })
            .catch((err) => {
                error({ title: err.error })
                hideLoading();
            });
    };

    const handleChange = (key: keyof IFormData, value: any) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const handleSearchChange = (key: keyof ISearchData, value: any) => {
        setSearch((prev) => ({ ...prev, [key]: value }));
    };

    const handleSearchClear = () => {
        setSearch({
            cbsAccountTypeId: undefined,
            cbsProductTypeId: undefined,
            dbdAccountTypeId: undefined,
        });
        setCbsProductSearchDropdown([]);
        handleGetData({ ...pagging, page: 1, filter: undefined });
    }

    const handleSave = () => {
        setSubmited(true);

        // Validate
        if (!formData.cbsProductTypeId || !formData.dbdAccountTypeId) {
            return;
        }

        const payload = {
            depositAccountTypeId: mode === "edit" && editTarget ? editTarget.depositAccountTypeId : 0,
            cbsProductTypeId: formData.cbsProductTypeId,
            dbdAccountTypeId: formData.dbdAccountTypeId,
        };

        showLoading();
        if (mode === "add") {
            MasterService.postDepositAccountTypeMaster(payload)
                .then(() => {
                    popupRef.current?.closePopup();
                    success({ title: "เพิ่มข้อมูลสำเร็จ" })
                    handleReset()
                    handleSearch({ ...pagging, page: 1 }, {})
                    hideLoading();
                })
                .catch((err) => {
                    error({ title: err.error })
                    hideLoading();
                });
        } else {
            MasterService.putDepositAccountTypeMaster(payload)
                .then(() => {
                    popupRef.current?.closePopup();
                    success({ title: "บันทึกสำเร็จ" });
                    handleReset()
                    handleSearch({ ...pagging, page: 1 }, {})
                    hideLoading();
                })
                .catch((err) => {
                    error({ title: err.error })
                    hideLoading();
                });
        }
    };

    const handleAdd = () => {
        setSubmited(false)
        setFormData({
            cbsAccountTypeId: 0,
            cbsProductTypeId: 0,
            dbdAccountTypeId: 0,
        })
        setCbsProductFormDropdown([]);
        setMode("add");
        popupRef.current?.openPopup();
    }

    const handleEdit = (data: IDepositAccountMapping) => {
        setSubmited(false)
        setEditTarget(data)
        setFormData({
            cbsAccountTypeId: data.cbsAccountTypeId,
            cbsProductTypeId: data.cbsProductTypeId,
            dbdAccountTypeId: data.dbdAccountTypeId,
        })
        setMode("edit");

        if (data.cbsAccountTypeId) {
            DepositAccountService.getCBSAccountTypeEdit(data.cbsAccountTypeId)
                .then((res) => {
                    setCbsProductFormDropdown(res.depositAccountTypeMaster || []);
                })
                .catch(() => {
                    setCbsProductFormDropdown([]);
                });
        }

        popupRef.current?.openPopup();
    }

    const handleDelete = (data: IDepositAccountMapping) => {
        openConfirmDialog({
            title: "ยืนยันการลบข้อมูล",
            message: "ต้องการลบข้อมูลใช่หรือไม่ ?",
            onConfirm: () => {
                showLoading();
                MasterService.deleteDepositAccountTypeMasterById(data.depositAccountTypeId)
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
    };

    const handleSearch = (p: IPaggingSearch, searchData?: ISearchData) => {
        if (searchData) {
            setCurrentSearch(searchData)
        }
        setPagging(p);
        handleGetData({ ...p, filter: searchData ? searchData : currentSearch });
    };

    const handleReset = () => {
        setSearch({})
        setCbsProductSearchDropdown([]);
    }

    const loadCbsAccountSearchDropdown = () => {
        DepositAccountService.postCBSAccountTypeSearch({ page: 1, size: 1000 })
            .then((res) => {
                setCbsAccountSearchDropdown(res.data);
            })
            .catch(() => {
                setCbsAccountSearchDropdown([]);
            });
    };

    const loadCbsProductSearchDropdown = (cbsAccountTypeId: number) => {
        if (!cbsAccountTypeId) {
            setCbsProductSearchDropdown([]);
            return;
        }
        DepositAccountService.getCBSAccountTypeEdit(cbsAccountTypeId)
            .then((res) => {
                setCbsProductSearchDropdown(res.depositAccountTypeMaster || []);
            })
            .catch(() => {
                setCbsProductSearchDropdown([]);
            });
    };

    const loadDbdAccountSearchDropdown = () => {
        MasterService.getDbdAccountTypeMaster()
            .then((res) => {
                setDbdAccountSearchDropdown(res);
            })
            .catch(() => {
                setDbdAccountSearchDropdown([]);
            });
    };

    const loadCbsAccountFormDropdown = () => {
        DepositAccountService.postCBSAccountTypeSearch({ page: 1, size: 1000 })
            .then((res) => {
                setCbsAccountFormDropdown(res.data);
            })
            .catch(() => {
                setCbsAccountFormDropdown([]);
            });
    };

    const loadCbsProductFormDropdown = (cbsAccountTypeId: number) => {
        if (!cbsAccountTypeId) {
            setCbsProductFormDropdown([]);
            return;
        }
        DepositAccountService.getCBSAccountTypeEdit(cbsAccountTypeId)
            .then((res) => {
                setCbsProductFormDropdown(res.depositAccountTypeMaster || []);
            })
            .catch(() => {
                setCbsProductFormDropdown([]);
            });
    };

    const loadDbdAccountFormDropdown = () => {
        MasterService.getDbdAccountTypeMaster()
            .then((res) => {
                setDbdAccountFormDropdown(res);
            })
            .catch(() => {
                setDbdAccountFormDropdown([]);
            });
    };

    return (
        <>
            <div className="flex flex-wrap gap-4">
                <div className="w-[calc(50%-8px)]">
                    <BaseForm label="ประเภทบัญชี (CBS)">
                        <Dropdown
                            data={cbsAccountSearchDropdown}
                            value={search.cbsAccountTypeId ?? undefined}
                            onChange={(val, data) => {
                                if (data) {
                                    handleSearchChange("cbsAccountTypeId", data.cbsAccountTypeId);
                                    // Clear CBS Product when CBS Account changes
                                    if (data.cbsAccountTypeId !== search.cbsAccountTypeId) {
                                        handleSearchChange("cbsProductTypeId", undefined);
                                        loadCbsProductSearchDropdown(data.cbsAccountTypeId);
                                    }
                                } else {
                                    handleSearchChange("cbsAccountTypeId", undefined);
                                    handleSearchChange("cbsProductTypeId", undefined);
                                    setCbsProductSearchDropdown([]);
                                }
                            }}
                            labelKey="cbsAccountTypeName"
                            valueKey="cbsAccountTypeId"
                            placeholder="ประเภทบัญชี (CBS)"
                            onClear={() => {
                                handleSearchChange("cbsAccountTypeId", undefined);
                                handleSearchChange("cbsProductTypeId", undefined);
                                setCbsProductSearchDropdown([]);
                            }}
                            onOpen={loadCbsAccountSearchDropdown}
                        />
                    </BaseForm>
                </div>
                <div className="w-[calc(50%-8px)]">
                    <BaseForm label="ประเภทบัญชีเงินฝาก (CBS)">
                        <Dropdown
                            data={search.cbsAccountTypeId ? cbsProductSearchDropdown : []}
                            value={search.cbsProductTypeId ?? undefined}
                            onChange={(val, data) => {
                                if (data) {
                                    handleSearchChange("cbsProductTypeId", data.depositAccountTypeId);
                                } else {
                                    handleSearchChange("cbsProductTypeId", undefined);
                                }
                            }}
                            labelKey="cbsProductTypeName"
                            valueKey="depositAccountTypeId"
                            placeholder="ประเภทบัญชีเงินฝาก (CBS)"
                            onClear={() => handleSearchChange("cbsProductTypeId", undefined)}
                            onOpen={() => {
                                if (!search.cbsAccountTypeId) { setCbsProductSearchDropdown([]) }
                                else {
                                    DepositAccountService.getCBSAccountTypeEdit(search.cbsAccountTypeId).then((res) => {
                                        setCbsProductSearchDropdown(res.depositAccountTypeMaster)
                                    }).catch((err) => {
                                        error({ title: err.error })
                                    })
                                }
                            }}
                        />
                    </BaseForm>
                </div>
            </div>
            <div className="flex flex-wrap gap-4">
                <div className="w-[calc(50%-8px)]">
                    <BaseForm label="ประเภทบัญชีเงินฝาก (DBD)">
                        <Dropdown
                            data={dbdAccountSearchDropdown}
                            value={search.dbdAccountTypeId ?? undefined}
                            onChange={(val, data) => {
                                if (data) {
                                    handleSearchChange("dbdAccountTypeId", data.dbdAccountTypeId);
                                } else {
                                    handleSearchChange("dbdAccountTypeId", undefined);
                                }
                            }}
                            labelKey="dbdAccountTypeName"
                            valueKey="dbdAccountTypeId"
                            placeholder="ประเภทบัญชีเงินฝาก (DBD)"
                            onClear={() => handleSearchChange("dbdAccountTypeId", undefined)}
                            onOpen={loadDbdAccountSearchDropdown}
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
                                const p = { ...pagging, page: 1, sortBy: undefined, order: undefined };
                                handleSearch(p, search);
                            }}
                        />
                    </div>
                </div>
            </BaseForm>

            <PopupDialog
                header={
                    mode === "add" ? "เพิ่มข้อมูลประเภทบัญชีเงินฝาก (Mapping)" : "แก้ไขข้อมูลประเภทบัญชีเงินฝาก (Mapping)"
                }
                ref={popupRef}
                onClose={() => { }}
            >
                <div className="w-full">
                    <div className="flex flex-wrap gap-4 mx-8">
                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="ประเภทบัญชี (CBS)" required={true}>
                                <Dropdown
                                    data={cbsAccountFormDropdown}
                                    value={formData.cbsAccountTypeId ?? undefined}
                                    onChange={(val, data) => {
                                        if (data) {
                                            handleChange("cbsAccountTypeId", data.cbsAccountTypeId);
                                            handleChange("cbsProductTypeId", 0);
                                            loadCbsProductFormDropdown(data.cbsAccountTypeId);
                                        } else {
                                            handleChange("cbsAccountTypeId", 0);
                                            handleChange("cbsProductTypeId", 0);
                                            setCbsProductFormDropdown([]);
                                        }
                                    }}
                                    labelKey="cbsAccountTypeName"
                                    valueKey="cbsAccountTypeId"
                                    placeholder="ประเภทบัญชี (CBS)"
                                    onClear={() => {
                                        handleChange("cbsAccountTypeId", 0);
                                        handleChange("cbsProductTypeId", 0);
                                        setCbsProductFormDropdown([]);
                                    }}
                                    required
                                    submited={submited}
                                    onOpen={loadCbsAccountFormDropdown}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="ประเภทบัญชีเงินฝาก (CBS)" required={true}>
                                <Dropdown
                                    data={formData.cbsAccountTypeId ? cbsProductFormDropdown : []}
                                    value={formData.cbsProductTypeId ?? undefined}
                                    onChange={(val, data) => {
                                        if (data) {
                                            handleChange("cbsProductTypeId", data.depositAccountTypeId);
                                        } else {
                                            handleChange("cbsProductTypeId", 0);
                                        }
                                    }}
                                    labelKey="cbsProductTypeName"
                                    valueKey="depositAccountTypeId"
                                    placeholder="ประเภทบัญชีเงินฝาก (CBS)"
                                    onClear={() => handleChange("cbsProductTypeId", 0)}
                                    required
                                    submited={submited}
                                    onOpen={() => {
                                        if (formData.cbsAccountTypeId) {
                                            loadCbsProductFormDropdown(formData.cbsAccountTypeId);
                                        }
                                    }}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="ประเภทบัญชีเงินฝาก (DBD)" required={true}>
                                <Dropdown
                                    data={dbdAccountFormDropdown}
                                    value={formData.dbdAccountTypeId ?? undefined}
                                    onChange={(val, data) => {
                                        if (data) {
                                            handleChange("dbdAccountTypeId", data.dbdAccountTypeId);
                                        } else {
                                            handleChange("dbdAccountTypeId", 0);
                                        }
                                    }}
                                    labelKey="dbdAccountTypeName"
                                    valueKey="dbdAccountTypeId"
                                    placeholder="ประเภทบัญชีเงินฝาก (DBD)"
                                    onClear={() => handleChange("dbdAccountTypeId", 0)}
                                    required
                                    submited={submited}
                                    onOpen={loadDbdAccountFormDropdown}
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
                            <Button
                                text="บันทึก"
                                className="p-[12px] text-[16px]  min-w-[100px]"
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
                deleteFunction={handleDelete}
                data={depositAccountMappingData}
                columns={[
                    {
                        header: "ประเภทบัญชี (CBS)",
                        key: "cbsAccountTypeName",
                        class: "whitespace-nowrap",
                        truncate: true,
                        width: "12rem",
                    },
                    {
                        header: "ประเภทบัญชีเงินฝาก (CBS)",
                        key: "cbsProductTypeName",
                        class: "whitespace-nowrap",
                        truncate: true,
                        width: "14rem",
                    },
                    {
                        header: "ประเภทบัญชีเงินฝาก (DBD)",
                        key: "dbdAccountTypeName",
                        class: "whitespace-nowrap",
                        truncate: true,
                        width: "14rem",
                    },
                    {
                        header: "สร้างโดย",
                        key: "createByName",
                        class: "whitespace-nowrap",
                        truncate: true,
                        width: "8rem",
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
                        width: "8rem",
                    },
                    {
                        header: "วันที่แก้ไข",
                        key: "updateDate",
                        type: "datetime",
                        class: "whitespace-nowrap",
                        truncate: true,
                        width: "10rem",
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
                        sortBy: sortMode ? sortKey : undefined,
                        order: sortMode,
                    };
                    setPagging(p);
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

