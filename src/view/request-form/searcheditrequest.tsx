import { useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import { Button } from "../../component/ui/button.component";
import InputText from "../../component/ui/inputtext.component";
import Layout from "../../component/ui/layout.component";
import { useNavigate, useParams } from "react-router-dom";
import { useDialog } from "../../component/ui/dialog.component";
import { useToast } from "../../component/ui/toastnotify.component";
import { useLoading } from "../../component/ui/loading.component";
import DataTable from "../../component/ui/datatable.component";
import RequestFormService from "../../service/requestform.service";
import { IDataForCreate } from "../../model/request-form/search.model";

type Params = {
    mode?: string;
};

const RequestFormSearchCreateEdit: React.FC = () => {
    const { mode } = useParams<Params>();

    const [search, setSearch] = useState<string>()
    const [currentSearch, setCurrentSearch] = useState<string>()
    const [searchResult, setSearchResult] = useState<IDataForCreate[]>([])

    const { openConfirmDialog } = useDialog();
    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openErrorDialog } = useDialog();
    const navigate = useNavigate();

    const handleSearch = () => {
        setSearchResult([])
        if (search) {
            showLoading()
            RequestFormService.searchAssetByNo(search)
                .then(res => {
                    setSearchResult(res.data)
                    setCurrentSearch(search)
                    hideLoading()
                })
                .catch(err => {
                    if (err.message === "Customer Does Not Exits") {
                        openErrorDialog({
                            title: "ค้นหาเลขที่สัญญาหลักประกัน",
                            message: "ไม่พบข้อมูลเลขที่สัญญาหลักประกัน"
                        })
                    } else {
                        error({ title: err.error })
                    }
                    hideLoading()
                })
        }
    }

    const handleSave = () => {
        if (!mode) {
            return
        } else {
            if (mode === "change") {
                openConfirmDialog({
                    title: "ยืนยันจดแก้ไขสัญญาหลักประกัน",
                    message: "ยืนยันจดแก้ไขสัญญาหลักประกันใช่หรือไม่ ?",
                    onConfirm: () => {
                        showLoading()
                        RequestFormService.registrationChange(searchResult[searchResult.length - 1].requestFormId).then((res: { requestFormId: string | null }) => {
                            hideLoading()
                            navigate("/request-form/insuranceregistration-change/" + res.requestFormId)
                        }).catch(err => {
                            error({ title: err.error })
                            hideLoading()
                        })
                    },
                    onClose: () => { }
                })
            }
            if (mode === "cancel") {
                openConfirmDialog({
                    title: "ยืนยันจดยกเลิกสัญญาหลักประกัน",
                    message: "ยืนยันจดยกเลิกสัญญาหลักประกันใช่หรือไม่ ?",
                    onConfirm: () => {
                        showLoading()
                        RequestFormService.registrationCancel(searchResult[searchResult.length - 1].requestFormId).then((res: { requestFormId: string | null }) => {
                            hideLoading()
                            navigate("/request-form/insuranceregistration-cancel/" + res.requestFormId)
                        }).catch(err => {
                            error({ title: err.error })
                            hideLoading()
                        })
                    },
                    onClose: () => { }
                })
            }
        }
    }

    return <div>
        <Layout header="สัญญาหลักประกันทางธุรกิจ">
            <div className={`bg-white border rounded-[12px] overflow-hidden`}>
                <div className="flex items-center justify-between cursor-pointer h-[72px] px-[20px]">
                    <div className="flex items-center">
                        <h5 className="text-[16px] text-[#222222] font-bold">ค้นหาเลขที่สัญญาหลักประกัน</h5>
                    </div>
                </div>
                <div className={`block w-full pl-[20px] pr-[20px] pb-4 overflow-hidden`}>
                    <div className="w-full">
                        <BaseForm className="text-[14px]" label="เลขที่สัญญาหลักประกัน">
                            <InputText
                                placeholder="เลขที่สัญญาหลักประกัน"
                                value={search}
                                maxLength={14}
                                onChange={(e) => setSearch(e)}
                            />
                        </BaseForm>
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
                </div>
            </div>

            {
                (searchResult.length > 0) && <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">
                    <div className="flex items-center justify-between cursor-pointer h-[72px] px-[20px]">
                        <div className="flex items-center">
                            <h5 className="text-[16px] text-[#222222] font-bold">รายการหลักประกัน</h5>
                        </div>
                    </div>
                    <DataTable<IDataForCreate>
                        showHeader={false}
                        showPagging={false}
                        data={searchResult}
                        columns={[
                            {
                                header: "ช่องทาง",
                                key: "channel",
                                class: "whitespace-nowrap"
                            }, {
                                header: "เลขที่คำขอ (H2H)",
                                key: "requestFormNumber",
                                class: "whitespace-nowrap"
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
                                key: "debtorName",
                                class: "whitespace-nowrap"
                            }, {
                                header: "ประเภทผลิตภัณฑ์",
                                key: "cbsLoanProductTypeName",
                                class: "whitespace-nowrap"
                            }, {
                                header: "ประเภทหลักประกัน",
                                key: "assetTypeName",
                                class: "whitespace-nowrap"
                            }, {
                                header: "เลขที่สัญญาหลักประกัน",
                                key: "dbdCollateralContractNumber",
                                class: "whitespace-nowrap"
                            }
                        ]}
                    />
                </div>
            }

            <div className="mt-[20px]">
                <div className="ml-auto flex justify-end space-x-4 h-[40px]">
                    <div className="w-[85px]">
                        <Button
                            text="ย้อนกลับ"
                            textColor="white"
                            bgColor="#6C757E"
                            onClick={() => {
                                navigate(-1);
                                setTimeout(() => {
                                    window.scrollTo({ top: 0, left: 0 });
                                }, 0);
                            }}
                            className="p-[12px] text-[16px]"
                        />
                    </div>
                    {(searchResult.length > 0) && <div className="w-[100px]"><Button text={mode === "change" ? "จดแก้ไข" : mode === "cancel" ? "จดยกเลิก" : "บันทึก"}
                        className="p-[12px] text-[16px]"
                        onClick={handleSave}
                        bgColor={searchResult.length === 0 ? "#A4A4A4" : undefined}
                        disabled={searchResult.length === 0} /></div>
                    }
                </div>
            </div>
        </Layout>
    </div>
}

export default RequestFormSearchCreateEdit;