import { useEffect, useState } from "react"
import DateRangePickerComponent, { DateRangeValue } from "../../component/ui/daterangepicker.component"
import { IPaggingSearch } from "../../model/common.model"
import { useDialog } from "../../component/ui/dialog.component"
import { useToast } from "../../component/ui/toastnotify.component"
import { useLoading } from "../../component/ui/loading.component"
import Layout from "../../component/ui/layout.component"
import PanelSearch from "../../component/ui/panelsearch.component"
import BaseForm from "../../component/ui/baseform.component"
import dayjs, { Dayjs } from "dayjs";
import Dropdown from "../../component/ui/dropdown.component"
import { Button } from "../../component/ui/button.component"
import DataTableSticky from "../../component/ui/datatablesticky.component"
import { IBaacBranchMaster, IBaacProvinceOfficeMaster, IBaacRegionMaster } from "../../model/master/masterdata.model"
import DateService from "../../service/date.service"
import ReportService from "../../service/report.service"
import { IReportAssetTypeDropdown, ReportDebtorResult } from "../../model/report/debtor.model"
import { api } from "../../service/http.service";
import { data } from "react-router-dom"

interface ISearch {
    date: DateRangeValue
    assetTypeId?: number,
    baacBranchId?: number,
    baacProvinceOfficeId?: number,
    baacRegionId?: number,
}

interface Ifilter {
    startDate?: string,
    endDate?: string,
    assetTypeId?: number,
    baacBranchId?: number,
    baacProvinceOfficeId?: number,
    baacRegionId?: number,
}

const ReportDebtorAccount: React.FC = () => {
    const [search, setSearch] = useState<ISearch>({ date: [null, null] })
    const [currentSearch, setCurrentSearch] = useState<Ifilter>({});

    const [pagging, setPagging] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [tableData, setTableData] = useState<ReportDebtorResult[]>([])

    const [additionalSearch, setAdditionalSearch] = useState<boolean>(false);

    const [assetDropdown, setAssetDropdown] = useState<IReportAssetTypeDropdown[]>([]);
    const [regionDropdown, setRegionDropdown] = useState<IBaacRegionMaster[]>([]);
    const [provinceDropdown, setProvinceDropdown] = useState<IBaacProvinceOfficeMaster[]>([]);
    const [branchDropdown, setBranchDropdown] = useState<IBaacBranchMaster[]>([]);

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

    const buildFilterFromRange = (range: DateRangeValue): Pick<Ifilter, "startDate" | "endDate"> => {
        const [start, end] = range;
        return {
            startDate: start ? DateService.dateThai(start.toISOString()) : undefined,
            endDate: end ? DateService.dateThai(end.toISOString()) : undefined,
        };
    };


    useEffect(() => {
        showLoading()
        ReportService.GetDebtorDropdown().then((res) => {
            console.log(res)
            const accessibleItem = localStorage.getItem("accessItem");
            const accessibleItemArray: number[] = JSON.parse(accessibleItem ?? "[]");
            setAssetDropdown(res.assetType)
            setAccessItem(accessibleItemArray);
            console.log('accessibleItemArray', accessibleItemArray)
            if (accessibleItemArray.includes(48)) {
                setAdditionalSearch(true)
            }
            else {
                setDefaultBranchId(res.branchId)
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
        const dateFilter = buildFilterFromRange(range);

        // ให้ช่องค้นหาโชว์ default
        setSearch(prev => ({
            ...prev,
            date: range,
        }));

        // เก็บ filter ปัจจุบันไว้ใช้ตอน paginate
        const filter: Ifilter = {
            ...(currentSearch ?? {}),
            ...dateFilter,
        };
        setCurrentSearch(filter);

        const p: IPaggingSearch = { ...pagging, page: 1, filter };
        setPagging(prev => ({ ...prev, page: 1, filter }));

        handleGetData(p);

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);



    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        ReportService.GetDebtor(pagging).then(res => {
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
    //         assetTypeId: search?.assetTypeId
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
            assetTypeId: s?.assetTypeId,
        };

        const range = s?.date ?? [null, null];
        const isEmptyDate = !range?.[0] && !range?.[1];

        const finalRange = isEmptyDate ? getDefaultRange() : range;

        // ถ้าไม่ได้เลือกวัน ให้โชว์ default ในช่องด้วย
        if (isEmptyDate) {
            setSearch(prev => ({ ...prev, date: finalRange }));
        }

        const dateFilter = buildFilterFromRange(finalRange);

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
    //         assetTypeId: undefined
    //     });
    //     const p = { ...pagging, page: 1 };
    //     setPagging(p);
    //     handleGetData(p);
    // }

    const handleSearchClear = () => {
        const range = getDefaultRange();
        const dateFilter = buildFilterFromRange(range);

        setSearch({
            date: range, // ✅ กลับ default และโชว์ในช่อง
            baacBranchId: undefined,
            baacProvinceOfficeId: undefined,
            baacRegionId: undefined,
            assetTypeId: undefined,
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
        setSearch((prev) => ({ ...prev, [key]: value }));
    };

    const handleDownload = (pagging: IPaggingSearch, search?: ISearch) => {
        const filter: Ifilter = {
            startDate: undefined,
            endDate: undefined,
            baacBranchId: search?.baacBranchId,
            baacProvinceOfficeId: search?.baacProvinceOfficeId,
            baacRegionId: search?.baacRegionId,
            assetTypeId: search?.assetTypeId
        }
        if (search?.date[0]) {
            filter.startDate = DateService.dateThai(search?.date[0].toISOString())
        }
        if (search?.date[1]) {
            filter.endDate = DateService.dateThai(search?.date[1].toISOString())
        }

        api.downloadFileExcelPost("/api/report/debtor/getexcel", 'รายงานบัญชีเงินกู้/หนังสือค้ำประกันใกล้ครบกำหนดชำระ.xlsx', { ...pagging, filter: filter })
            .then(res => {
                const link = document.createElement("a");
                link.href = res;
                link.download = `รายงานบัญชีเงินกู้/หนังสือค้ำประกันใกล้ครบกำหนดชำระ_${dayjs().format("YYYYMMDDHHmmss")}.xlsx`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                URL.revokeObjectURL(res);
            })
            .catch(err => { error({ title: err.error }) })
    }

    return <div>
        <Layout header="รายงานบัญชีเงินกู้/หนังสือค้ำประกันใกล้ครบกำหนดชำระ">
            <div className="space-y-8">
                <PanelSearch>
                    <div className="grid grid-cols-1 md:grid-cols-2 text-[#404040] gap-x-[20px] gap-y-[8px]">
                        <div className="w-full">
                            <BaseForm className="text-[14px]" label="วันที่ครบกำหนดชำระ">
                                <DateRangePickerComponent
                                    placeholder={["วันที่เริ่มต้น", "วันที่สิ้นสุด"]}
                                    value={search.date ?? [null, null]}
                                    onChange={(e) => handleSearchChange("date", e)}
                                    onClear={() => handleSearchChange("date", [null, null])}
                                    maxRangeMonths={3}
                                />
                            </BaseForm>
                        </div>
                        <div className="w-full">
                            <BaseForm className="text-[14px]" label="ประเภทหลักประกัน">
                                <Dropdown data={assetDropdown}
                                    value={search.assetTypeId}
                                    onChange={(value, selected) => {
                                        if (selected) {
                                            handleSearchChange("assetTypeId", selected.assetTypeId)
                                        } else { handleSearchChange("assetTypeId", undefined) }
                                    }}
                                    placeholder="ประเภทหลักประกัน"
                                    labelKey={"assetTypeName"}
                                    valueKey={"assetTypeId"} />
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
                        header="รายงานบัญชีเงินกู้/หนังสือค้ำประกันใกล้ครบกำหนดชำระ"
                        data={tableData}
                        customTHead={<thead className="text-[#ffffff]">
                            <tr>
                                <th className="whitespace-nowrap bg-[#009640] rounded-l-[10px] px-[0.7rem]">ลำดับที่</th>
                                <th className="whitespace-nowrap bg-[#009640] px-[0.7rem]">ฝสข.</th>
                                <th className="whitespace-nowrap bg-[#009640] px-[0.7rem]">สนจ.</th>
                                <th className="whitespace-nowrap bg-[#009640] px-[0.7rem]">สาขา</th>
                                <th className="whitespace-nowrap bg-[#009640] px-[0.7rem]">ชื่อ-นามสกุล</th>
                                <th className="whitespace-nowrap bg-[#009640] px-[0.7rem]">CIF</th>
                                <th className="whitespace-nowrap bg-[#009640] px-[0.7rem]">ประเภทหลักประกัน</th>
                                <th className="whitespace-nowrap bg-[#009640] px-[0.7rem]">ประเภทสิ่งปลูกสร้าง</th>
                                <th className="bg-[#009640] px-[0.7rem] py-[0.8rem]">
                                    <p className="whitespace-nowrap">
                                        รายละเอียดหลักประกัน

                                    </p>
                                    <p>
                                        (กรณีประเภทหลักประกัน:อื่นๆ)
                                    </p>
                                </th>
                                <th className="whitespace-nowrap bg-[#009640] px-[0.7rem]">เลขที่บัญชีเงินกู้</th>
                                <th className="whitespace-nowrap bg-[#009640] px-[0.7rem]">เลขที่สัญญาหลักประกันทางธุรกิจ</th>
                                <th className="whitespace-nowrap bg-[#009640] px-[0.7rem]">วงเงินกู้</th>
                                <th className="whitespace-nowrap bg-[#009640] rounded-r-[10px] px-[0.7rem]">วันที่ครบกำหนดชำระ</th>
                            </tr>
                        </thead>}
                        columns={[{
                            header: "",
                            key: "x",
                            render: (data, index) => {
                                return <p className="text-center">
                                    {(pagging.size * (pagging.page - 1)) + (index + 1)}
                                </p>
                            }
                        },
                        {
                            header: "",
                            key: "regionName",
                            class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.regionName && data.regionName !== ""
                                    ? data.regionName
                                    : "-"
                        }, {
                            header: "",
                            key: "provinceName",
                            class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.provinceName && data.provinceName !== ""
                                    ? data.provinceName
                                    : "-"
                        }, {
                            header: "",
                            key: "branchName",
                            class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.branchName && data.branchName !== ""
                                    ? data.branchName
                                    : "-"
                        }, {
                            header: "",
                            key: "fullName",
                            class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.fullName && data.fullName !== ""
                                    ? data.fullName
                                    : "-"
                        }, {
                            header: "",
                            key: "cif",
                            class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.cif && data.cif !== ""
                                    ? data.cif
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
                            key: "buildingType",
                            class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.buildingType && data.buildingType !== ""
                                    ? data.buildingType
                                    : "-"
                        }, {
                            header: "",
                            key: "otherAsset",
                            class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.otherAsset && data.otherAsset !== ""
                                    ? data.otherAsset
                                    : "-"
                        }, {
                            header: "",
                            key: "loanContractNumber",
                            class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.loanContractNumber && data.loanContractNumber !== ""
                                    ? data.loanContractNumber
                                    : "-"
                        }, {
                            header: "",
                            key: "requestFormNumber",
                            class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data?.requestFormNumber && data.requestFormNumber !== ""
                                    ? data.requestFormNumber
                                    : "-"
                        }, {
                            header: "",
                            key: "creditLimit",
                            class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                            render: (data) =>
                                data.creditLimit != null
                                    ? Number(data.creditLimit).toLocaleString("th-TH", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })
                                    : "-",
                        }, {
                            header: "",
                            key: "loanAccountCloseDate",
                            type: "datetime",
                            render: (data) =>
                                data?.loanAccountCloseDate
                                    ? DateService.date(data.loanAccountCloseDate)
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
}

export default ReportDebtorAccount