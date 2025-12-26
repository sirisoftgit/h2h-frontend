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
import DataTableSticky, { IColumn } from "../../component/ui/datatablesticky.component";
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
    const [ListAllMakerChecker,SetListAllMakerChecker] = useState<string[]>([])
    const [ListAllMaker,SetListAllMaker] = useState<string[]>([])
    const [ListAllChecker,SetListAllChecker] = useState<string[]>([])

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
            const row = res.data.listStatus
            const makers = res.data.maker
            const checkers = res.data.checker

            const allMakerChecker:string[] = []
            makers.forEach((item)=>{allMakerChecker.push(item.fullName)})
            checkers.forEach((item)=>{allMakerChecker.push(item.fullName)})
            SetListAllMakerChecker(allMakerChecker)
            SetListAllMaker(makers.map(maker=>(maker.fullName)))
            SetListAllChecker(checkers.map(checker=>(checker.fullName)))

            const tableDataConverted:any[] = [...row]
            tableDataConverted.forEach(eachRow=>{

            })

            console.log(tableDataConverted)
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
                <th rowSpan={2} className="py-[1rem] px-[0.7rem] bg-[#009640] border border-[#ffffff] rounded-l-[10px]">
                    สถานะงาน
                </th>
                <th colSpan={ListAllMaker.length} className="py-[1rem] bg-[#009640] border border-[#ffffff]">
                    Maker
                </th>
                <th colSpan={ListAllChecker.length} className="py-[1rem] bg-[#009640] border border-[#ffffff] rounded-tr-[10px]">
                    Checker
                </th>
            </tr>
            <tr>
                {
                    ListAllMaker.map((maker,index)=>{
                        if(index !== (ListAllMaker.length-1)){
                            return <th key={index} className="py-[1rem] px-[0.7rem] whitespace-nowrap bg-[#009640] ">{maker}</th>
                        }
                        return <th key={index} className="py-[1rem] px-[0.7rem] whitespace-nowrap bg-[#009640] border-r border-[#ffffff]">{maker}</th>
                    })
                }
                {
                    ListAllChecker.map((checker,index)=>{
                        if(index !== (ListAllChecker.length-1)){
                            return <th key={index} className="py-[1rem] px-[0.7rem] whitespace-nowrap bg-[#009640] ">{checker}</th>
                        }
                        return <th key={index} className="py-[1rem] px-[0.7rem] whitespace-nowrap bg-[#009640] border-r border-[#ffffff] rounded-br-[10px]">{checker}</th>
                    })
                }
            </tr>
        </thead>
    </>)

    const customColumn:IColumn<any>[]=[]

    return (<div>
        <Layout header="รายงานกำกับติดตามสถานะงาน">
            <div className="space-y-8">
                <PanelSearch>
                    <div className="grid grid-cols-1 md:grid-cols-2 text-[#404040] gap-x-[20px] gap-y-[8px]">
                        <div className="w-full">
                            <BaseForm className="text-[14px]" label="วันที่ในเอกสาร">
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
                        columns={customColumn}
                        showPagging={false}
                    />
                </div>
            </div>
        </Layout>
    </div>)
}

export default ReportTaskTracking