import { useEffect, useState } from "react"
import DateRangePickerComponent, { DateRangeValue } from "../../component/ui/daterangepicker.component"
import { IPaggingSearch } from "../../model/common.model"
import { useDialog } from "../../component/ui/dialog.component"
import { useToast } from "../../component/ui/toastnotify.component"
import { useLoading } from "../../component/ui/loading.component"
import Layout from "../../component/ui/layout.component"
import PanelSearch from "../../component/ui/panelsearch.component"
import BaseForm from "../../component/ui/baseform.component"
import { Button } from "../../component/ui/button.component"
import DataTableSticky from "../../component/ui/datatablesticky.component"

interface ISearch {
    date: DateRangeValue
}

interface IPaggingWith extends IPaggingSearch {

}

const ReportStatistic: React.FC = () => {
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

    return <div>
        <Layout header="รายงานสถิติจำนวนผู้ใช้งาน">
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
                        data={[{}]}
                        columns={[{
                            header: "ผู้ใช้งาน",
                            key: "c"
                        },{
                            header: "ฝสข.",
                            key: "c"
                        },{
                            header: "สนจ.",
                            key: "c"
                        },{
                            header: "สาขา",
                            key: "c"
                        },{
                            header: "บทบาท",
                            key: "c"
                        },{
                            header: "วันที่และเวลาที่ใช้งาน",
                            key: "c"
                        },{
                            header: "รายละเอียดการใช้งาน",
                            key: "c"
                        },{
                            header: "เนื้อหา",
                            key: "c"
                        }]}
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

export default ReportStatistic
