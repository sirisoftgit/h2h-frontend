import { useEffect, useState } from "react"
import DateRangePickerComponent, { DateRangeValue } from "../../component/ui/daterangepicker.component"
import { IPaggingSearch } from "../../model/common.model"
import { useDialog } from "../../component/ui/dialog.component"
import { useToast } from "../../component/ui/toastnotify.component"
import { useLoading } from "../../component/ui/loading.component"
import dayjs, { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import Layout from "../../component/ui/layout.component"
import PanelSearch from "../../component/ui/panelsearch.component"
import BaseForm from "../../component/ui/baseform.component"
import { Button } from "../../component/ui/button.component"
import Dropdown from "../../component/ui/dropdown.component"

import DatePickerComponent from "../../component/ui/datepicker.component"
import DataTableSticky from "../../component/ui/datatablesticky.component"
import { IBaacBranchMaster, IBaacProvinceOfficeMaster, IBaacRegionMaster } from "../../model/master/masterdata.model"
import ReportService from "../../service/report.service"
import DateService from "../../service/date.service"
import { api } from "../../service/http.service";
import { IRequestStatusDropdownRes, IRequestType, IStatus, ReportRequestStatusResult } from "../../model/report/requeststatus.model";

dayjs.extend(utc);
dayjs.extend(timezone);

interface ISearch {
    date: DateRangeValue
    statusId?: number
    requestType?: string
    baacBranchId?: number,
    baacProvinceOfficeId?: number,
    baacRegionId?: number,
}

interface Ifilter {
    startDate?: string,
    endDate?: string,
    statusId?: number
    requestType?: string
    baacBranchId?: number,
    baacProvinceOfficeId?: number,
    baacRegionId?: number,
}

const ReportRequestStatus: React.FC = () => {
    const [search, setSearch] = useState<ISearch>({ date: [null, null] })
    const [currentSearch, setCurrentSearch] = useState<Ifilter>({});

    const [pagging, setPagging] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [tableData, setTableData] = useState<ReportRequestStatusResult[]>([])

    const [additionalSearch, setAdditionalSearch] = useState<boolean>(false);

    const [regionDropdown, setRegionDropdown] = useState<IBaacRegionMaster[]>([]);
    const [provinceDropdown, setProvinceDropdown] = useState<IBaacProvinceOfficeMaster[]>([]);
    const [branchDropdown, setBranchDropdown] = useState<IBaacBranchMaster[]>([]);

    const [requestTypeDropdown, setRequestTypeDropdown] = useState<IRequestType[]>([]);
    const [statusDropdown, setStatusDropdown] = useState<IStatus[]>([]);

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    const [accessItem, setAccessItem] = useState<number[]>([]);
    const [defaultBranchId, setDefaultBranchId] = useState<number>();

    const getDefaultRange = (): DateRangeValue => {
        const now = dayjs();
        const threeMonthsAgo = now.subtract(3, "month");
        return [threeMonthsAgo, now];
    };

    const buildDateFilterFromRange = (range: DateRangeValue): Pick<Ifilter, "startDate" | "endDate"> => {
        const [start, end] = range;
        return {
            startDate: start ? DateService.dateThai(start.toISOString()) : undefined,
            endDate: end ? DateService.dateThai(end.toISOString()) : undefined,
        };
    };


    useEffect(() => {
        showLoading()
        ReportService.GetRequestStatusDropdown().then((res: IRequestStatusDropdownRes) => {
            const accessibleItem = localStorage.getItem("accessItem");
            const accessibleItemArray: number[] = JSON.parse(accessibleItem ?? "[]");
            if (res) {
                setRequestTypeDropdown(res?.requestType ?? [])
                setStatusDropdown(res?.requestStatus ?? [])
                if (!accessibleItemArray.includes(51)) {
                    setDefaultBranchId(res?.branchId)
                }
            }
            setAccessItem(accessibleItemArray);
            if (accessibleItemArray.includes(51)) {
                setAdditionalSearch(true)
            }
            else {
                setAdditionalSearch(false)
            }
            hideLoading()
        }).catch((err) => {
            error({ title: err.error })
            hideLoading()
        })
    }, []);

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
        const dateFilter = buildDateFilterFromRange(range);

        // ✅ ให้โชว์ในช่องค้นหา
        setSearch(prev => ({
            ...prev,
            date: range,
        }));

        // ✅ filter ล่าสุด (เผื่อ paginate)
        const filter: Ifilter = { ...dateFilter };
        setCurrentSearch(filter);

        const p: IPaggingSearch = { ...pagging, page: 1, filter };
        setPagging(prev => ({ ...prev, page: 1, filter }));

        handleGetData(p);

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);




    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        ReportService.GetRequestStatus(pagging).then(res => {
            setTableData(res.data ?? [])
            setTotalPage(res.total_pages);
            setTotalItem(res.total);
            hideLoading();
        }).catch(err => {
            error({ title: err.error })
            hideLoading();
        })
    };

    // const handleSearch = (pagging: IPaggingSearch, search?: ISearch) => {
    //     const filter: Ifilter = {
    //         startDate: undefined,
    //         endDate: undefined,
    //         baacBranchId: search?.baacBranchId,
    //         baacProvinceOfficeId: search?.baacProvinceOfficeId,
    //         baacRegionId: search?.baacRegionId,
    //         statusId: search?.statusId,
    //         requestType: search?.requestType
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
        const base: Ifilter = {
            baacBranchId: s?.baacBranchId,
            baacProvinceOfficeId: s?.baacProvinceOfficeId,
            baacRegionId: s?.baacRegionId,
            statusId: s?.statusId,
            requestType: s?.requestType,
        };

        const range = s?.date ?? [null, null];
        const isEmptyDate = !range?.[0] && !range?.[1];
        const finalRange = isEmptyDate ? getDefaultRange() : range;

        // ✅ ถ้าไม่ได้เลือกวัน ให้โชว์ default ในช่องด้วย
        if (isEmptyDate) {
            setSearch(prev => ({ ...prev, date: finalRange }));
        }

        const dateFilter = buildDateFilterFromRange(finalRange);

        const filter: Ifilter = {
            ...base,
            ...dateFilter,
        };

        const nextPaging: IPaggingSearch = { ...p, filter };

        setPagging(nextPaging);
        setCurrentSearch(filter);
        handleGetData(nextPaging);
    };


    // const handleSearchClear = () => {
    //     setSearch({
    //         date: [null, null],
    //         baacBranchId: undefined,
    //         baacProvinceOfficeId: undefined,
    //         baacRegionId: undefined,
    //         statusId: undefined,
    //         requestType: undefined
    //     });
    //     const p = { ...pagging, page: 1 };
    //     setPagging(p);
    //     handleGetData(p);
    // }

    const handleSearchClear = () => {
        const range = getDefaultRange();
        const dateFilter = buildDateFilterFromRange(range);

        setSearch({
            date: range, // ✅ กลับ default และโชว์ในช่อง
            baacBranchId: undefined,
            baacProvinceOfficeId: undefined,
            baacRegionId: undefined,
            statusId: undefined,
            requestType: undefined,
        });

        const filter: Ifilter = { ...dateFilter };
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
            baacBranchId: search?.baacBranchId,
            baacProvinceOfficeId: search?.baacProvinceOfficeId,
            baacRegionId: search?.baacRegionId,
            statusId: search?.statusId,
            requestType: search?.requestType
        }
        if (search?.date[0]) {
            filter.startDate = DateService.dateThai(search?.date[0].toISOString())
        }
        if (search?.date[1]) {
            filter.endDate = DateService.dateThai(search?.date[1].toISOString())
        }

        api.downloadFileExcelPost("/api/report/requeststatus/getexcel", 'รายงานสถานะคำขอ.xlsx', { ...pagging, filter: filter })
            .then(res => {
                const link = document.createElement("a");
                link.href = res;
                link.download = `รายงานสถานะคำขอ_${dayjs().format("YYYYMMDDHHmmss")}.xlsx`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                URL.revokeObjectURL(res);
            })
            .catch(err => { error({ title: err.error }) })
    }

    return <div>
        <Layout header="รายงานสถานะคำขอ">
            <div className="space-y-8">
                <PanelSearch>
                    <div className="grid grid-cols-1 md:grid-cols-2 text-[#404040] gap-x-[20px] gap-y-[8px]">
                        <div className="w-full">
                            <BaseForm className="text-[14px]" label="ประเภทคำขอ">
                                <Dropdown data={requestTypeDropdown}
                                    value={search.requestType}
                                    onChange={(value, selected) => {
                                        if (selected) {
                                            handleSearchChange("requestType", selected.requestTypeName)
                                        } else { handleSearchChange("requestType", undefined) }
                                    }}
                                    placeholder="ประเภทคำขอ"
                                    labelKey={"requestTypeNameTh"}
                                    valueKey={"requestTypeName"} />
                            </BaseForm>
                        </div>
                        <div className="w-full">
                            <BaseForm className="text-[14px]" label="สถานะคำขอ">
                                <Dropdown data={statusDropdown}
                                    value={search.statusId}
                                    onChange={(value, selected) => {
                                        if (selected) {
                                            handleSearchChange("statusId", selected.requestStatusId)
                                        } else { handleSearchChange("statusId", undefined) }
                                    }}
                                    placeholder="สถานะคำขอ"
                                    labelKey={"requestStatusName"}
                                    valueKey={"requestStatusId"} />
                            </BaseForm>
                        </div>
                        <div className="w-full">
                            <BaseForm className="text-[14px]" label="วันที่สร้างคำขอ">
                                <DateRangePickerComponent
                                    placeholder={["วันที่เริ่มต้น", "วันที่สิ้นสุด"]}
                                    value={search.date ?? [null, null]}
                                    onChange={(e) => handleSearchChange("date", e)}
                                    onClear={() => handleSearchChange("date", [null, null])}
                                />
                            </BaseForm>
                        </div>
                        {
                            additionalSearch && <>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="ฝสข.">
                                        <Dropdown data={regionDropdown}
                                            value={search.baacRegionId}
                                            onChange={(value, selected) => {
                                                if (selected) {
                                                    handleSearchChange("baacRegionId", selected.baacRegionId)
                                                    handleSearchChange("baacProvinceOfficeId", undefined)
                                                    handleSearchChange("baacBranchId", undefined)
                                                } else {
                                                    handleSearchChange("baacRegionId", undefined)
                                                    handleSearchChange("baacProvinceOfficeId", undefined)
                                                    handleSearchChange("baacBranchId", undefined)
                                                }
                                            }}
                                            onOpen={() => {
                                                ReportService.GetBaacRegionDropdown().then(res => {
                                                    setRegionDropdown(res)
                                                }).catch(err => {
                                                    error({ title: err.error })
                                                })
                                            }}
                                            onClear={() => {
                                                handleSearchChange("baacRegionId", undefined)
                                                handleSearchChange("baacProvinceOfficeId", undefined)
                                                handleSearchChange("baacBranchId", undefined)
                                            }}
                                            placeholder="ฝสข."
                                            labelKey={"regionName"}
                                            valueKey={"baacRegionId"} />
                                    </BaseForm>
                                </div>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="สนจ.">
                                        <Dropdown data={provinceDropdown}
                                            value={search.baacProvinceOfficeId}
                                            onChange={(value, selected) => {
                                                if (selected) {
                                                    handleSearchChange("baacProvinceOfficeId", selected.baacProvinceOfficeId)
                                                    handleSearchChange("baacBranchId", undefined)
                                                } else {
                                                    handleSearchChange("baacProvinceOfficeId", undefined)
                                                    handleSearchChange("baacBranchId", undefined)
                                                }
                                            }}
                                            onOpen={() => {
                                                if (!search.baacRegionId) { setProvinceDropdown([]) }
                                                else {
                                                    ReportService.GetBaacProvinceDropdown(search.baacRegionId).then((res) => {
                                                        setProvinceDropdown(res)
                                                    }).catch((err) => {
                                                        error({ title: err.error })
                                                    })
                                                }
                                            }}
                                            onClear={() => {
                                                handleSearchChange("baacProvinceOfficeId", undefined)
                                                handleSearchChange("baacBranchId", undefined)
                                            }}
                                            placeholder="สนจ."
                                            labelKey={"provinceOfficeName"}
                                            valueKey={"baacProvinceOfficeId"} />
                                    </BaseForm>
                                </div>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="สาขา">
                                        <Dropdown data={branchDropdown}
                                            value={search.baacBranchId}
                                            onChange={(value, selected) => {
                                                if (selected) {
                                                    handleSearchChange("baacBranchId", selected.baacBranchId)
                                                } else { handleSearchChange("baacBranchId", undefined) }
                                            }}
                                            onOpen={() => {
                                                if (!search.baacProvinceOfficeId) { setBranchDropdown([]) }
                                                else {
                                                    ReportService.GetBaacBranchDropdown(search.baacProvinceOfficeId).then((res) => {
                                                        setBranchDropdown(res)
                                                    }).catch((err) => {
                                                        error({ title: err.error })
                                                    })
                                                }
                                            }}
                                            onClear={() => {
                                                handleSearchChange("baacBranchId", undefined)
                                            }}
                                            placeholder="สาขา"
                                            labelKey={"branchName"}
                                            valueKey={"baacBranchId"} />
                                    </BaseForm>
                                </div>
                            </>
                        }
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
                                        handleSearch(pagging, { ...search, baacBranchId: defaultBranchId ? defaultBranchId : search.baacBranchId });
                                    }}
                                />
                            </div>
                        </div>
                    </BaseForm>
                </PanelSearch>
                <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">
                    <DataTableSticky<any>
                        header="รายงานสถานะคำขอ"
                        data={tableData}
                        textSize="text-[20px]"
                        customTHead={
                            <thead className="text-[#ffffff]">
                                <tr>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem] rounded-l-[10px]">เลขที่คำขอ</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">เลขทะเบียนสัญญา</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">ประเภทจดทะเบียน</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">ชื่อผู้ให้หลักประกัน</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">ชื่อลูกหนี้</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">ประเภททรัพย์สิน</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">Collateral No.</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">วันที่สร้างคำขอ</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">สถานะคำขอ</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">วันที่ของสถานะคำขอ</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">ผู้รับผิดชอบ</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">จำนวนเงินสูงสุดที่ตกลงใช้ทรัพย์เป็นประกัน</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem] rounded-r-[10px]">สาขาที่ทำคำขอ</th>
                                </tr>
                            </thead>
                        }
                        columns={[{
                            header: "",
                            key: "dbdRequestFormNumber",
                            class: "whitespace-nowrap text-center px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.dbdRequestFormNumber && data.dbdRequestFormNumber !== ""
                                    ? data.dbdRequestFormNumber
                                    : "-"
                        }, {
                            header: "",
                            key: "requestFormNumber",
                            class: "whitespace-nowrap text-center px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.requestFormNumber && data.requestFormNumber !== ""
                                    ? data.requestFormNumber
                                    : "-"
                        }, {
                            header: "",
                            key: "requestType",
                            class: "text-left whitespace-nowrap text-center px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.requestType && data.requestType !== ""
                                    ? data.requestType
                                    : "-"
                        }, {
                            header: "",
                            key: "collateralOwnerName",
                            class: "whitespace-nowrap  px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.collateralOwnerName && data.collateralOwnerName !== ""
                                    ? data.collateralOwnerName
                                    : "-"
                        }, {
                            header: "",
                            key: "debtorName",
                            class: "whitespace-nowrap px-[1.25rem] py-[0.8rem] ",
                            render: (data) =>
                                data?.debtorName && data.debtorName !== ""
                                    ? data.debtorName
                                    : "-"
                        }, {
                            header: "",
                            key: "assetType",
                            class: "whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.assetType && data.assetType !== ""
                                    ? data.assetType
                                    : "-"
                        }, {
                            header: "",
                            key: "collateralNumber",
                            class: "whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.collateralNumber && data.collateralNumber !== ""
                                    ? data.collateralNumber
                                    : "-"
                        }, {
                            header: "",
                            key: "createDate",
                            type: "datetime",
                            // render: (data) =>
                            //     data?.createDate && data.createDate !== ""
                            //         ? data.createDate
                            //         : "-"
                        }, {
                            header: "",
                            key: "status",
                            class: "whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.status && data.status !== ""
                                    ? data.status
                                    : "-"
                        }, {
                            header: "",
                            key: "statusDate",
                            type: "datetime",
                            // render: (data) =>
                            //     data?.statusDate && data.statusDate !== ""
                            //         ? data.statusDate
                            //         : "-"
                        }, {
                            header: "",
                            key: "assignRM1",
                            class: "whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.assignRM1 && data.assignRM1 !== ""
                                    ? data.assignRM1
                                    : "-"
                        }, {
                            header: "",
                            key: "guaranteeBahtAmount",
                            class: "whitespace-nowrap text-right px-[1.25rem] py-[0.8rem]",
                            type: "currency",
                            render: (data) =>
                                data.guaranteeBahtAmount != null
                                    ? Number(data.guaranteeBahtAmount).toLocaleString("th-TH", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })
                                    : "-",
                        }, {
                            header: "",
                            key: "branchName",
                            class: "whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.branchName && data.branchName !== ""
                                    ? data.branchName
                                    : "-"
                        }]}
                        customButton={
                            <div className="flex gap-[10px]">
                                <div className="w-[100px] h-[40px]">
                                    <Button
                                        text="ดาวน์โหลด"
                                        outline
                                        onClick={() => { handleDownload(pagging, { ...search, baacBranchId: defaultBranchId ? defaultBranchId : search.baacBranchId }) }}
                                    />
                                </div>
                            </div>
                        }
                        onPageChange={(newPage) => {
                            const p = pagging;
                            p.page = newPage;
                            setPagging({ ...pagging, page: newPage });
                            handleSearch(p , { ...search, baacBranchId: defaultBranchId ? defaultBranchId : search.baacBranchId });
                        }}
                        onSizeChange={(newSize) => {
                            const p = pagging;
                            p.page = 1;
                            p.size = newSize;
                            setPagging({ ...pagging, page: 1, size: newSize });
                            handleSearch(p , { ...search, baacBranchId: defaultBranchId ? defaultBranchId : search.baacBranchId });
                            // handleGetData(p);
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

export default ReportRequestStatus