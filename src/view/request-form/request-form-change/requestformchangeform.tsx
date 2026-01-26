import { useEffect, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import { IRequestFormChangeDetail } from "../../../model/request-form/change/requestformchange.model";
import { ICbsLoanProductType, ILoanContract } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import DateService from "../../../service/date.service";
import { ICbsProductType } from "../../../model/master/masterdata.model";
import RequestFormService from "../../../service/requestform.service";

interface Props {
    value?: Partial<ILoanContract>;
    onChange?: (data: any) => void;
    assetId?: number[]
}

export const RequestFormChangeForm: React.FC<Props> = ({ value, onChange, assetId }) => {

    const [cbsLoanProductTypeDropDown, setCbsLoanProductTypeDropDown] = useState<
        ICbsLoanProductType[]
    >([]);

    // console.log("assetId",assetId)
    const handleGetData = () => {
        if (assetId && assetId.length > 0) {
            assetId.forEach((itemId) => {
                RequestFormService.getRegistrationCreate(itemId, undefined, undefined, 'provinces')
                    .then((res) => {
                        setCbsLoanProductTypeDropDown(res.cbsLoanProductType);
                        
                    })
                    .catch(() => { });
            })
        }
    };

    useEffect(() => {
        handleGetData();
    }, [value]);

    const selectedLoanProductType = cbsLoanProductTypeDropDown.find(
        (x) => x.cbsLoanProductTypeId === value?.cbsLoanProductTypeId
    );

    // console.log("test", selectedLoanProductType?.productTypeName)




    return (
        <>
            <h5 className="text-[16px] font-bold">ข้อมูลสัญญาเงินกู้ และสัญญาหลักประกันทางธุรกิจ</h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                <BaseForm required label="ประเภทผลิตภัณฑ์">
                    <div className="w-full">
                        <InputText
                            placeholder="ประเภทผลิตภัณฑ์"
                            value={selectedLoanProductType?.productTypeName ?? ""}
                            disabled={true}
                        />
                    </div>
                </BaseForm>
                <BaseForm required label="เลขที่บัญชีเงินกู้">
                    <div className="w-full">
                        <InputText
                            placeholder="เลขที่บัญชีเงินกู้"
                            value={value?.loanContractNumber ?? undefined}
                            disabled={true}
                        />
                    </div>
                </BaseForm>
                <BaseForm required label="วันที่ปิดบัญชีเงินกู้">
                    <div className="w-full">
                        <InputText
                            placeholder="วันที่ปิดบัญชีเงินกู้"
                            value={value?.loanAccountCloseDate ? DateService.datetime(value?.loanAccountCloseDate) : "-"}
                            disabled={true}
                        />
                    </div>
                </BaseForm>
                <BaseForm required label="เลขที่สัญญาหลักประกันทางธุรกิจ">
                    <div className="w-full">
                        <InputText
                            placeholder="เลขที่สัญญาหลักประกันทางธุรกิจ"
                            value={value?.dbdCollateralContractNumber ?? undefined}
                            disabled={true}
                        />
                    </div>
                </BaseForm>
                <BaseForm required label="วันที่จดทะเบียนสัญญาหลักประกันทางธุรกิจ">
                    <div className="w-full">
                        <InputText
                            placeholder="วันที่จดทะเบียนสัญญาหลักประกันทางธุรกิจ"
                            value={value?.dbdRegistrationDate ? DateService.datetime(value?.dbdRegistrationDate) : undefined}
                            disabled={true}
                        />
                    </div>
                </BaseForm>
            </div>
        </>
    )
}