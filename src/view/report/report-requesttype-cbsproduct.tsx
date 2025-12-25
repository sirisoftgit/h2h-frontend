import { useEffect, useState } from "react";
import { IPaggingSearch } from "../../model/common.model";
import { useLoading } from "../../component/ui/loading.component";
import { useToast } from "../../component/ui/toastnotify.component";
import { useDialog } from "../../component/ui/dialog.component";
import DateRangePickerComponent, { DateRangeValue } from "../../component/ui/daterangepicker.component";
import Layout from "../../component/ui/layout.component";
import PanelSearch from "../../component/ui/panelsearch.component";
import BaseForm from "../../component/ui/baseform.component";
import { Button } from "../../component/ui/button.component";
import Dropdown from "../../component/ui/dropdown.component";
import DataTableSticky, { IColumn } from "../../component/ui/datatablesticky.component";
import DateService from "../../service/date.service";

interface ISearch {
    date: DateRangeValue
    productType?: any
    baacRegion?: any
    baacProvince?: any
    baacBranch?: any
}

interface IPaggingWith extends IPaggingSearch {

}

const ReportRequestTypeCBSProduct: React.FC = () => {
    const [search, setSearch] = useState<ISearch>({ date: [null, null] })
    const [currentSearch, setCurrentSearch] = useState<ISearch>({ date: [null, null] });

    const [pagging, setPagging] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [tableData, setTableData] = useState<any[]>([])

    const [additionalSearch, setAdditionalSearch] = useState<boolean>(true);


    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    useEffect(() => {
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        hideLoading()
    };

    const handleSearch = (pagging: IPaggingSearch, search?: ISearch) => {
        setPagging(pagging);
        if (search) setCurrentSearch(search);
        handleGetData({ ...pagging, filter: search ? search : currentSearch });
    };

    const handleSearchClear = () => {
        setSearch({ date: [null, null] });
    }

    const handleSearchChange = (key: keyof ISearch, value: any) => {
        console.log(value)
        setSearch((prev) => ({ ...prev, [key]: value }));
    };

    const exampleData = [
        {
            "regionName": "",
            "provinceName": "",
            "branchName": "สาขาเพชรบูรณ์",
            "newCount": 3,
            "changeCount": 7,
            "cancelCount": 0,
            "productSums": [
                {
                    "loanProductSubType": "Unknown (ID: 1)",
                    "guaranteeAmount": 189000
                },
                {
                    "loanProductSubType": "Unknown (ID: 15)",
                    "guaranteeAmount": 128000000
                },
                {
                    "loanProductSubType": "Unknown (ID: 46)",
                    "guaranteeAmount": 1000000
                },
                {
                    "loanProductSubType": "Unknown (ID: 23)",
                    "guaranteeAmount": 0
                }
            ]
        }
    ]

    const customTHead = (<>
        <thead className="text-[#ffffff]">
            <tr>
                <th colSpan={6 + (exampleData[0].productSums.length)} className="py-[1rem] bg-[#009640] border border-[#ffffff] rounded-t-[10px]">
                    <span className="">{currentSearch.date[0]? DateService.dateText(currentSearch.date[0].toISOString()):""} - {currentSearch.date[1]? DateService.dateText(currentSearch.date[1].toISOString()):""}</span>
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
                    exampleData ? <>
                        {
                            exampleData[0].productSums.length !== 0 ? <>
                                <th className="py-[1rem] bg-[#009640] px-[0.7rem]">
                                    <p className="whitespace-nowrap">จดทะเบียนแก้ไข/เปลี่ยนแปลง</p>
                                    <p className="whitespace-nowrap">(หน่วย:รายการ)</p>
                                </th>
                                {
                                    exampleData[0].productSums.map((productSum, index) => {
                                        if (index < (exampleData[0].productSums.length - 1)) {
                                            return <th className="py-[1rem] bg-[#009640] px-[0.7rem]">
                                                {productSum.loanProductSubType}
                                            </th>
                                        }
                                        return <th className="py-[1rem] bg-[#009640] rounded-br-[10px] px-[0.7rem] border-r border-[#ffffff]">
                                            {productSum.loanProductSubType}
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
                            <p className="whitespace-nowrap">(หน่วย:รายการ)</p>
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

    if (exampleData) {
        exampleData[0].productSums.forEach((item, index) => {
            colums.push({
                header: "",
                key: "x",
                class: "text-center whitespace-nowrap px-[0.7rem]",
                render: (data) => {
                    return <>{data.productSums[index].guaranteeAmount}</>
                }
            })
        })
    }

    return <div>
        <Layout header="รายงานตามประเภทคำขอ และประเภทผลิตภัณฑ์สินเชื่อ">
            <div className="space-y-8">
                <PanelSearch>
                    <div className="grid grid-cols-1 md:grid-cols-2 text-[#404040] gap-x-[20px] gap-y-[8px]">
                        <div className="w-full">
                            <BaseForm className="text-[14px]" label="วันที่เริ่มต้น - วันที่สิ้นสุด">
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
                                <Dropdown data={[]} onChange={() => { }} placeholder="ประเภทผลิตภัณฑ์"
                                    labelKey={""}
                                    valueKey={""} />
                            </BaseForm>
                        </div>
                        {
                            additionalSearch && <>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="ฝสข.">
                                        <Dropdown data={[]} onChange={() => { }} placeholder="ฝสข."
                                            labelKey={""}
                                            valueKey={""} />
                                    </BaseForm>
                                </div>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="สนจ.">
                                        <Dropdown data={[]} onChange={() => { }} placeholder="สนจ."
                                            labelKey={""}
                                            valueKey={""} />
                                    </BaseForm>
                                </div>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="สาขา">
                                        <Dropdown data={[]} onChange={() => { }} placeholder="สาขา"
                                            labelKey={""}
                                            valueKey={""} />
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
                                        handleSearch(pagging, { ...search });
                                    }}
                                />
                            </div>
                        </div>
                    </BaseForm>
                </PanelSearch>
                <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">
                    <DataTableSticky<any>
                        header="รายงานตามประเภทคำขอ และประเภทผลิตภัณฑ์สินเชื่อ"
                        data={exampleData}
                        customTHead={customTHead}
                        columns={colums}
                        customButton={
                            <div className="flex gap-[10px]">
                                <div className="w-[100px] h-[40px]">
                                    <Button
                                    text="ดาวน์โหลด"
                                    outline
                                    onClick={()=>{}}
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

export default ReportRequestTypeCBSProduct