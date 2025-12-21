import { useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import { Button } from "../../component/ui/button.component";
import Layout from "../../component/ui/layout.component"
import PanelSearch from "../../component/ui/panelsearch.component"
import { useLoading } from "../../component/ui/loading.component";
import { useToast } from "../../component/ui/toastnotify.component";
import { useDialog } from "../../component/ui/dialog.component";
import { IPaggingSearch } from "../../model/common.model";
import { IRequestFormList } from "../../model/request-form/dashboard.model";

interface ISearch {
    a?: string
    b?: string
    c?: number
}

const SuperCheckerAssignTask: React.FC = () => {

    const [search, setSearch] = useState<ISearch>({})
    const [currentSearch, setCurrentSearch] = useState<ISearch>({});

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    const [pagging, setPagging] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [tableData, setTableData] = useState<IRequestFormList[]>([])

    const handleGetData = (pagging: IPaggingSearch) => {
        
    };

    const handleSearch = (pagging: IPaggingSearch, search?: ISearch) => {
        setPagging(pagging);
        if (search) setCurrentSearch(search);
        handleGetData({ ...pagging, filter: search ? search : currentSearch });
    };

    const handleSearchClear = () => {
        setSearch({});
    }

    return (
        <div>
            <Layout header="สัญญาหลักประกันทางธุรกิจ">
                <PanelSearch>
                    <div className="grid grid-cols-1 md:grid-cols-2">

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
                                        handleSearch(pagging, { ...search});
                                    }}
                                />
                            </div>
                        </div>
                    </BaseForm>
                </PanelSearch>
            </Layout>
        </div>
    )
}

export default SuperCheckerAssignTask