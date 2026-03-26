import { useEffect, useRef, useState } from "react";
import { useLoading } from "../../component/ui/loading.component";
import { useToast } from "../../component/ui/toastnotify.component";
import { useDialog } from "../../component/ui/dialog.component";
import { IPaggingSearch } from "../../model/common.model";
import { IPopupRef } from "../../component/ui/popupdialog.component";
import Layout from "../../component/ui/layout.component";
import PanelSearch from "../../component/ui/panelsearch.component";
import PanelCustomHeader from "../../component/ui/panelcustomheader.component";
import DataTable from "../../component/ui/datatable.component";
import { REQUEST_FORM_STATUS_HTML } from "../../const/requestform-status.html-const";
import BaseForm from "../../component/ui/baseform.component";
import { Button } from "../../component/ui/button.component";
import InputText from "../../component/ui/inputtext.component";
import DataTableSticky from "../../component/ui/datatablesticky.component";
import { Link } from "react-router-dom";
import LoanOfficerService from "../../service/loanofficer.service";
import { ILoanOfficerRes } from "../../model/loanofficer.model";
import { api } from "../../service/http.service";

interface ISearch {
    loanContractNumber?: string
}

interface IPaggingWith extends IPaggingSearch {

}

const LoanOfficer: React.FC = () => {
    const [search, setSearch] = useState<string>()
    const [currentSearch, setCurrentSearch] = useState<string>()

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog, openErrorDialog } = useDialog();

    const [pagging, setPagging] = useState<IPaggingWith>({
        page: 1,
        size: 20,
    });
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalItem, setTotalItem] = useState<number>(0);

    const [searchResult, setSearchResult] = useState<ILoanOfficerRes[]>([])

    const popupAssignTaskRef = useRef<IPopupRef>(null);

    const [submited, setSubmited] = useState<boolean>(false);

    useEffect(() => {

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleGetData = () => {
        showLoading();
        LoanOfficerService.GetSearchLoan(search ?? "").then(res => {
            setSearchResult(res.data)
            hideLoading()
        }).catch(err => {
            console.error(err)
            if (err.message === "ไม่พบข้อมูล") {
                openErrorDialog({
                    title: "ค้นหาสัญญาหลักประกันทางธุรกิจ",
                    message: "ไม่พบข้อมูลเลขที่บัญชีเงินกู้"
                })
            }

            if (err.error === "ไม่มีสิทธิ์ดูข้อมูลสัญญาหลักประกันทางธุรกิจ") {
                openErrorDialog({
                    title: "ค้นหาสัญญาหลักประกันทางธุรกิจ",
                    message: "ไม่มีสิทธิ์ดูข้อมูลสัญญาหลักประกันทางธุรกิจ"
                })
            }
            // openErrorDialog({
            //     title: "ค้นหาสัญญาหลักประกันทางธุรกิจ",
            //     message: "ไม่พบข้อมูลเลขที่บัญชีเงินกู้",
            //     onClose: () => { }
            // })
            hideLoading()
        })
    };

    const handleSearch = () => {
        setSearchResult([])
        setCurrentSearch(search)
        handleGetData()
    }

    const handelDownloadFile = (data: ILoanOfficerRes) => {
        api.downloadFile("/api/registration/get-file-dbd/" + data.requestFormId, 'รายงาน')
            .then(res => {
                const link = document.createElement("a");
                link.href = res;
                link.target = "_blank";
                //link.download = "loan-officer-doc.pdf";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                URL.revokeObjectURL(res);
            })
            .catch(err => { error({ title: err.error }) })
    }

    return (
        <div>
            <Layout header="ค้นหาสัญญาหลักประกันทางธุรกิจ">
                <div className="space-y-8">
                    <PanelSearch>
                        <div className="grid grid-cols-1 text-[#404040] gap-x-[20px] gap-y-[8px]">
                            <div className="w-full">
                                <BaseForm className="text-[14px]" label="เลขที่บัญชีเงินกู้">
                                    <InputText
                                        placeholder="เลขที่บัญชีเงินกู้"
                                        value={search}
                                        maxLength={12}
                                        onChange={(e) => setSearch(e)}
                                    />
                                </BaseForm>
                            </div>
                        </div>
                        <BaseForm>
                            <div className="flex justify-end gap-4">
                                <div className="w-[120px] h-[40px]">
                                    <Button
                                        text="ค้นหา"
                                        onClick={handleSearch}
                                        bgColor={!search ? "#A4A4A4" : undefined}
                                        disabled={!search}
                                    />
                                </div>
                            </div>
                        </BaseForm>
                    </PanelSearch>
                    {(searchResult.length > 0) && <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">
                        <DataTableSticky<ILoanOfficerRes>
                            header={"รายการสัญญาหลักประกันทางธุรกิจ"}
                            showHeader={true}
                            showPagging={false}
                            data={searchResult}
                            columns={[{
                                header: "เลขที่คำขอ (H2H)",
                                key: "requestFormNumber",
                                class: "whitespace-nowrap"
                            }, {
                                header: "สาขา",
                                key: "branchName",
                                class: "whitespace-nowrap"
                            },
                            {
                                header: "เบอร์สาขา",
                                key: "branchCode",
                                class: "whitespace-nowrap"
                            }, {
                                header: "ผู้รับผิดชอบ",
                                key: "currentOwnerFullName",
                                class: "whitespace-nowrap"
                            }, {
                                header: "ช่องทาง",
                                key: "channel",
                                sort: true,
                                class: "whitespace-nowrap"
                            }, {
                                header: "ประเภทจดทะเบียน",
                                key: "requestType",
                                class: "whitespace-nowrap",
                                render: (data) => {
                                    switch (data.requestType) {
                                        case "new":
                                            return "จดทะเบียนใหม่"
                                        case "change":
                                            return "จดแก้ไข"
                                        case "cancel":
                                            return "ยกเลิก"
                                        default:
                                            return "-"
                                    }
                                }
                            }, {
                                header: "เลขที่บัญชีเงินกู้ (CBS)",
                                key: "loanContractNumber",
                                class: "whitespace-nowrap"
                            }, {
                                header: "CIF",
                                key: "cifNumber",
                                class: "cifNumber"
                            }, {
                                header: "ชื่อ นามสกุล",
                                key: "debtorfullName",
                                class: "whitespace-nowrap"
                            }, {
                                header: "สถานะ",
                                key: "statusId",
                                sort: true,
                                class: "whitespace-nowrap",
                                render: (data) => {
                                    return <>{REQUEST_FORM_STATUS_HTML[data.statusId]}</>
                                }
                            }, {
                                header: "วันที่สร้างคำขอ",
                                key: "createDate",
                                sort: true,
                                class: "whitespace-nowrap",
                                type: "datetime"
                            }, {
                                header: "วันที่ในเอกสาร",
                                key: "slaDate",
                                sort: true,
                                class: "whitespace-nowrap",
                                type: "date"
                            }, {
                                header: "แก้ไขล่าสุด",
                                key: "updateDate",
                                sort: true,
                                class: "whitespace-nowrap",
                                type: "datetime"
                            }, {
                                header: "จัดการ",
                                key: "x",
                                class: "whitespace-nowrap sticky right-0 bg-[#ffffff]",
                                render: (data) => {
                                    return <div className="flex justify-center gap-[5px] px-2">
                                        {data.isEdit && false ?
                                            <Link to={"/loan-officer/insuranceregistration" + (data.requestType === "change" ? "-change" : data.requestType === "cancel" ? "-cancel" : "") + "/" + data.requestFormId}>
                                                <Button
                                                    iconSrc="/icons/edit.svg"
                                                    outline
                                                    bgColor="GREEN.500"
                                                    className="!w-[42px] !h-[32px]"
                                                />
                                            </Link>
                                            :
                                            <Link to={"/loan-officer/insuranceregistration" + (data.requestType === "change" ? "-change" : data.requestType === "cancel" ? "-cancel" : "") + "/" + data.requestFormId}>
                                                <Button
                                                    iconSrc="/icons/view.svg"
                                                    outline
                                                    bgColor="BLUE.500"
                                                    className="!w-[42px] !h-[32px]"
                                                />
                                            </Link>
                                        }
                                        {
                                            data.statusId === 14 ? <>
                                                <Button
                                                    iconSrc="/icons/pdf-icon.svg"
                                                    outline
                                                    bgColor="#EF5350"
                                                    className="!w-[42px] !h-[32px]"
                                                    onClick={() => { handelDownloadFile(data) }}
                                                />
                                            </> : <>
                                            </>
                                        }
                                    </div>
                                }
                            }]}
                        />
                    </div>}
                </div>
            </Layout>
        </div>
    )
}

export default LoanOfficer