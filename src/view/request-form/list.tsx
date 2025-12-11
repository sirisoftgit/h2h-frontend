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
import InputText from "../../component/ui/inputtext.component";
import { Button } from "../../component/ui/button.component";
import DataTableSticky from "../../component/ui/datatablesticky.component";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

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

    const navigate  = useNavigate();
    const handleCancellation = () =>{
        navigate("/cancellation")
    }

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
                            <div className="mt-[12px] grid grid-cols-1 md:grid-cols-2 gap-x-[20px] gap-y-[8px]">
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="สาขาที่ทำการ">
                                        <Dropdown
                                            data={dashboardMapping.branches}
                                            value={search.branch}
                                            onChange={(val, branch) => {
                                                if (branch) {
                                                    handleSearchChange("branch", branch.branchCode)
                                                } else {
                                                    handleSearchChange("branch", undefined)
                                                }
                                            }
                                            }
                                            labelKey="branchName"
                                            valueKey="branchCode"
                                            placeholder="สาขาที่ทำการ"
                                            onClear={() => {
                                                handleSearchChange("branch", undefined)
                                            }
                                            }
                                            onOpen={() => { }}
                                        />
                                    </BaseForm>
                                </div>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="สถานะ">
                                        <Dropdown
                                            data={dashboardMapping.statuses}
                                            value={search.status}
                                            onChange={(val, status) => {
                                                if (status) {
                                                    handleSearchChange("status", status.id)
                                                } else {
                                                    handleSearchChange("status", undefined)
                                                }
                                            }
                                            }
                                            labelKey="statusName"
                                            valueKey="statusId"
                                            placeholder="สถานะ"
                                            onClear={() => {
                                                handleSearchChange("status", undefined)
                                            }
                                            }
                                            onOpen={() => { }}
                                        />
                                    </BaseForm>
                                </div>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="CIF">
                                        <InputText
                                            placeholder="CIF"
                                            value={search.cis ?? undefined}
                                            maxLength={10}
                                            onChange={(e) => handleSearchChange("cis", e)}
                                        />
                                    </BaseForm>
                                </div>
                                <div className="w-full">
                                    <BaseForm className="text-[14px]" label="เลขที่บัญชีเงินกู้">
                                        <InputText
                                            placeholder="เลขที่บัญชีเงินกู้"
                                            value={search.loanNumber ?? undefined}
                                            maxLength={10}
                                            onChange={(e) => handleSearchChange("loanNumber", e)}
                                        />
                                    </BaseForm>
                                </div>
                            </div>
                        </div>
                        <BaseForm>
                            <div className="flex justify-end gap-4">
                                <div className="w-[140px] h-[40px]">
                                    <Button
                                        text="ล้างการค้นหา"
                                        outline
                                        iconSrc={"/icons/cross.svg"}
                                        onClick={() => { }}
                                        iconSize={13}
                                    />
                                </div>

                                <div className="w-[120px] h-[40px]">
                                    <Button
                                        text="ค้นหา"
                                        onClick={() => { }}
                                    />
                                </div>
                            </div>
                        </BaseForm>
                    </PanelSearch>
                </div>
                <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">
                    <DataTableSticky
                        header="รายการสัญญาหลักประกัน"
                        customExtendHeader={<>
                            <Checkbox label="กรองเฉพาะงานตัวเอง" />
                        </>}
                        customButton={
                            <div className="flex gap-[10px]">
                                <div className="w-[80px] h-[40px]">
                                    <Button text="จดแก้ไข" textColor="#1565C0" bgColor="#b3e5fc"></Button>
                                </div>
                                <div className="w-[90px] h-[40px]">
                                    <Button text="จดยกเลิก" textColor="#EF6C00" bgColor="#FFE0B2" onClick={handleCancellation}></Button>
                                </div>
                                <div className="w-[100px] h-[40px]">
                                    <Link to="/request-form/search-for-create">
                                        <Button text="สร้างสัญญา" textColor="#009640" bgColor="#B2FFD3"></Button>
                                    </Link>
                                </div>
                            </div>
                        }
                        data={[{}]}
                        columns={[{
                            header: "ช่องทาง",
                            key: "a",
                            sort: true,
                            class: "whitespace-nowrap"
                        }, {
                            header: "เลขที่คำขอ",
                            key: "b",
                            class: "whitespace-nowrap"
                        }, {
                            header: "ประเภทจดทะเบียน",
                            key: "d",
                            class: "whitespace-nowrap"
                        }, {
                            header: "เลขที่สัญญา (CBS)",
                            key: "d",
                            class: "whitespace-nowrap"
                        }, {
                            header: "ชื่อ นามสกุล",
                            key: "d",
                            class: "whitespace-nowrap"
                        }, {
                            header: "สถานะ",
                            key: "d",
                            sort: true,
                            class: "whitespace-nowrap"
                        }, {
                            header: "ผู้รับผิดชอบ",
                            key: "d",
                            class: "whitespace-nowrap"
                        }, {
                            header: "วันที่สร้างคำขอ",
                            key: "d",
                            sort: true,
                            class: "whitespace-nowrap"
                        }, {
                            header: "วันที่ในเอกสาร",
                            key: "d",
                            sort: true,
                            class: "whitespace-nowrap"
                        }, {
                            header: "แก้ไขล่าสุด",
                            key: "d",
                            sort: true,
                            class: "whitespace-nowrap mr-[10px]"
                        }, {
                            header: "จัดการ",
                            key: "x",
                            class: "whitespace-nowrap sticky right-0",
                            render: (data) => {
                                return <div className="flex justify-center">
                                    <Button
                                        iconSrc="/icons/edit.svg"
                                        outline
                                        bgColor="GREEN.500"
                                        className="!w-[42px] !h-[32px]"
                                    />
                                </div>
                            }
                        }]}
                    />
                </div>
            </Layout>
        </div>
    );
};

export default RequestFormList;