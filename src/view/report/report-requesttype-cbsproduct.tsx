import { useEffect, useState } from "react";
import { IPaggingSearch } from "../../model/common.model";
import { useLoading } from "../../component/ui/loading.component";
import { useToast } from "../../component/ui/toastnotify.component";
import { useDialog } from "../../component/ui/dialog.component";
import DateRangePickerComponent, { DateRangeValue } from "../../component/ui/daterangepicker.component";
import Layout from "../../component/ui/layout.component";
import PanelSearch from "../../component/ui/panelsearch.component";
import BaseForm from "../../component/ui/baseform.component";
import dayjs, { Dayjs } from "dayjs";
import { Button } from "../../component/ui/button.component";
import Dropdown from "../../component/ui/dropdown.component";
import DataTableSticky, { IColumn } from "../../component/ui/datatablesticky.component";
import DateService from "../../service/date.service";
import ReportService from "../../service/report.service";
import { ILoanProductTypeDropdown, ReportCBSProductResult } from "../../model/report/cbsproduct.model";
import { IBaacBranchMaster, IBaacProvinceOfficeMaster, IBaacRegionMaster } from "../../model/master/masterdata.model";
import { api } from "../../service/http.service";

interface ISearch {
    date: DateRangeValue
    cbsLoanProductTypeId?: number
    baacBranchId?: number,
    baacProvinceOfficeId?: number,
    baacRegionId?: number,
}

interface Ifilter {
    startDate?: string,
    endDate?: string,
    baacBranchId?: number,
    baacProvinceOfficeId?: number,
    baacRegionId?: number,
    cbsLoanProductTypeId?: number
}

interface IPaggingWith extends IPaggingSearch {

}

const ReportRequestTypeCBSProduct: React.FC = () => {
    const [search, setSearch] = useState<ISearch>({ date: [null, null] })
    const [currentSearch, setCurrentSearch] = useState<Ifilter>({});

    const [pagging, setPagging] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [tableData, setTableData] = useState<ReportCBSProductResult[]>([])

    const [additionalSearch, setAdditionalSearch] = useState<boolean>(false);

    const [loanProductTypeDropdown, setLoanProductTypeDropdown] = useState<ILoanProductTypeDropdown[]>([]);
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

    const buildFilterFromRange = (range: DateRangeValue): Ifilter => {
        const [start, end] = range;
        return {
            startDate: start ? DateService.dateThai(start.toISOString()) : undefined,
            endDate: end ? DateService.dateThai(end.toISOString()) : undefined,
        };
    };


    useEffect(() => {
        const range = getDefaultRange();
        const defFilter = buildFilterFromRange(range);

        setSearch(prev => ({
            ...prev,
            date: range,
        }));

        setCurrentSearch(defFilter);

        const p = { ...pagging, filter: defFilter };
        setPagging(prev => ({ ...prev, filter: defFilter }));
        handleGetData(p);

    }, []);




    useEffect(() => {
        showLoading()
        ReportService.GetLoanProductDropdown().then((res) => {
            console.log("test2")
            const accessibleItem = localStorage.getItem("accessItem");
            const accessibleItemArray: number[] = JSON.parse(accessibleItem ?? "[]");
            setLoanProductTypeDropdown(res.loanProductType)
            setAccessItem(accessibleItemArray);
            if (accessibleItemArray.includes(46)) {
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
    }, [])




    // useEffect(() => {
    //     // eslint-disable-next-line react-hooks/exhaustive-deps
    // }, []);

    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        ReportService.GetLoanProduct(pagging).then(res => {
            console.log(res)
            setTableData(res.data ?? [])
            setTotalPage(res.total_pages);
            setTotalItem(res.total);
            hideLoading();
        }).catch(err => {
            error({ title: err.error })
            hideLoading();
        })
    };



    const handleSearch = (p: IPaggingSearch, s?: ISearch) => {
        const base: Ifilter = {
            baacBranchId: s?.baacBranchId,
            baacProvinceOfficeId: s?.baacProvinceOfficeId,
            baacRegionId: s?.baacRegionId,
            cbsLoanProductTypeId: s?.cbsLoanProductTypeId,
        };

        const range = s?.date ?? [null, null];

        // ถ้าไม่เลือกวันเลย -> ใช้ default 3 เดือน
        const isEmpty = !range?.[0] && !range?.[1];
        const finalRange = isEmpty ? getDefaultRange() : range;

        // ✅ ถ้า user ไม่เลือกวัน ให้โชว์ default ในช่องด้วย
        if (isEmpty) {
            setSearch(prev => ({ ...prev, date: finalRange }));
        }

        const filter: Ifilter = {
            ...base,
            ...buildFilterFromRange(finalRange),
        };

        setPagging(p);
        setCurrentSearch(filter);
        handleGetData({ ...p, filter });
    };



    const handleSearchClear = () => {
        const range = getDefaultRange();
        const def = buildFilterFromRange(range);

        setSearch({
            date: range, // ✅ โชว์ default
            baacBranchId: undefined,
            baacProvinceOfficeId: undefined,
            baacRegionId: undefined,
            cbsLoanProductTypeId: undefined,
        });

        setCurrentSearch(def);

        const p: IPaggingSearch = { ...pagging, page: 1, sortBy: undefined, order: undefined };
        setPagging({ ...p, filter: def });

        handleGetData({ ...p, filter: def });
    };



    const handleSearchChange = (key: keyof ISearch, value: any) => {
        console.log("handleS")
        setSearch((prev) => ({ ...prev, [key]: value }));
    };


    const customTHead = (<>
        <thead className="text-[#ffffff]">
            <tr>
                <th colSpan={6 + (tableData.length > 0 ? tableData[0].productSums.length : 0)} className="py-[1rem] bg-[#009640] border border-[#ffffff] rounded-t-[10px]">
                    <span className="">{currentSearch.startDate ? DateService.dateText(currentSearch.startDate) : ""} - {currentSearch.endDate ? DateService.dateText(currentSearch.endDate) : ""}</span>
                </th>
            </tr>
            <tr>
                <th className="py-[1rem] bg-[#009640] rounded-bl-[10px] px-[0.7rem] border-l border-[#ffffff]">ฝสข.</th>
                <th className="py-[1rem] bg-[#009640] px-[0.7rem]">สนจ.</th>
                <th className="py-[1rem] bg-[#009640] px-[0.7rem]">สาขา</th>
                <th className="py-[1rem] bg-[#009640] px-[0.7rem]">
                    <p className="whitespace-nowrap">จดทะเบียนใหม่</p>
                    <p className="whitespace-nowrap">(หน่วย:รายการ)</p>
                </th>
                <th className="py-[1rem] bg-[#009640] px-[0.7rem]">
                    <p className="whitespace-nowrap">จดทะเบียนยกเลิก</p>
                    <p className="whitespace-nowrap">(หน่วย:รายการ)</p>
                </th>

                {
                    tableData.length > 0 ? <>
                        {
                            tableData[0].productSums.length !== 0 ? <>
                                <th className="py-[1rem] bg-[#009640] px-[0.7rem]">
                                    <p className="whitespace-nowrap">จดทะเบียนแก้ไข/เปลี่ยนแปลง</p>
                                    <p className="whitespace-nowrap">(หน่วย:รายการ)</p>
                                </th>
                                {
                                    tableData[0].productSums.map((productSum, index) => {
                                        if (index < (tableData[0].productSums.length - 1)) {
                                            return <th className="py-[1rem] bg-[#009640] px-[0.7rem] whitespace-nowrap">
                                                <p className="whitespace-nowrap">{productSum.loanProductSubType}</p>
                                                <p className="whitespace-nowrap">(หน่วย:บาท)</p>
                                            </th>
                                        }
                                        return <th className="py-[1rem] bg-[#009640] rounded-br-[10px] px-[0.7rem] border-r border-[#ffffff] whitespace-nowrap">
                                            <p className="whitespace-nowrap">{productSum.loanProductSubType}</p>
                                            <p className="whitespace-nowrap">(หน่วย:บาท)</p>
                                        </th>
                                    })
                                }
                            </>
                                :
                                <th className="py-[1rem] bg-[#009640] rounded-br-[10px] px-[0.7rem] border-r border-[#ffffff]">
                                    <p className="whitespace-nowrap">จดทะเบียนแก้ไข/เปลี่ยนแปลง</p>
                                    <p className="whitespace-nowrap">(หน่วย:รายการ)</p>
                                </th>
                        }
                    </>
                        :
                        <th className="py-[1rem] bg-[#009640] rounded-br-[10px] px-[0.7rem] border-r border-[#ffffff]">
                            <p className="whitespace-nowrap">จดทะเบียนแก้ไข/เปลี่ยนแปลง</p>
                            <p className="whitespace-nowrap">(หน่วย:บาท)</p>
                        </th>
                }
            </tr>
        </thead>
    </>)

    const colums: IColumn<any>[] = [
        {
            header: "",
            key: "regionName",
            class: "text-center whitespace-nowrap px-[0.7rem]"
        },
        {
            header: "",
            key: "provinceName",
            class: "text-center whitespace-nowrap px-[0.7rem]"
        },
        {
            header: "",
            key: "branchName",
            class: "text-center whitespace-nowrap px-[0.7rem]"
        },
        {
            header: "",
            key: "newCount",
            class: "text-center whitespace-nowrap px-[0.7rem]"
        },
        {
            header: "",
            key: "changeCount",
            class: "text-center whitespace-nowrap px-[0.7rem]"
        },
        {
            header: "",
            key: "cancelCount",
            class: "text-center whitespace-nowrap px-[0.7rem]"
        },
    ]

    if (tableData.length > 0) {
        tableData[0].productSums.forEach((item, index) => {
            colums.push({
                header: "",
                key: "x",
                class: "text-center whitespace-nowrap px-[0.7rem]",
                render: (data) => {
                    const value = data?.productSums?.[index]?.guaranteeAmount

                    return (
                        <>
                            {value != null
                                ? Number(value).toLocaleString("th-TH", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })
                                : "-"}
                        </>
                    )
                }

            })
            console.log('colums', colums)
        })
    }

    const handleDownload = (pagging: IPaggingSearch, search?: ISearch) => {
        const filter: Ifilter = {
            startDate: undefined,
            endDate: undefined,
            baacBranchId: search?.baacBranchId,
            baacProvinceOfficeId: search?.baacProvinceOfficeId,
            baacRegionId: search?.baacRegionId,
            cbsLoanProductTypeId: search?.cbsLoanProductTypeId
        }
        if (search?.date[0]) {
            filter.startDate = DateService.dateThai(search?.date[0].toISOString())
        }
        if (search?.date[1]) {
            filter.endDate = DateService.dateThai(search?.date[1].toISOString())
        }

        api.downloadFileExcelPost("/api/report/loanproduct/getexcel", 'loanproduct.xlsx', { ...pagging, filter: filter })
            .then(res => {
                const link = document.createElement("a");
                link.href = res;
                link.download = `รายงานตามประเภทคำขอ และประเภทผลิตภัณฑ์สินเชื่อ_${dayjs().format("YYYYMMDDHHmmss")}.xlsx`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                URL.revokeObjectURL(res);
            })
            .catch(err => { error({ title: err.error }) })
    }

    return <div>
        <Layout header="รายงานตามประเภทคำขอ และประเภทผลิตภัณฑ์สินเชื่อ">
            <div className="space-y-8">
                <PanelSearch>
                    <div className="grid grid-cols-1 md:grid-cols-2 text-[#404040] gap-x-[20px] gap-y-[8px]">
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
                        <div className="w-full">
                            <BaseForm className="text-[14px]" label="ประเภทผลิตภัณฑ์">
                                <Dropdown data={loanProductTypeDropdown}
                                    value={search.cbsLoanProductTypeId}
                                    onChange={(value, selected) => {
                                        if (selected) {
                                            handleSearchChange("cbsLoanProductTypeId", selected.cbsLoanProductTypeId)
                                        } else { handleSearchChange("cbsLoanProductTypeId", undefined) }
                                    }}
                                    placeholder="ประเภทผลิตภัณฑ์"
                                    labelKey={"cbsLoanProductTypeName"}
                                    valueKey={"cbsLoanProductTypeId"} />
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
                        header="รายงานตามประเภทคำขอ และประเภทผลิตภัณฑ์สินเชื่อ"
                        data={tableData}
                        customTHead={customTHead}
                        columns={colums}
                        textSize="text-[20px]"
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
                            handleSearch(p, { ...search, baacBranchId: defaultBranchId ? defaultBranchId : search.baacBranchId });
                        }}
                        onSizeChange={(newSize) => {
                            const p = pagging;
                            p.page = 1;
                            p.size = newSize;
                            setPagging({ ...pagging, page: 1, size: newSize });
                            handleSearch(p, { ...search, baacBranchId: defaultBranchId ? defaultBranchId : search.baacBranchId });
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

export default ReportRequestTypeCBSProduct