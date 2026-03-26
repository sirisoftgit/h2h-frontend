import { useEffect, useState } from "react"
import DateRangePickerComponent, { DateRangeValue } from "../../component/ui/daterangepicker.component"
import { IPaggingSearch } from "../../model/common.model"
import { useDialog } from "../../component/ui/dialog.component"
import { useToast } from "../../component/ui/toastnotify.component"
import { useLoading } from "../../component/ui/loading.component"
import Layout from "../../component/ui/layout.component"
import dayjs, { Dayjs } from "dayjs";
import PanelSearch from "../../component/ui/panelsearch.component"
import BaseForm from "../../component/ui/baseform.component"
import { Button } from "../../component/ui/button.component"
import DataTableSticky from "../../component/ui/datatablesticky.component"
import DateService from "../../service/date.service"
import ReportService from "../../service/report.service"
import { api } from "../../service/http.service";
import { ReportRequestStatisticResult } from "../../model/report/requeststatus.model"

interface ISearch {
    date: DateRangeValue
}

interface Ifilter {
    startDate?: string,
    endDate?: string,
}

interface IPaggingWith extends IPaggingSearch {

}

const ReportStatistic: React.FC = () => {
    const [search, setSearch] = useState<ISearch>({ date: [null, null] })
    const [currentSearch, setCurrentSearch] = useState<Ifilter>({});

    const [pagging, setPagging] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [tableData, setTableData] = useState<ReportRequestStatisticResult[]>([])

    const [additionalSearch, setAdditionalSearch] = useState<boolean>(true);


    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    const getDefaultRange = (): DateRangeValue => {
        const now = dayjs();
        const threeMonthsAgo = now.subtract(3, "month");
        return [threeMonthsAgo, now];
    };

    const buildDateFilterFromRange = (range: DateRangeValue): Ifilter => {
        const [start, end] = range;
        return {
            startDate: start ? DateService.dateThai(start.toISOString()) : undefined,
            endDate: end ? DateService.dateThai(end.toISOString()) : undefined,
        };
    };


    // useEffect(() => {
    //     const now = dayjs();
    //     const threeMonthsAgo = now.subtract(3, "month");

    //     setSearch(prev => ({
    //         ...prev,
    //         date: [threeMonthsAgo, now],
    //     }));

    //     const filter: Ifilter = {
    //         ...(currentSearch ?? {}),
    //         startDate: DateService.dateThai(threeMonthsAgo.toISOString()),
    //         endDate: DateService.dateThai(now.toISOString()),
    //     };
    //     setCurrentSearch(filter);

    //     const p = {
    //         ...pagging,
    //         filter,
    //     };

    //     setPagging(prev => ({ ...prev, filter }));

    //     handleGetData(p);

    // }, []);

    useEffect(() => {
        const range = getDefaultRange();
        const filter = buildDateFilterFromRange(range);

        // ✅ ให้โชว์ default ในช่องค้นหา
        setSearch({ date: range });

        // ✅ เก็บ filter ล่าสุดไว้
        setCurrentSearch(filter);

        const p: IPaggingSearch = { ...pagging, page: 1, filter };
        setPagging(p);

        handleGetData(p);

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    useEffect(() => {
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        ReportService.GetStatistic(pagging).then((res) => {
            setTableData(res.data ?? [])
            setTotalPage(res.total_pages);
            setTotalItem(res.total);
            console.log(res)
            hideLoading()
        }).catch(err => {
            error({ title: err.error })
            hideLoading()
        })

    };

    // const handleSearch = (pagging: IPaggingSearch, search?: ISearch) => {
    //     const filter: Ifilter = {
    //         startDate: undefined,
    //         endDate: undefined,
    //     }
    //     if (search?.date[0]) {
    //         filter.startDate = DateService.dateThai(search?.date[0].toISOString())
    //     }
    //     if (search?.date[1]) {
    //         filter.endDate = DateService.dateThai(search?.date[1].toISOString())
    //     }
    //     setPagging(pagging);
    //     if (search) setCurrentSearch(filter);
    //     handleGetData({ ...pagging, filter: search ? filter : currentSearch });
    // };

    const handleSearch = (p: IPaggingSearch, s?: ISearch) => {
        const range = s?.date ?? [null, null];
        const isEmptyDate = !range?.[0] && !range?.[1];

        const finalRange = isEmptyDate ? getDefaultRange() : range;

        // ✅ ถ้าไม่เลือกวัน ให้โชว์ default ในช่องด้วย
        if (isEmptyDate) {
            setSearch({ date: finalRange });
        }

        const filter = buildDateFilterFromRange(finalRange);

        const nextPaging: IPaggingSearch = { ...p, filter };

        setPagging(nextPaging);
        setCurrentSearch(filter);
        handleGetData(nextPaging);
    };


    // const handleSearchClear = () => {
    //     setSearch({ date: [null, null] });
    //     const p = { ...pagging, page: 1 };
    //     setPagging(p);
    //     handleGetData(p);
    // }

    const handleSearchClear = () => {
        const range = getDefaultRange();
        const filter = buildDateFilterFromRange(range);

        setSearch({ date: range });      // ✅ โชว์ default
        setCurrentSearch(filter);

        const p: IPaggingSearch = {
            ...pagging,
            page: 1,
            sortBy: undefined,
            order: undefined,
            filter,
        };

        setPagging(p);
        handleGetData(p);
    };


    const handleSearchChange = (key: keyof ISearch, value: any) => {
        console.log(value)
        setSearch((prev) => ({ ...prev, [key]: value }));
    };

    const handleDownload = (pagging: IPaggingSearch, search?: ISearch) => {
        const filter: Ifilter = {
            startDate: undefined,
            endDate: undefined,
        }
        if (search?.date[0]) {
            filter.startDate = DateService.dateThai(search?.date[0].toISOString())
        }
        if (search?.date[1]) {
            filter.endDate = DateService.dateThai(search?.date[1].toISOString())
        }
        showLoading()
        api.downloadFileExcelPost("/api/report/employee/getexcel", 'loanproduct.xlsx', { ...pagging, filter: filter })
            .then(res => {

                const link = document.createElement("a");
                link.href = res;
                link.download = `รายงานสถิติจำนวนผู้ใช้งาน_${dayjs().format("YYYYMMDDHHmmss")}.xlsx`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                URL.revokeObjectURL(res);
                hideLoading()
            })
            .catch((err) => {
                error({ title: err.error });
                hideLoading();
            });
    }

    return <div>
        <Layout header="รายงานสถิติจำนวนผู้ใช้งาน">
            <div className="space-y-8">
                <PanelSearch>
                    <div className="grid grid-cols-1 md:grid-cols-2 text-[#404040] gap-x-[20px] gap-y-[8px]">
                        <div className="w-full">
                            <BaseForm className="text-[14px]" label="วันที่ใช้งาน">
                                <DateRangePickerComponent
                                    placeholder={["วันที่เริ่มต้น", "วันที่สิ้นสุด"]}
                                    value={search.date ?? [null, null]}
                                    onChange={(e) => handleSearchChange("date", e)}
                                    onClear={() => handleSearchChange("date", [null, null])}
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
                                        handleSearch(pagging, { ...search });
                                    }}
                                />
                            </div>
                        </div>
                    </BaseForm>
                </PanelSearch>
                <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">
                    <DataTableSticky<any>
                        header="รายงานสถิติจำนวนผู้ใช้งาน"
                        data={tableData}
                        textSize="text-[20px]"
                        customTHead={
                            <thead className="text-[#ffffff]">
                                <tr>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem] rounded-l-[10px]">ผู้ใช้งาน</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">ฝสข.</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">สนจ.</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">สาขา</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">บทบาท</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">วันที่และเวลาที่ใช้งาน</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">รายละเอียดการใช้งาน</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem] rounded-r-[10px]">เนื้อหา</th>

                                </tr>
                            </thead>
                        }
                        columns={[{
                            header: "",
                            key: "fullName",
                            class: "whitespace-nowrap px-[0.7rem] "
                        }, {
                            header: "",
                            key: "regionName",
                            class: "whitespace-nowrap px-[0.7rem]"
                        }, {
                            header: "",
                            key: "provinceName",
                            class: "whitespace-nowrap px-[0.7rem]"
                        }, {
                            header: "",
                            key: "branchName",
                            class: "whitespace-nowrap px-[0.7rem]"
                        }, {
                            header: "",
                            key: "roleName",
                            class: "whitespace-nowrap px-[0.7rem]"
                        }, {
                            header: "",
                            key: "totalTime",
                            type: "datetime",
                            class: "whitespace-nowrap px-[0.7rem]"
                        }, {
                            header: "",
                            key: "detail",
                            class: "whitespace-nowrap px-[0.7rem]"
                        }, {
                            header: "",
                            key: "action",
                            class: "whitespace-nowrap text-center  px-[0.7rem] "
                        }]}
                        customButton={
                            <div className="flex gap-[10px]">
                                <div className="w-[100px] h-[40px]">
                                    <Button
                                        text="ดาวน์โหลด"
                                        outline
                                        onClick={() => { handleDownload(pagging, { ...search }) }}
                                    />
                                </div>
                            </div>
                        }
                        onPageChange={(newPage) => {
                            const p = pagging;
                            p.page = newPage;
                            setPagging({ ...pagging, page: newPage });
                            handleSearch(p, { ...search });
                        }}
                        onSizeChange={(newSize) => {
                            const p = pagging;
                            p.page = 1;
                            p.size = newSize;
                            setPagging({ ...pagging, page: 1, size: newSize });
                            handleSearch(p, { ...search });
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
}

export default ReportStatistic
