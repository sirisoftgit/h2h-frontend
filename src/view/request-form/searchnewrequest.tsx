import { useState } from "react";
import Layout from "../../component/ui/layout.component";
import { Button } from "../../component/ui/button.component";
import BaseForm from "../../component/ui/baseform.component";
import InputText from "../../component/ui/inputtext.component";
import { IAssetItemForCreate, IRequestFormSearchResult } from "../../model/request-form/search.model";
import SingleRadio from "../../component/ui/radiobutton.component";
import DataTable from "../../component/ui/datatable.component";
import Checkbox from "../../component/ui/checkbox.component";
import { useLoading } from "../../component/ui/loading.component";
import { useToast } from "../../component/ui/toastnotify.component";
import { useDialog } from "../../component/ui/dialog.component";
import RequestFormService from "../../service/requestform.service";
import { useNavigate } from "react-router-dom";

const RequestFormSearchCreateNew: React.FC = () => {
    const [search, setSearch] = useState<string>()
    const [currentSearch, setCurrentSearch] = useState<string>()
    const [searchResult, setSearchResult] = useState<IRequestFormSearchResult[]>([])

    const [selectAssetType, setSelectAssetType] = useState<string>()
    const [selectAssets, setSelectAssets] = useState<IAssetItemForCreate[]>([])

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openErrorDialog } = useDialog();
    const navigate = useNavigate();

    const handleSearch = () => {
        setSearchResult([])
        setSelectAssetType(undefined)
        setSelectAssets([])
        if (search) {
            showLoading()
            RequestFormService.searchAssetByLoanContractNo(search)
                .then(res => {
                    setSearchResult(res)
                    setCurrentSearch(search)
                    hideLoading()
                })
                .catch(err => {
                    if (err.message === "Customer Does Not Exits") {
                        openErrorDialog({
                            title: "ค้นหาเลขที่บัญชีเงินกู้",
                            message: "ไม่พบข้อมูลเลขที่บัญชีเงินกู้"
                        })
                    } else if (err.message === "INVALID SEARCH VALUE") {
                        openErrorDialog({
                            title: "ค้นหาเลขที่บัญชีเงินกู้",
                            message: "ไม่พบข้อมูลเลขที่บัญชีเงินกู้"
                        })
                    } else if (err.message === "CUSTOMER DOES NOT EXIST") {
                        openErrorDialog({
                            title: "ค้นหาเลขที่บัญชีเงินกู้",
                            message: "ไม่พบข้อมูลเลขที่บัญชีเงินกู้"
                        })
                    } else {
                        error({ title: err.error })
                    }
                    hideLoading()
                })
        }
    }
    const handleSave = () => {
        if (selectAssets.length === 0 || !currentSearch) return
        const targetAssetType = searchResult.find(assetType => (assetType.assetType === selectAssetType))
        if (!targetAssetType) { return; }
        showLoading()
        const payload = [{ ...targetAssetType, assetItems: selectAssets }]
        RequestFormService.registration(payload)
            .then((res: { requestFormId: string | null }) => {
                hideLoading()
                navigate("/request-form/insuranceregistration/" + res.requestFormId)
            })
            .catch(err => {
                error({ title: err.error })
                hideLoading()
            })
    }

    return <div>
        <Layout header="สัญญาหลักประกันทางธุรกิจ">
            <div className={`bg-white border rounded-[12px] overflow-hidden`}>
                <div className="flex items-center justify-between cursor-pointer h-[72px] px-[20px]">
                    <div className="flex items-center">
                        <h5 className="text-[16px] text-[#222222] font-bold">ค้นหาเลขที่บัญชีเงินกู้</h5>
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
                    {
                        searchResult.map((assetType, index) => {
                            return <div key={assetType.assetType}>
                                <div className="pl-[5%] pt-[1rem] pb-[0.8rem]">
                                    <SingleRadio value={assetType.assetType} label={assetType.assetType} selectedValue={selectAssetType ? selectAssetType : ""}
                                        onChange={() => {
                                            setSelectAssetType(assetType.assetType)
                                            setSelectAssets([])
                                        }}
                                        disabled={assetType.isDisable}
                                    ></SingleRadio>
                                </div>
                                <div className="w-full overflow-aut">
                                    <DataTable
                                        showHeader={false}
                                        showPagging={false}
                                        data={assetType.assetItems}
                                        columns={[
                                            {
                                                header: "",
                                                key: "-",
                                                render: () => {
                                                    return <div style={{ minWidth: "3rem" }}></div>
                                                }
                                            },
                                            {
                                                header: "",
                                                key: "-",
                                                render: (row, index) => {
                                                    return <>
                                                        {
                                                            assetType.assetTypeId !== 3 ?
                                                                <Checkbox
                                                                    checked={selectAssets.includes(row)} disabled={selectAssetType !== assetType.assetType || row.isDisable} bgColor="#009640"
                                                                    onChange={() => {
                                                                        if (selectAssets.indexOf(row) === -1) {
                                                                            setSelectAssets([...selectAssets, row]);
                                                                        }
                                                                        else {
                                                                            setSelectAssets(selectAssets.filter((item) => { return item != row }))
                                                                        }
                                                                    }}
                                                                /> :
                                                                <SingleRadio
                                                                    selectedValue={selectAssets.includes(row) ? row.collateralNumber : ""} value={row.collateralNumber} label={""}
                                                                    disabled={selectAssetType !== assetType.assetType || row.isDisable}
                                                                    onChange={() => {
                                                                        setSelectAssets([row]);
                                                                    }}
                                                                ></SingleRadio>
                                                        }
                                                    </>
                                                }
                                            },
                                            {
                                                header: "รายการหลักประกัน",
                                                key: "assetType",
                                                class: "whitespace-nowrap"
                                            },
                                            {
                                                header: "Collateral Number",
                                                key: "collateralNumber",
                                                class: "whitespace-nowrap"
                                            },
                                            {
                                                header: "มูลค่าหลักประกัน",
                                                key: "collateralValue",
                                                render: (data) =>
                                                    data.collateralValue != null
                                                        ? Number(data.collateralValue).toLocaleString("th-TH", {
                                                            minimumFractionDigits: 2,
                                                            maximumFractionDigits: 2,
                                                        })
                                                        : "-",
                                                class: "whitespace-nowrap"
                                            }
                                        ]}
                                    />
                                </div>
                            </div>
                        })
                    }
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
                    {(searchResult.length > 0) && <div className="w-[100px]"><Button text="บันทึก"
                        className="p-[12px] text-[16px]"
                        onClick={handleSave}
                        bgColor={selectAssets.length === 0 ? "#A4A4A4" : undefined}
                        disabled={selectAssets.length === 0} /></div>
                    }
                </div>
            </div>
        </Layout>
    </div>
}

export default RequestFormSearchCreateNew;