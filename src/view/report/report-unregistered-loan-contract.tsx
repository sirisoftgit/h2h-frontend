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
import { IReportBranchRes, IReportRegionRes } from "../../model/report/mis.model"
import { useAuth } from "../../auth/authcontext"

interface ISearch {
    date: DateRangeValue
    baacBranchId?: number,
    baacProvinceOfficeId?: number,
    baacRegionId?: number,
}

interface Ifilter {
    baacBranchId?: number,
    baacProvinceOfficeId?: number,
    baacRegionId?: number,
}

const ReportUnregisteredLoanContract: React.FC = () => {
    const [search, setSearch] = useState<ISearch>({ date: [null, null] })
    const [currentSearch, setCurrentSearch] = useState<Ifilter>({});

    const [pagging, setPagging] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });
    const [paggingBranch, setPaggingBranch] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [totalPageBranch, setTotalPageBranch] = useState<number>(0);
    const [totalItemBranch, setTotalItemBranch] = useState<number>(0);

    const [branchData, setBranchData] = useState<IReportBranchRes[]>([])

    const [regionData, setRegionData] = useState<IReportRegionRes[]>([])

    const [additionalSearchRegion, setAdditionalSearchRegion] = useState<boolean>(false);

    const [additionalSearchBranch, setAdditionalSearchBranch] = useState<boolean>(false);

    const [assetDropdown, setAssetDropdown] = useState<IReportAssetTypeDropdown[]>([]);
    const [regionDropdown, setRegionDropdown] = useState<IBaacRegionMaster[]>([]);
    const [provinceDropdown, setProvinceDropdown] = useState<IBaacProvinceOfficeMaster[]>([]);
    const [branchDropdown, setBranchDropdown] = useState<IBaacBranchMaster[]>([]);

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    const [accessItem, setAccessItem] = useState<number[]>([]);
    const [defaultBranchId, setDefaultBranchId] = useState<number>();

    const { currentUserData } = useAuth();



    // useEffect(() => {
    //     showLoading()
    //     ReportService.GetDebtorDropdown().then((res) => {
    //         console.log(res)
    //         const accessibleItem = localStorage.getItem("accessItem");
    //         const accessibleItemArray: number[] = JSON.parse(accessibleItem ?? "[]");
    //         setAssetDropdown(res.assetType)
    //         setAccessItem(accessibleItemArray);
    //         console.log('accessibleItemArray', accessibleItemArray)
    //         if (accessibleItemArray.includes(55)) {
    //             setAdditionalSearchBranch(true)
    //         }
    //         else {
    //             setDefaultBranchId(res.branchId)
    //         }

    //         if (accessibleItemArray.includes(54)) {
    //             setAdditionalSearchRegion(true)
    //         }

    //         hideLoading()
    //     }).catch((err) => {
    //         error({ title: err.error })
    //         hideLoading()
    //     })
    // }, []);


    useEffect(() => {
        const p: IPaggingSearch = {
            ...pagging,
            page: 1,
            filter: currentSearch ?? {},
        };

        const accessibleItem = localStorage.getItem("accessItem");
        const accessibleItemArray: number[] = JSON.parse(accessibleItem ?? "[]");

        if (accessibleItemArray.includes(55)) {
            setAdditionalSearchBranch(true)
        }
        if (accessibleItemArray.includes(54)) {
            setAdditionalSearchRegion(true)
        }

        setPagging(p);
        setPaggingBranch(p);
        handleGetRegion(p);
        handleGetBranch(p);

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);




    // const handleGetData = (pagging: IPaggingSearch) => {
    //     showLoading();
    //     ReportService.GetRegion(pagging).then(res => {
    //         setRegionData(res.data ?? [])
    //         setTotalPage(res.total_pages);
    //         setTotalItem(res.total);
    //         hideLoading();
    //     }).catch(err => {
    //         error({ title: err.error })
    //         hideLoading();
    //     })

    //     ReportService.GetBranch(pagging).then(res => {
    //         setBranchData(res.data ?? [])
    //         setTotalPageBranch(res.total_pages);
    //         setTotalItemBranch(res.total);
    //         hideLoading();
    //     }).catch(err => {
    //         error({ title: err.error })
    //         hideLoading();
    //     })
    // };

    const handleGetRegion = (p: IPaggingSearch) => {
        showLoading();
        ReportService.GetRegion(p)
            .then(res => {
                setRegionData(res.data ?? []);
                setTotalPage(res.total_pages);
                setTotalItem(res.total);
            })
            .finally(hideLoading);
    };

    const handleGetBranch = (p: IPaggingSearch) => {
        showLoading();
        ReportService.GetBranch(p)
            .then(res => {
                setBranchData(res.data ?? []);
                setTotalPageBranch(res.total_pages);
                setTotalItemBranch(res.total);
            })
            .finally(hideLoading);
    };


    const handleSearch = (p: IPaggingSearch, s?: ISearch) => {

        const base: Ifilter = {
            baacBranchId: s?.baacBranchId,
            baacProvinceOfficeId: s?.baacProvinceOfficeId,
            baacRegionId: s?.baacRegionId,
        };

        let dateFilter: Partial<Ifilter> = {};


        const filter: Ifilter = {
            ...base,
            ...dateFilter,
        };

        const regionP = { ...p, page: 1, filter };
        const branchP = { ...p, page: 1, filter };

        setPagging(regionP);
        setPaggingBranch(branchP)

        setCurrentSearch(filter);

        handleGetRegion(regionP);
        handleGetBranch(branchP);

    };


    const handleSearchClear = () => {
        setSearch({
            date: [null, null], // ไม่ต้อง default
            baacBranchId: undefined,
            baacProvinceOfficeId: undefined,
            baacRegionId: undefined,
        });

        const p: IPaggingSearch = {
            ...pagging,
            page: 1,
            sortBy: undefined,
            order: undefined,
            filter: {},
        };

        setPagging(p);
        setPaggingBranch(p)
        setCurrentSearch({});
        handleGetRegion(p);
        handleGetBranch(p);
    };


    const handleSearchChange = (key: keyof ISearch, value: any) => {
        setSearch((prev) => ({ ...prev, [key]: value }));
    };

    const handleDownloadRegion = (pagging: IPaggingSearch, search?: ISearch) => {
        const filter: Ifilter = {
            baacBranchId: search?.baacBranchId,
            baacProvinceOfficeId: search?.baacProvinceOfficeId,
            baacRegionId: search?.baacRegionId,
        }


        api.downloadFileExcelPost("/api/report/miscount/getexcel", 'รายงานบัญชีเงินกู้ที่ยังไม่ดำเนินการ (ฝสข./สนจ.).xlsx', { ...pagging, filter: filter })
            .then(res => {
                const link = document.createElement("a");
                link.href = res;
                link.download = `รายงานบัญชีเงินกู้ที่ยังไม่ดำเนินการ (ฝสข./สนจ.)_${dayjs().format("YYYYMMDDHHmmss")}.xlsx`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                URL.revokeObjectURL(res);
            })
            .catch(err => { error({ title: err.error }) })
    }

    const handleDownloadBranch = (pagging: IPaggingSearch, search?: ISearch) => {
        const filter: Ifilter = {
            baacBranchId: search?.baacBranchId,
            baacProvinceOfficeId: search?.baacProvinceOfficeId,
            baacRegionId: search?.baacRegionId,
        }


        api.downloadFileExcelPost("/api/report/misdetail/getexcel", 'รายงานบัญชีเงินกู้ที่ยังไม่ดำเนินการ (สาขา).xlsx', { ...pagging, filter: filter })
            .then(res => {
                const link = document.createElement("a");
                link.href = res;
                link.download = `รายงานบัญชีเงินกู้ที่ยังไม่ดำเนินการ (สาขา)_${dayjs().format("YYYYMMDDHHmmss")}.xlsx`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                URL.revokeObjectURL(res);
            })
            .catch(err => { error({ title: err.error }) })
    }

    const IsRegion = currentUserData.role === "Report Viewer (ฝสข.)"

    const IsProvince = currentUserData.role === "Report Viewer (สนจ.)"


    // console.log("currentUserData.baacProvinceId",currentUserData.baacProvinceId)

    return <div>
        <Layout header="รายงานบัญชีเงินกู้ที่ยังไม่ดำเนินการ">
            <div className="space-y-8">
                {
                    (additionalSearchBranch || additionalSearchRegion) && <>
                        <PanelSearch>
                            <div className="grid grid-cols-1 md:grid-cols-2 text-[#404040] gap-x-[20px] gap-y-[8px]">
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="ฝสข.">
                                        <Dropdown data={regionDropdown}
                                            value={IsRegion || IsProvince
                                                ? currentUserData.regionName
                                                : search.baacRegionId
                                            }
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
                                            valueKey={"baacRegionId"}
                                            disabled={IsRegion || IsProvince}
                                        />
                                    </BaseForm>
                                </div>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="สนจ.">
                                        <Dropdown data={provinceDropdown}
                                            value={IsProvince
                                                ? currentUserData.provinceName
                                                : search.baacProvinceOfficeId
                                            }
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
                                                const regionId = search.baacRegionId || currentUserData.baacRegionId

                                                if (!regionId) {
                                                    setProvinceDropdown([])
                                                } else {
                                                    ReportService.GetBaacProvinceDropdown(regionId).then((res) => {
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
                                            valueKey={"baacProvinceOfficeId"}
                                            disabled={IsProvince}
                                        />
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
                                                const provinceId = search.baacProvinceOfficeId || currentUserData.baacProvinceId;

                                                if (!provinceId) {
                                                    setBranchDropdown([]);
                                                    return;
                                                } else {
                                                    ReportService.GetBaacBranchDropdown(provinceId)
                                                        .then((res) => {
                                                            setBranchDropdown(res);
                                                        })
                                                        .catch((err) => {
                                                            error({ title: err.error });
                                                        });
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
                    </>
                }
                {
                    (additionalSearchBranch || additionalSearchRegion) &&
                    <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">


                        <DataTableSticky<any>
                            header="รายงานบัญชีเงินกู้ที่ยังไม่ดำเนินการ (ฝสข./สนจ.)"
                            data={regionData}
                            textSize="text-[20px]"
                            customTHead={<thead className="text-[#ffffff]">
                                <tr>
                                    <th className="whitespace-nowrap bg-[#009640] rounded-l-[10px] px-[0.7rem] py-[1rem] ">ลำดับที่</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">ฝสข.</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">สนจ.</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">สาขา</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem] rounded-r-[10px]">จำนวนบัญชี (หน่วย:รายการ)</th>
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
                                key: "regionShortName",
                                class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                                render: (data) =>
                                    data?.regionShortName && data.regionShortName !== ""
                                        ? data.regionShortName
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
                                key: "loanContractCount",
                                class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                                render: (data) =>
                                    data?.loanContractCount && data.loanContractCount !== ""
                                        ? data.loanContractCount
                                        : "-"
                            }]}
                            customButton={
                                <div className="flex gap-[10px]">
                                    <div className="w-[100px] h-[40px]">
                                        <Button
                                            text="ดาวน์โหลด"
                                            outline
                                            onClick={() => { handleDownloadRegion(pagging, { ...search, baacBranchId: defaultBranchId ? defaultBranchId : search.baacBranchId }) }}
                                        />
                                    </div>
                                </div>
                            }
                            onPageChange={(newPage) => {
                                const p = {
                                    ...pagging,
                                    page: newPage,
                                    filter: currentSearch,
                                };
                                setPagging(p);
                                handleGetRegion(p);
                            }}
                            onSizeChange={(newSize) => {
                                const p = {
                                    ...pagging,
                                    page: 1,
                                    size: newSize,
                                    filter: currentSearch, // ✅ ใช้ filter เดิม
                                };

                                setPagging(p);
                                handleGetRegion(p);
                            }}
                            totalItem={totalItem}
                            totalPage={totalPage}
                            page={pagging.page}
                            itemsPerPage={pagging.size}
                        />

                    </div>
                }
                {
                    (additionalSearchBranch || !additionalSearchRegion) &&
                    <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">

                        <DataTableSticky<any>
                            header="รายงานบัญชีเงินกู้ที่ยังไม่ดำเนินการ (สาขา)"
                            data={branchData}
                            textSize="text-[20px]"
                            customTHead={<thead className="text-[#ffffff]">
                                <tr>
                                    <th className="whitespace-nowrap bg-[#009640] rounded-l-[10px] px-[0.7rem] py-[1rem]">ลำดับที่</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">ฝสข.</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">สนจ.</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">สาขา</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">CIF</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">ชื่อ-นามสกุล</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">เลขที่บัญชี</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem]">วงเงินกู้</th>
                                    <th className="whitespace-nowrap bg-[#009640] px-[0.7rem] py-[1rem] rounded-r-[10px]">วันที่ครบกำหนดชำระ</th>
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
                                key: "regionShortName",
                                class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                                render: (data) =>
                                    data?.regionShortName && data.regionShortName !== ""
                                        ? data.regionShortName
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
                                key: "cif",
                                class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                                render: (data) =>
                                    data?.cif && data.cif !== ""
                                        ? data.cif
                                        : "-"
                            }, {
                                header: "",
                                key: "customerName",
                                class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                                render: (data) =>
                                    data?.customerName && data.customerName !== ""
                                        ? data.customerName
                                        : "-"
                            }, {
                                header: "",
                                key: "cid",
                                class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                                render: (data) =>
                                    data?.cid && data.cid !== ""
                                        ? data.cid
                                        : "-"
                            }, {
                                header: "",
                                key: "creditLimit",
                                class: "text-right whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                                render: (data) =>
                                    data.creditLimit != null
                                        ? Number(data.creditLimit).toLocaleString("th-TH", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })
                                        : "-",
                            }, {
                                header: "",
                                key: "maturityDate",
                                type: "datetime",
                                class: "text-center whitespace-nowrap px-[1.25rem] py-[0.8rem]",
                                render: (data) =>
                                    data?.maturityDate
                                        ? DateService.date(data.maturityDate)
                                        : "-"
                            }]}
                            customButton={
                                <div className="flex gap-[10px]">
                                    <div className="w-[100px] h-[40px]">
                                        <Button
                                            text="ดาวน์โหลด"
                                            outline
                                            onClick={() => { handleDownloadBranch(paggingBranch, { ...search, baacBranchId: defaultBranchId ? defaultBranchId : search.baacBranchId }) }}
                                        />
                                    </div>
                                </div>
                            }
                            onPageChange={(newPage) => {
                                const p = {
                                    ...paggingBranch,
                                    page: newPage,
                                    filter: currentSearch,
                                };

                                setPaggingBranch(p);
                                handleGetBranch(p);
                            }}
                            onSizeChange={(newSize) => {
                                const p = {
                                    ...paggingBranch,
                                    page: 1,
                                    size: newSize,
                                    filter: currentSearch,
                                };

                                setPaggingBranch(p);
                                handleGetBranch(p);
                            }}
                            totalItem={totalItemBranch}
                            totalPage={totalPageBranch}
                            page={paggingBranch.page}
                            itemsPerPage={paggingBranch.size}
                        />

                    </div>
                }
            </div>
        </Layout>
    </div>
}

export default ReportUnregisteredLoanContract