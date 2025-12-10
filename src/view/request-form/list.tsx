import { useEffect, useState } from "react";
import Layout from "../../component/ui/layout.component";
import { useLoading } from "../../component/ui/loading.component";
import { useToast } from "../../component/ui/toastnotify.component";
import { useDialog } from "../../component/ui/dialog.component";
import { CardDashboardProps, IRequestFormDashboard } from "../../model/request-form/dashboard.model";
import CardDashboard from "../../component/ui/carddashboard.component";
import PanelSearch from "../../component/ui/panelsearch.component";
import Checkbox from "../../component/ui/checkbox.component";
import BaseForm from "../../component/ui/baseform.component";
import Dropdown from "../../component/ui/dropdown.component";

interface ISearch {
    assetTypes?: any[],
    branch?: number
    status?: number
    cis?: string
    loanNumber?: string//ชื่อชั่วคราว
}

const RequestFormList: React.FC = () => {
    const [search, setSearch] = useState<ISearch>({})
    const [dashboardMapping, setDashboardMapping] = useState<IRequestFormDashboard>(
        {
            totalRecord: 0,
            pendingRecord: 0,
            inprogressRecord: 0,
            doneReocrd: 0,
            assetTypes: [],
            branches: [],
            statuses: []
        }
    )
    const [activeIndex, setActiveIndex] = useState<number>(0)

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    useEffect(() => {
        showLoading()
        hideLoading()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSearchChange = (key: keyof ISearch, value: any) => {
        setSearch((prev) => ({ ...prev, [key]: value }));
    };

    const cardDatas: CardDashboardProps[] = [
        {
            title: "รายการทั้งหมด",
            value: dashboardMapping.totalRecord,
            icon: "/icons/all.svg",
            activeBgColor: "#E5FFF7",
            inactiveBgColor: "#E5FFF7",
            activeBorderColor: "#00FDAF",
            inactiveBorderColor: "#E5FFF7"
        },
        {
            title: "รอดำเนินการ",
            value: dashboardMapping.pendingRecord,
            icon: "/icons/clock.svg",
            activeBgColor: "#DEE2E6",
            inactiveBgColor: "#DEE2E6",
            activeBorderColor: "#000000",
            inactiveBorderColor: "#DEE2E6"
        },
        {
            title: "กำลังดำเนินการ",
            value: dashboardMapping.inprogressRecord,
            icon: "/icons/progress.svg",
            activeBgColor: "#FEF5D5",
            inactiveBgColor: "#FEF5D5",
            activeBorderColor: "#FFC700",
            inactiveBorderColor: "#FEF5D5"
        },
        {
            title: "ดำเนินการแล้วเสร็จ",
            value: dashboardMapping.doneReocrd,
            icon: "/icons/completed.svg",
            activeBgColor: "#EBFFEC",
            inactiveBgColor: "#EBFFEC",
            activeBorderColor: "#00F00C",
            inactiveBorderColor: "#EBFFEC"
        },
    ];

    return (
        <div>
            <Layout header="สัญญาหลักประกันทางธุรกิจ">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-[15px]">
                    {cardDatas.map((cardData, index) => {
                        return <CardDashboard
                            key={cardData.title}
                            active={activeIndex === index}
                            onClick={() => setActiveIndex(index)}
                            {...cardData}
                        />
                    })}
                </div>
                <div className="mt-[20px]">
                    <PanelSearch>
                        <div className="text-[#404040]">
                            <BaseForm className="text-[14px]" label="ประเภทหลักทรัพย์">
                            </BaseForm>
                            <div className="mt-[12px] w-full min-h-[10px] px-[16px] py-[24px] border border-[#CED4DA] rounded-[6px]">
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-[16px]">
                                    <Checkbox label="เงินฝาก" />
                                    <Checkbox label="เงินฝาก" />
                                    <Checkbox label="เงินฝาก" />
                                    <Checkbox label="เงินฝาก" />
                                    <Checkbox label="เงินฝาก" />
                                    <Checkbox label="เงินฝาก" />
                                    {
                                        dashboardMapping.assetTypes.map((assetType, index) => {
                                            return <Checkbox key={assetType.cbsAssetName}
                                                label={assetType.cbsAssetName}
                                                checked={assetType.isCheck}
                                                onChange={(checked: boolean) => {
                                                    setDashboardMapping((prev) => {
                                                        prev.assetTypes[index].isCheck = checked
                                                        return prev
                                                    })
                                                }}
                                            />
                                        })
                                    }
                                </div>
                            </div>
                            <div className="mt-[12px] flex">
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="สาขาที่ทำการ">
                                        <Dropdown
                                            data={dashboardMapping.branches}
                                            value={search.branch}
                                            onChange={(val, branch) => { 
                                                if(branch){
                                                    handleSearchChange("branch", branch.branchCode)
                                                }else{
                                                    handleSearchChange("branch", undefined)
                                                }
                                            }
                                            }
                                            labelKey="branchName"
                                            valueKey="branchCode"
                                            placeholder="ชื่อประเทศภาษาไทย"
                                            onClear={() => {
                                                handleSearchChange("branch", undefined)
                                            }
                                            }
                                            onOpen={() => {}}
                                        />
                                    </BaseForm>
                                </div>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="สถานะ">
                                        <></>
                                    </BaseForm>
                                </div>
                            </div>
                        </div>
                    </PanelSearch>
                </div>
            </Layout>
        </div>
    );
};

export default RequestFormList;