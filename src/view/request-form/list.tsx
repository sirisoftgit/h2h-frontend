import { useEffect, useState } from "react";
import Layout from "../../component/ui/layout.component";
import { useLoading } from "../../component/ui/loading.component";
import { useToast } from "../../component/ui/toastnotify.component";
import { useDialog } from "../../component/ui/dialog.component";
import { CardDashboardProps, IRequestFormDashboard, IRequestFormList } from "../../model/request-form/dashboard.model";
import CardDashboard from "../../component/ui/carddashboard.component";
import PanelSearch from "../../component/ui/panelsearch.component";
import Checkbox from "../../component/ui/checkbox.component";
import BaseForm from "../../component/ui/baseform.component";
import Dropdown from "../../component/ui/dropdown.component";
import InputText from "../../component/ui/inputtext.component";
import { Button } from "../../component/ui/button.component";
import DataTableSticky from "../../component/ui/datatablesticky.component";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import RequestFormService from "../../service/requestform.service";
import { IPaggingSearch } from "../../model/common.model";
import { REQUEST_FORM_STATUS_HTML } from "../../const/requestform-status.html-const";
import { useAuth } from "../../auth/authcontext";

interface IPaggingWithCardStatus extends IPaggingSearch {
    cardStatus?: "all" | "pending" | "inprogress" | "done"
    isOwner: boolean
}

interface ISearch {
    org48BranchCode?: string,
    statusId?: number,
    cifNumber?: string,
    loanContractNumber?: string
}

interface ISearchAsset extends ISearch {
    assetTypeId?: number[]
}

const RequestFormList: React.FC = () => {
    const [search, setSearch] = useState<ISearch>({})
    const [currentSearch, setCurrentSearch] = useState<ISearchAsset>({});

    const [dashboardMapping, setDashboardMapping] = useState<IRequestFormDashboard>(
        {
            totalRecord: 0,
            pendingRecord: 0,
            inProgressRecord: 0,
            doneRecord: 0,
            assetTypes: [],
            baacBranches: [],
            statuses: []
        }
    )
    const [activeIndex, setActiveIndex] = useState<number>(0)

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();
    const { currentUserData } = useAuth();

    const [pagging, setPagging] = useState<IPaggingWithCardStatus>({
        page: 1,
        size: 20,
        isOwner: false
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [tableData, setTableData] = useState<IRequestFormList[]>([])
    const [assetTypeId, setAssetTypeId] = useState<number[]>([])
    const [showOnlyMyTask, setShowOnlyMytask] = useState<boolean>(false)

    useEffect(() => {
        showLoading()
        setTimeout(() => {
            window.scrollTo({ top: 0, left: 0 });
        }, 0);
        RequestFormService.dashboardOption().then((res) => {
            setDashboardMapping(res)
            hideLoading()
            handleSearch({ ...pagging, cardStatus: "all" }, { assetTypeId: assetTypeId })
        })
            .catch((err) => {
                error({ title: err.error })
                hideLoading()
            })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSearchChange = (key: keyof ISearch, value: any) => {
        setSearch((prev) => ({ ...prev, [key]: value }));
    };

    const cardDatas: CardDashboardProps[] = [
        {
            title: "รายการทั้งหมด",
            value: dashboardMapping.totalRecord,
            icon: "/icons/all.svg",
            activeBgColor: "#E5FFF7",
            inactiveBgColor: "#E5FFF7",
            activeBorderColor: "#00FDAF",
            inactiveBorderColor: "#E5FFF7"
        },
        {
            title: "รอดำเนินการ",
            value: dashboardMapping.pendingRecord,
            icon: "/icons/clock.svg",
            activeBgColor: "#DEE2E6",
            inactiveBgColor: "#DEE2E6",
            activeBorderColor: "#000000",
            inactiveBorderColor: "#DEE2E6"
        },
        {
            title: "กำลังดำเนินการ",
            value: dashboardMapping.inProgressRecord,
            icon: "/icons/progress.svg",
            activeBgColor: "#FEF5D5",
            inactiveBgColor: "#FEF5D5",
            activeBorderColor: "#FFC700",
            inactiveBorderColor: "#FEF5D5"
        },
        {
            title: "ดำเนินการแล้วเสร็จ",
            value: dashboardMapping.doneRecord,
            icon: "/icons/completed.svg",
            activeBgColor: "#EBFFEC",
            inactiveBgColor: "#EBFFEC",
            activeBorderColor: "#00F00C",
            inactiveBorderColor: "#EBFFEC"
        },
    ];

    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        RequestFormService.dashboardSearch(pagging).then(res => {
            setTotalPage(res.total_pages);
            setTotalItem(res.total);
            setTableData(res.data)
            hideLoading();
        }).catch((err) => {
            error({ title: err.error })
            hideLoading();
        })
    };

    const handleSearch = (pagging: IPaggingWithCardStatus, search?: ISearchAsset, forceCardStatus?: number, forceShowOnlyMyTask?: boolean) => {
        if (forceCardStatus !== null) {
            switch (forceCardStatus) {
                case 0: {
                    pagging = { ...pagging, cardStatus: "all" }
                    break;
                }
                case 1: {
                    pagging = { ...pagging, cardStatus: "pending" }
                    break;
                }
                case 2: {
                    pagging = { ...pagging, cardStatus: "inprogress" }
                    break;
                }
                case 3: {
                    pagging = { ...pagging, cardStatus: "done" }
                    break;
                }
            }
        }
        else {
            switch (activeIndex) {
                case 0: {
                    pagging = { ...pagging, cardStatus: "all" }
                    break;
                }
                case 1: {
                    pagging = { ...pagging, cardStatus: "pending" }
                    break;
                }
                case 2: {
                    pagging = { ...pagging, cardStatus: "inprogress" }
                    break;
                }
                case 3: {
                    pagging = { ...pagging, cardStatus: "done" }
                    break;
                }
            }
        }

        if (forceShowOnlyMyTask !== undefined) {
            setShowOnlyMytask(forceShowOnlyMyTask)
            pagging = { ...pagging, isOwner: forceShowOnlyMyTask }
        }
        else {
            pagging = { ...pagging, isOwner: showOnlyMyTask }
        }

        setPagging(pagging);
        if (search) setCurrentSearch(search);
        handleGetData({ ...pagging, filter: search ? search : currentSearch });
    };

    const handleSearchClear = () => {
        setSearch({});
        setCurrentSearch({});
        setAssetTypeId([])
        const p = { ...pagging, page: 1 };
        setPagging(p);
        handleGetData(p);
    }

    return (
        <div>
            <Layout header="สัญญาหลักประกันทางธุรกิจ">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-[15px]">
                    {cardDatas.map((cardData, index) => {
                        return <CardDashboard
                            key={cardData.title}
                            active={activeIndex === index}
                            onClick={() => {
                                if (activeIndex !== index) {
                                    setActiveIndex(index)
                                    //handleSearchClear() 
                                    handleSearch(pagging, undefined, index);
                                }
                            }}
                            {...cardData}
                        />
                    })}
                </div>
                <div className="mt-[20px]">
                    <PanelSearch>
                        <div className="text-[#404040]">
                            <BaseForm className="text-[14px]" label="ประเภทหลักประกัน">
                            </BaseForm>
                            <div className="mt-[12px] w-full min-h-[10px] px-[16px] py-[24px] border border-[#CED4DA] rounded-[6px]">
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-[16px]">
                                    {
                                        dashboardMapping.assetTypes.map((assetType, index) => {
                                            return <Checkbox key={assetType.cbsAssetName}
                                                label={assetType.cbsAssetName}
                                                checked={assetTypeId.includes(assetType.assetTypeId)}
                                                onChange={() => {
                                                    const target = assetTypeId.indexOf(assetType.assetTypeId)
                                                    if (target === -1) { setAssetTypeId([...assetTypeId, assetType.assetTypeId]) }
                                                    else { setAssetTypeId(assetTypeId.filter((item) => { return item != assetType.assetTypeId })) }
                                                }}
                                                bgColor="#009640"
                                                disabled={!assetType.isActive}
                                            />
                                        })
                                    }
                                </div>
                            </div>
                            <div className="mt-[12px] grid grid-cols-1 md:grid-cols-2 gap-x-[20px] gap-y-[8px]">
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="สาขาที่ทำการ">
                                        <Dropdown
                                            data={dashboardMapping.baacBranches}
                                            value={currentUserData.branchName}
                                            labelKey="branchName"
                                            valueKey="branchName"
                                            placeholder="สาขาที่ทำการ"
                                            onChange={(e) => e}
                                            disabled
                                        />
                                    </BaseForm>
                                </div>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="สถานะ">
                                        <Dropdown
                                            data={dashboardMapping.statuses}
                                            value={search.statusId}
                                            onChange={(val, status) => {
                                                if (status) {
                                                    handleSearchChange("statusId", status.statusId)
                                                } else {
                                                    handleSearchChange("statusId", undefined)
                                                }
                                            }
                                            }
                                            labelKey="statusName"
                                            valueKey="statusId"
                                            placeholder="สถานะ"
                                            onClear={() => {
                                                handleSearchChange("statusId", undefined)
                                            }
                                            }
                                            onOpen={() => { }}
                                        />
                                    </BaseForm>
                                </div>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="CIF">
                                        <InputText
                                            placeholder="CIF"
                                            value={search.cifNumber ?? undefined}
                                            maxLength={10}
                                            onChange={(e) => handleSearchChange("cifNumber", e)}
                                        />
                                    </BaseForm>
                                </div>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="เลขที่บัญชีเงินกู้">
                                        <InputText
                                            placeholder="เลขที่บัญชีเงินกู้"
                                            value={search.loanContractNumber ?? undefined}
                                            maxLength={12}
                                            onChange={(e) => handleSearchChange("loanContractNumber", e)}
                                        />
                                    </BaseForm>
                                </div>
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
                                            handleSearch(pagging, { ...search, assetTypeId: assetTypeId });
                                        }}
                                    />
                                </div>
                            </div>
                        </BaseForm>
                    </PanelSearch>
                </div>
                <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">
                    <DataTableSticky<IRequestFormList>
                        header="รายการสัญญาหลักประกันทางธุรกิจ"
                        customExtendHeader={<>
                            <Checkbox checked={showOnlyMyTask} label="กรองเฉพาะงานตัวเอง" onChange={(checked) => {
                                handleSearch(pagging, undefined, undefined, checked);
                            }} bgColor="#009640" />
                        </>}
                        customButton={
                            currentUserData.isRm1 && <div className="flex gap-[10px]">
                                <div className="w-[80px] h-[40px]">
                                    <Link to="/request-form/search-for-create/change">
                                        <Button text="จดแก้ไข" textColor="#1565C0" bgColor="#b3e5fc"></Button>
                                    </Link>
                                </div>
                                <div className="w-[90px] h-[40px]">
                                    <Link to="/request-form/search-for-create/cancel">
                                        <Button text="จดยกเลิก" textColor="#EF6C00" bgColor="#FFE0B2"></Button>
                                    </Link>
                                </div>
                                <div className="w-[100px] h-[40px]">
                                    <Link to="/request-form/search-for-create">
                                        <Button text="สร้างสัญญา" textColor="#009640" bgColor="#B2FFD3"></Button>
                                    </Link>
                                </div>
                            </div>
                        }
                        data={tableData}
                        columns={[{
                            header: "ช่องทาง",
                            key: "channel",
                            sort: true,
                            class: "whitespace-nowrap"
                        }, {
                            header: "เลขที่คำขอ (H2H)",
                            key: "requestFormNumber",
                            class: "whitespace-nowrap"
                        }, {
                            header: "ประเภทจดทะเบียน",
                            key: "requestType",
                            class: "whitespace-nowrap",
                            render: (data) => {
                                switch (data.requestType) {
                                    case "new":
                                        return "จดทะเบียนใหม่"
                                    case "change":
                                        return "จดแก้ไข"
                                    case "cancel":
                                        return "จดยกเลิก"
                                    default:
                                        return "-"
                                }
                            }
                        }, {
                            header: "เลขที่สัญญา (CBS)",
                            key: "loanContractNumber",
                            class: "whitespace-nowrap"
                        }, {
                            header: "CIF",
                            key: "cifNumber",
                            class: "cifNumber"
                        }, {
                            header: "ชื่อ นามสกุล/ชื่อนิติบุคคล",
                            key: "debtorfullName",
                            class: "whitespace-nowrap ",
                            render: (row: any) => {
                                if (row.personTypeTH === "นิติบุคคล") {
                                    return row.debtorjuristicName;   
                                }
                                return row.debtorfullName;   
                            }
                        }, {
                            header: "สถานะ",
                            key: "statusId",
                            sort: true,
                            class: "whitespace-nowrap",
                            render: (data) => {
                                return <>{REQUEST_FORM_STATUS_HTML[data.statusId]}</>
                            }
                        }, {
                            header: "ผู้รับผิดชอบ",
                            key: "currentOwnerFullName",
                            class: "whitespace-nowrap"
                        }, {
                            header: "วันที่สร้างคำขอ",
                            key: "createDate",
                            sort: true,
                            class: "whitespace-nowrap",
                            type: "datetime"
                        }, {
                            header: "วันที่ในเอกสาร",
                            key: "slaDate",
                            sort: true,
                            class: "whitespace-nowrap",
                            type: "date"
                        }, {
                            header: "แก้ไขล่าสุด",
                            key: "updateDate",
                            sort: true,
                            class: "whitespace-nowrap",
                            type: "datetime"
                        }, {
                            header: "จัดการ",
                            key: "x",
                            class: "whitespace-nowrap sticky right-0 bg-[#ffffff]",
                            render: (data) => {
                                return <div className="flex justify-center">
                                    {data.isEdit ?
                                        data.statusId == 1 ?
                                            <Link to={"/request-form/external-create/" + data.requestFormId}
                                                onClick={() => {
                                                    window.scrollTo({ top: 0, behavior: "auto" });
                                                }}>
                                                <Button
                                                    iconSrc="/icons/edit.svg"
                                                    outline
                                                    bgColor="GREEN.500"
                                                    className="!w-[42px] !h-[32px]"
                                                />
                                            </Link>
                                            :
                                            <Link to={"/request-form/insuranceregistration" + (data.requestType === "change" ? "-change" : data.requestType === "cancel" ? "-cancel" : "") + "/" + data.requestFormId}
                                                onClick={() => {
                                                    window.scrollTo({ top: 0, behavior: "auto" });
                                                }}>
                                                <Button
                                                    iconSrc="/icons/edit.svg"
                                                    outline
                                                    bgColor="GREEN.500"
                                                    className="!w-[42px] !h-[32px]"
                                                />
                                            </Link>
                                        :
                                        <Link to={"/request-form/insuranceregistration" + (data.requestType === "change" ? "-change" : data.requestType === "cancel" ? "-cancel" : "") + "/" + data.requestFormId}
                                            onClick={() => {
                                                window.scrollTo({ top: 0, behavior: "auto" });
                                            }}>
                                            <Button
                                                iconSrc="/icons/view.svg"
                                                outline
                                                bgColor="BLUE.500"
                                                className="!w-[42px] !h-[32px]"
                                            />
                                        </Link>
                                    }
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
                            // handleGetData(p);
                        }}
                        totalItem={totalItem}
                        totalPage={totalPage}
                        page={pagging.page}
                        itemsPerPage={pagging.size}
                    />
                </div>
            </Layout>
        </div>
    );
};

export default RequestFormList;