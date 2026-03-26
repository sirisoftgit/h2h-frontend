import { useEffect, useRef, useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import { Button } from "../../component/ui/button.component";
import Layout from "../../component/ui/layout.component"
import PanelSearch from "../../component/ui/panelsearch.component"
import { useLoading } from "../../component/ui/loading.component";
import { useToast } from "../../component/ui/toastnotify.component";
import { useDialog } from "../../component/ui/dialog.component";
import { IPaggingSearch } from "../../model/common.model";
import { IRequestFormList } from "../../model/request-form/dashboard.model";
import Dropdown from "../../component/ui/dropdown.component";
import InputText from "../../component/ui/inputtext.component";
import PanelCustomHeader from "../../component/ui/panelcustomheader.component";
import { REQUEST_FORM_STATUS_HTML } from "../../const/requestform-status.html-const";
import DataTable from "../../component/ui/datatable.component";
import RequestFormService from "../../service/requestform.service";
import PopupDialog, { IPopupRef } from "../../component/ui/popupdialog.component";
import { COLORS } from "../../const/color.const";
import { IEmployeeProps } from "../../model/request-form/insuranceregistration/insuranceregistration";
import { SUPER_CHECKER_ASSIGN_DROPDOWN } from "../../const/requestform.const";
import { useNavigate } from "react-router-dom";
import TruncatedTextWithTooltip from "../../component/ui/truncate.component";

interface ISearch {
    maker?: string
    checker?: string
    statusId?: number
}

interface IPaggingWithCardStatus extends IPaggingSearch {
    cardStatus?: "all" | "pending" | "inprogress" | "done"
}

const SuperCheckerAssignTask: React.FC = () => {

    const [search, setSearch] = useState<ISearch>({
        statusId: undefined
    })
    const DEFAULT_STATUS = [6, 7, 8, 9, 10]

    const [currentSearch, setCurrentSearch] = useState<ISearch>({});

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    const [pagging, setPagging] = useState<IPaggingWithCardStatus>({
        page: 1,
        size: 20,
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [tableData, setTableData] = useState<IRequestFormList[]>([])
    const [tableDataClone, setTableDataClone] = useState<IRequestFormList[]>([])

    const popupAssignTaskRef = useRef<IPopupRef>(null);
    
    const [makerDropdown, setMakerDropdown] = useState<IEmployeeProps[]>([])
    const [checkerDropdown, setCheckerDropdown] = useState<IEmployeeProps[]>([])

    const [openDialog, setOpenDialog] = useState<boolean>(false)

    const [submited, setSubmited] = useState<boolean>(false);

    useEffect(() => {
        showLoading()
        //call Dropdown
        RequestFormService.getMakerCheckerDropdown().then(res => {
            setMakerDropdown(res.maker)
            setCheckerDropdown(res.checker)
            hideLoading()
            handleSearch({ ...pagging, cardStatus: "all" }, search)
        }).catch((err) => {
            error({ title: err.error })
            hideLoading();
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        RequestFormService.dashboardSCSearch(pagging).then(res => {
            setTotalPage(res.total_pages);
            setTotalItem(res.total);
            setTableData(res.data)
            hideLoading();
        }).catch((err) => {
            error({ title: err.error })
            hideLoading();
        })
    };

    const handleSearch = (pagging: IPaggingWithCardStatus, search?: ISearch) => {
        const filter = search ? search : currentSearch;
        const finalFilter = {
            ...filter,
            statusId: filter?.statusId
                ? [filter.statusId]
                : DEFAULT_STATUS
        };

        setPagging(pagging);


        if (search) setCurrentSearch(search);

        handleGetData({
            ...pagging,
            filter: finalFilter
        });
    };

    const handleSearchClear = () => {
        const newSearch: ISearch = {
            maker: undefined,
            checker: undefined,
            statusId: undefined
        };

        setSearch(newSearch);
        setCurrentSearch(newSearch);

        const p = { ...pagging, page: 1 };

        setPagging(p);

        handleSearch(p, newSearch);
    }

    const handleSearchChange = (key: keyof ISearch, value: any) => {
        setSearch((prev) => ({ ...prev, [key]: value }));
    };

    const handleAssignTask = () => {
        setSubmited(false)
        const status6Data = tableData.filter(item => item.statusId === 6)

        setTableDataClone(structuredClone(status6Data))
        popupAssignTaskRef.current?.openPopup()
    }

    const handleSaveAssign = () => {
        setSubmited(true)
        //save logic
        let errorCount = 0
        const assignList: IRequestFormList[] = []

        tableDataClone.forEach(data => {
            if (!data.assignedMaker && !data.assignedChecker) {
                return
            }
            else if ((!data.assignedMaker && data.assignedChecker) || (data.assignedMaker && !data.assignedChecker)) {
                errorCount++
            }
            else {
                assignList.push(data)
            }
        })
        if (errorCount > 0) {
            return
        }
        else {
            //send to BE
            openConfirmDialog({
                title: "ยืนยันการมอบหมายงาน",
                message: "ยืนยันการมอบหมายงานใช่หรือไม่ ?",
                onClose: () => { setSubmited(false) },
                onConfirm: () => {
                    showLoading()
                    RequestFormService.assignTask(assignList).then(res => {
                        success({ title: "บันทึกข้อมูลสำเร็จ" })
                        hideLoading()
                        const p = pagging;
                        p.page = 1;
                        handleSearch(pagging, { ...search });
                        popupAssignTaskRef.current?.forceClosePopup()
                    }).catch((err) => {
                        error({ title: err.error })
                        hideLoading()
                    })
                }
            })
        }
    }

    const handleClosePopup = () => {
        if (!openDialog) {
            setOpenDialog(false)
            popupAssignTaskRef.current?.forceClosePopup();
        } else {
            openConfirmDialog({
                title: "ยืนยันการย้อนกลับ",
                message: "<p>ยืนยันการย้อนกลับใช่หรือไม่ ?</p><p>หมายเหตุ : หากย้อนกลับจะไม่บันทึกข้อมูลที่กรอก</p>",
                onClose: () => { },
                onConfirm: () => {
                    setOpenDialog(false)
                    popupAssignTaskRef.current?.forceClosePopup()
                }
            })
        }
    }

    const navigate = useNavigate();

    const handleChangeAssign = (data: IRequestFormList) => {
        setSubmited(false)
        setTableDataClone([structuredClone(data)])
        popupAssignTaskRef.current?.openPopup()
    }

    return (
        <div>
            <Layout header="มอบหมายงาน">
                {/* <BaseForm > */}
                <div className="w-full flex justify-end mb-4">
                    <div className="w-[140px] h-[40px] bg-white rounded-lg">
                        <Button
                            text="จัดการกลุ่มทีมงาน"
                            outline
                            onClick={() => navigate("/super-checker-group")}
                            iconSize={13}
                        />
                    </div>
                </div>
                {/* </BaseForm> */}
                <div className="space-y-8">
                    <PanelSearch>
                        <div className="grid grid-cols-1 md:grid-cols-2 text-[#404040] gap-x-[20px] gap-y-[8px]">
                            <div className="w-full">
                                <BaseForm className="text-[14px]" label="ผู้รับผิดชอบ Maker">
                                    <Dropdown
                                        data={makerDropdown}
                                        value={search.maker}
                                        onChange={(e) => handleSearchChange("maker", e)}
                                        labelKey={"employeeName"}
                                        valueKey={"employeeName"}
                                    />
                                </BaseForm>
                            </div>
                            <div className="w-full">
                                <BaseForm className="text-[14px]" label="ผู้รับผิดชอบ Checker">
                                    <Dropdown
                                        data={checkerDropdown}
                                        value={search.checker}
                                        onChange={(e) => handleSearchChange("checker", e)}
                                        labelKey={"employeeName"}
                                        valueKey={"employeeName"}
                                    />
                                </BaseForm>
                            </div>
                            <div className="w-full">
                                <BaseForm className="text-[14px]" label="สถานะ">
                                    <Dropdown
                                        data={SUPER_CHECKER_ASSIGN_DROPDOWN}
                                        value={search.statusId}
                                        onChange={(val, branch) => {
                                            if (branch) {
                                                handleSearchChange("statusId", val)
                                            } else {
                                                handleSearchChange("statusId", undefined)
                                            }
                                        }
                                        }
                                        labelKey="statusName"
                                        valueKey="statusId"
                                        placeholder="สถานะ"
                                        showClear={false}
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
                                            const p = {
                                                ...pagging,
                                                page: 1,
                                                sortBy: undefined,
                                                order: undefined
                                            };

                                            handleSearch(p, { ...search });
                                        }}
                                    />
                                </div>
                            </div>
                        </BaseForm>
                    </PanelSearch>
                    <PanelCustomHeader header="รายการสัญญาหลักประกันทางธุรกิจ" defaultOpen={true}
                        render={() => {
                            return <>
                                <div className="w-[121px] h-[40px]">
                                    <Button
                                        text="มอบหมายงาน"
                                        outline
                                        onClick={handleAssignTask}
                                    />
                                </div>
                            </>
                        }}>
                        <div className="w-full">
                            <DataTable<IRequestFormList>
                                showHeader={false}
                                data={tableData}
                                columns={[{
                                    header: "เลขที่คำขอ (H2H)",
                                    key: "requestFormNumber",
                                    class: "whitespace-nowrap"
                                }, {
                                    header: "เลขที่บัญชีเงินกู้ (CBS)",
                                    key: "loanContractNumber",
                                    class: "whitespace-nowrap"
                                }, {
                                    header: "สาขา",
                                    key: "branchName",
                                    class: "whitespace-nowrap",
                                    render: (data) =>
                                        data.branchName ? (
                                            <TruncatedTextWithTooltip text={data.branchName} width="14rem" truncate />
                                        ) : (
                                            "-"
                                        ),
                                }, {
                                    header: "ประเภทหลักประกัน",
                                    key: "assetTypeName",
                                    class: "whitespace-nowrap",
                                    render: (data) =>
                                        data.assetTypeName ? (
                                            <TruncatedTextWithTooltip text={data.assetTypeName} width="14rem" truncate />
                                        ) : (
                                            <span className="pl-2">-</span>
                                        ),
                                }, {
                                    header: "สถานะ",
                                    key: "statusId",
                                    class: "whitespace-nowrap",
                                    render: (data) => {
                                        return <>{REQUEST_FORM_STATUS_HTML[data.statusId]}</>
                                    }
                                }, {
                                    header: "กลุ่มทีมงาน",
                                    key: "teamName",
                                    class: "whitespace-nowrap",
                                    render: (data) =>
                                        data.teamName ? (
                                            <TruncatedTextWithTooltip text={data.teamName} width="14rem" truncate />
                                        ) : (
                                            <span className="pl-2">-</span>
                                        ),
                                }, {
                                    header: "ผู้รับผิดชอบ Maker",
                                    key: "maker",
                                    class: "whitespace-nowrap",
                                    render: (data) =>
                                        data.maker ? (
                                            <TruncatedTextWithTooltip text={data.maker} width="14rem" truncate />
                                        ) : (
                                            <span className="pl-2">-</span>
                                        ),
                                }, {
                                    header: "ผู้รับผิดชอบ Checker",
                                    key: "checker",
                                    class: "whitespace-nowrap",
                                    render: (data) =>
                                        data.checker ? (
                                            <TruncatedTextWithTooltip text={data.checker} width="14rem" truncate />
                                        ) : (
                                            <span className="pl-2">-</span>
                                        ),
                                }, {
                                    header: "ดึงงาน",
                                    key: "x",
                                    class: "whitespace-nowrap sticky right-0 bg-[#ffffff] p-4",
                                    render: (data) => {
                                        return <div className="flex justify-center">
                                            {data.statusId !== 6 && <div className="w-[72px] h-[40px]">
                                                <Button
                                                    text="ดึงงาน"
                                                    textColor="#EF6C00"
                                                    bgColor="#FFE0B2"
                                                    onClick={() => {
                                                        handleChangeAssign(data)
                                                    }}
                                                />
                                            </div>}
                                        </div>
                                    }
                                }]}

                                onSort={(sortKey, sortMode) => {
                                    handleSearch({
                                        ...pagging,
                                        sortBy: sortMode ? sortKey : undefined,
                                        order: sortMode,
                                    });
                                }}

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
                                totalItem={totalItem}
                                totalPage={totalPage}
                                page={pagging.page}
                                itemsPerPage={pagging.size}
                            />
                        </div>
                    </PanelCustomHeader>
                </div>
                <PopupDialog ref={popupAssignTaskRef} header="มอบหมายงาน" width="w-[80vw]"
                    confirmClose={handleClosePopup}>
                    <div className="w-full px-[0.7rem] pb-[0.7rem] ">
                        <DataTable<IRequestFormList>
                            header={"ผลการมอบหมายงาน"}
                            showPagging={false}
                            data={tableDataClone}
                            columns={[{
                                header: "เลขที่คำขอ (H2H)",
                                key: "requestFormNumber",
                                class: "whitespace-nowrap"
                            }, {
                                header: "เลขที่บัญชีเงินกู้ (CBS)",
                                key: "loanContractNumber",
                                class: "whitespace-nowrap"
                            }, {
                                header: "สาขา",
                                key: "branchName",
                                class: "whitespace-nowrap"
                            }, {
                                header: "ประเภทหลักประกัน",
                                key: "assetTypeName",
                                class: "whitespace-nowrap"
                            }, {
                                header: "ผู้รับผิดชอบ Maker",
                                key: "assignedMakerEmployee",
                                class: "whitespace-nowrap",
                                render: (data, index) => {
                                    return <div className="px-2 "><Dropdown data={makerDropdown}
                                        value={data.assignedMaker}
                                        onChange={(value, selected) => {
                                            setOpenDialog(true)
                                            const dataBuffer = [...tableDataClone,]
                                            dataBuffer[index].assignedMaker = value as any
                                            setTableDataClone([...dataBuffer])
                                        }}
                                        labelKey={"employeeName"}
                                        valueKey={"employeeId"}
                                        required={data.assignedChecker !== null && data.assignedChecker !== undefined}
                                        submited={submited}
                                    /></div>
                                }
                            }, {
                                header: "ผู้รับผิดชอบ Checker",
                                key: "assignedCheckerEmployee",
                                class: "whitespace-nowrap",
                                render: (data, index) => {
                                    return <div className="px-2"><Dropdown data={checkerDropdown}
                                        value={data.assignedChecker}
                                        onChange={(value, selected) => {
                                            setOpenDialog(true)
                                            const dataBuffer = [...tableDataClone,]
                                            dataBuffer[index].assignedChecker = value as any
                                            setTableDataClone([...dataBuffer])
                                        }}
                                        labelKey={"employeeName"}
                                        valueKey={"employeeId"}
                                        required={data.assignedMaker !== null && data.assignedMaker !== undefined}
                                        submited={submited}
                                    /></div>
                                }
                            },]}
                        />
                        <div className="flex mt-6 space-x-4 mb-4">
                            <div className="ml-auto flex space-x-4">
                                <Button
                                    text="ยกเลิก"
                                    bgColor={`${COLORS.BLACK[500]}`}
                                    textColor="white"
                                    className="p-[12px] text-[16px]"
                                    onClick={() => {
                                        handleClosePopup()
                                    }}
                                />
                                <Button
                                    text="บันทึก"
                                    className="p-[12px] text-[16px]  min-w-[100px]"
                                    onClick={handleSaveAssign}
                                />
                            </div>
                        </div>
                    </div>
                </PopupDialog >
            </Layout>
        </div>
    )
}

export default SuperCheckerAssignTask