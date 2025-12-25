import { useEffect, useState } from "react";
import Layout from "../../component/ui/layout.component"
import PanelSearch from "../../component/ui/panelsearch.component"
import { useLoading } from "../../component/ui/loading.component";
import { useToast } from "../../component/ui/toastnotify.component";
import { useDialog } from "../../component/ui/dialog.component";
import { IPaggingSearch } from "../../model/common.model";
import BaseForm from "../../component/ui/baseform.component";
import { Button } from "../../component/ui/button.component";
import DateRangePickerComponent, { DateRangeValue } from "../../component/ui/daterangepicker.component";
import DataTableSticky from "../../component/ui/datatablesticky.component";
import DateService from "../../service/date.service";
import SuperCheckerService from "../../service/superchecker.service";

interface ISearch {
    date: DateRangeValue
}

interface Ifilter {
    startDate?: string,
    endDate?: string,
}

const ReportTaskTracking: React.FC = () => {
    const [search, setSearch] = useState<ISearch>({ date: [null, null] })
    const [currentSearch, setCurrentSearch] = useState<Ifilter>({});

    const [pagging, setPagging] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [tableData, setTableData] = useState<any[]>([])

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    useEffect(() => {
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        SuperCheckerService.GetTaskTracking(pagging).then((res)=>{
            console.log(res)
            hideLoading()
        }).catch((err)=>{
            error({title:err.error})
            hideLoading()
        })
    };

    const handleSearch = (pagging: IPaggingSearch, search?: ISearch) => {
        const filter:Ifilter = {
            startDate: undefined,
            endDate: undefined,
        }
        if(search?.date[0]){
            filter.startDate = DateService.dateThai(search?.date[0].toISOString())
        }
        if(search?.date[1]){
            filter.endDate = DateService.dateThai(search?.date[1].toISOString())
        }
        console.log(filter)

        setPagging(pagging);
        if (search) setCurrentSearch(filter);
        handleGetData({ ...pagging, filter: search ? filter : currentSearch });
    };

    const handleSearchClear = () => {
        setSearch({ date: [null, null] });
    }

    const handleSearchChange = (key: keyof ISearch, value: any) => {
        setSearch((prev) => ({ ...prev, [key]: value }));
    };

    const customTHead = (<>
        <thead className="text-[#ffffff]">
            <tr>
                <th rowSpan={2} className="py-[1rem] bg-[#009640] border border-[#ffffff] rounded-l-[10px]">
                    สถานะงาน
                </th>
                <th colSpan={3} className="py-[1rem] bg-[#009640] border border-[#ffffff]">
                    Maker
                </th>
                <th colSpan={3} className="py-[1rem] bg-[#009640] border border-[#ffffff] rounded-tr-[10px]">
                    Checker
                </th>
            </tr>
            <tr>
                <th className="py-[1rem] bg-[#009640] ">maker 1</th>
                <th className="py-[1rem] bg-[#009640] ">maker 2</th>
                <th className="py-[1rem] bg-[#009640] border-r border-[#ffffff]">maker 3</th>
                <th className="py-[1rem] bg-[#009640] ">checker 1</th>
                <th className="py-[1rem] bg-[#009640] ">checker 2</th>
                <th className="py-[1rem] bg-[#009640] border-r border-[#ffffff] rounded-br-[10px]">checker 3</th>
            </tr>
        </thead>
    </>)

    return (<div>
        <Layout header="รายงานกำกับติดตามสถานะงาน">
            <div className="space-y-8">
                <PanelSearch>
                    <div className="grid grid-cols-1 md:grid-cols-2 text-[#404040] gap-x-[20px] gap-y-[8px]">
                        <div className="w-full">
                            <BaseForm className="text-[14px]" label="วันที่เริ่มต้น - วันที่สิ้นสุด">
                                <div className="pt-[0.5rem]">
                                    <DateRangePickerComponent
                                        placeholder={["วันที่เริ่มต้น", "วันที่สิ้นสุด"]}
                                        value={search.date ?? [null, null]}
                                        onChange={(e) => handleSearchChange("date", e)}
                                        onClear={() => handleSearchChange("date", [null, null])}
                                    />
                                </div>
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
                        header="รายงานกำกับติดตามสถานะงาน"
                        data={[{}]}
                        customTHead={customTHead}
                        columns={[{
                            header: "",
                            key: "",
                            render: () => { return <>-</> }
                        }, {
                            header: "",
                            key: "",
                            render: () => { return <>-</> }
                        }, {
                            header: "",
                            key: "",
                            render: () => { return <>-</> }
                        }, {
                            header: "",
                            key: "",
                            render: () => { return <>-</> }
                        }, {
                            header: "",
                            key: "",
                            render: () => { return <>-</> }
                        }, {
                            header: "",
                            key: "",
                            render: () => { return <>-</> }
                        }, {
                            header: "",
                            key: "",
                            render: () => { return <>-</> }
                        }]}
                        showPagging={false}
                    />
                </div>
            </div>
        </Layout>
    </div>)
}

export default ReportTaskTracking