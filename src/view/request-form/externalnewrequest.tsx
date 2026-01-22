import { useEffect, useState } from "react";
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
import { IDataForCreate, IRequestFormSearchResult } from "../../model/request-form/search.model";
import { IRegistrationGetEditResponse } from "../../model/request-form/insuranceregistration/insuranceregistration";

type Params = {
    id?: string;
};

const RequestFormExternalCreateNew: React.FC = () => {
    const { id } = useParams<Params>();
    const { openConfirmDialog } = useDialog();
    const { showLoading, hideLoading } = useLoading();
    const [search, setSearch] = useState<string>()
    const { success, error } = useToast();
    const { openErrorDialog } = useDialog();
    const [currentSearch, setCurrentSearch] = useState<string>()
    const [searchResult, setSearchResult] = useState<IRegistrationGetEditResponse[]>([])
    const navigate = useNavigate();

    const handleSave = () => {
        openConfirmDialog({
            title: "ยืนยันเลือกสัญญาหลักประกัน",
            message: "ยืนยันเลือกสัญญาหลักประกันใช่หรือไม่ ?",
            onConfirm: () => {
                showLoading()
                RequestFormService.externalRequestForm(Number(id)).then((res) => {
                    hideLoading()
                    const requestType = res?.response?.data?.requestType;
                    navigate("/request-form/insuranceregistration" + (requestType === "change" ? "-change" : res.requestType === "cancel" ? "-cancel" : "") + "/" + Number(id))
                }).catch(err => {
                    error({ title: err.error })
                    hideLoading()
                })
            },
            onClose: () => { }
        })
    }

    useEffect(() => {
        showLoading()
        RequestFormService.getExternalRegistrationById(Number(id))
            .then((res) => {
                hideLoading()
                setSearch(res.loanContractNumber)
                const list: IRegistrationGetEditResponse[] = []
                list.push(res)
                setSearchResult(list)
            })
            .catch((err) => {
                error({ title: err.error });
                hideLoading()
            });
    }, []);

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
                        <BaseForm className="text-[14px]" label="เลขที่บัญชีเงินกู้">
                            <InputText
                                placeholder="เลขที่บัญชีเงินกู้"
                                value={search}
                                maxLength={12}
                                onChange={(e) => setSearch(e)}
                                disabled
                            />
                        </BaseForm>
                    </div>
                </div>
            </div>

            {
                (searchResult.length > 0) && <div className="mt-[20px] min-h-[10px] bg-white border rounded-[12px] p-[20px] overflow-auto">
                    <div className="flex items-center justify-between cursor-pointer h-[72px] px-[20px]">
                        <div className="flex items-center">
                            <h5 className="text-[16px] text-[#222222] font-bold">รายการหลักประกัน</h5>
                        </div>
                    </div>
                    <DataTable<IRegistrationGetEditResponse>
                        showHeader={false}
                        showPagging={false}
                        data={searchResult}
                        columns={[
                            {
                                header: "ช่องทาง",
                                key: "channel",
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
                                key: "assetName",
                                class: "whitespace-nowrap"
                            },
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
                    {(searchResult.length > 0) && <div className="w-[100px]"><Button text={"ยืนยัน"}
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

export default RequestFormExternalCreateNew;