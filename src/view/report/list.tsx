import { useEffect, useRef, useState } from "react";
import { useLoading } from "../../component/ui/loading.component";
import { useToast } from "../../component/ui/toastnotify.component";
import { useDialog } from "../../component/ui/dialog.component";
import { IPaggingSearch } from "../../model/common.model";
import { IPopupRef } from "../../component/ui/popupdialog.component";
import Layout from "../../component/ui/layout.component";
import PanelSearch from "../../component/ui/panelsearch.component";
import PanelCustomHeader from "../../component/ui/panelcustomheader.component";
import DataTable from "../../component/ui/datatable.component";
import { REQUEST_FORM_STATUS_HTML } from "../../const/requestform-status.html-const";

interface ISearch {

}

interface IPaggingWith extends IPaggingSearch {

}

const Report: React.FC = () => {

    const [search, setSearch] = useState<ISearch>({
        statusId: 6
    })
    const [currentSearch, setCurrentSearch] = useState<ISearch>({});

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    const [pagging, setPagging] = useState<IPaggingWith>({
        page: 1,
        size: 20,
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [tableData, setTableData] = useState<any[]>([])

    const popupAssignTaskRef = useRef<IPopupRef>(null);

    const [submited, setSubmited] = useState<boolean>(false);

    useEffect(() => {

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        hideLoading()
    };

    const handleSearch = (pagging: IPaggingWith, search?: ISearch) => {
        setPagging(pagging);
        if (search) setCurrentSearch(search);
        handleGetData({ ...pagging, filter: search ? search : currentSearch });
    };

    const handleSearchClear = () => {
        setSearch({});
    }

    const handleSearchChange = (key: keyof ISearch, value: any) => {
        setSearch((prev) => ({ ...prev, [key]: value }));
    };


    return (
        <div>
            <Layout header="รายงานตามประเภทคำขอ และประเภทผลิตภัณฑ์สินเชื่อ">
                <div className="space-y-8">
                    <PanelSearch>
                        <></>
                    </PanelSearch>
                    <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">
                        <DataTable<any>
                            header={"รายงานตามประเภทคำขอ และประเภทผลิตภัณฑ์สินเชื่อ"}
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
                                class: "whitespace-nowrap"
                            }, {
                                header: "ประเภทหลักประกัน",
                                key: "assetTypeName",
                                class: "whitespace-nowrap"
                            }, {
                                header: "สถานะ",
                                key: "statusId",
                                sort: true,
                                class: "whitespace-nowrap",
                                render: (data) => {
                                    return <>{REQUEST_FORM_STATUS_HTML[data.statusId]}</>
                                }
                            }, {
                                header: "ผู้รับผิดชอบ (Maker)",
                                key: "maker",
                                class: "whitespace-nowrap"
                            }, {
                                header: "ผู้รับผิดชอบ (Checker)",
                                key: "checker",
                                class: "whitespace-nowrap"
                            },]}

                            onSort={(sortKey, sortMode) => {
                                handleSearch({
                                    ...pagging,
                                    sortBy: sortMode ? sortKey as string : undefined,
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
                                handleGetData(p);
                            }}
                            totalItem={totalItem}
                            totalPage={totalPage}
                            page={pagging.page}
                            itemsPerPage={pagging.size}
                        />
                    </div>
                </div>
            </Layout>
        </div>
    )
}

export default Report