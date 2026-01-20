import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import { IRequestFormChangeDetail } from "../../../model/request-form/change/requestformchange.model";
import { ILoanContract } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import DateService from "../../../service/date.service";

interface Props {
    value?: Partial<ILoanContract>;
    onChange?: (data: any) => void;
}

export const RequestFormChangeForm: React.FC<Props> = ({ value , onChange }) => {
    return (
        <>
            <h5 className="text-[16px] font-bold">ข้อมูลสัญญาเงินกู้ และสัญญาหลักประกันทางธุรกิจ</h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                <BaseForm required label="ประเภทผลิตภัณฑ์">
                    <div className="w-full">
                        <InputText
                            placeholder="ประเภทผลิตภัณฑ์"
                            value={value?.cbsLoanProductTypeId?.toString() ?? undefined}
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