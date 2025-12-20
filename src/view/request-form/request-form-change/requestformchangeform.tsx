import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import { IRequestFormChangeDetail } from "../../../model/request-form/change/requestformchange.model";
import DateService from "../../../service/date.service";

interface Props {
    value?: Partial<IRequestFormChangeDetail>;
}

export const RequestFormChangeForm: React.FC<Props> = ({ value }) => {
    return (
        <>
            <h5 className="text-[16px] font-bold">ข้อมูลสัญญาเงินกู้ และสัญญาหลักประกันทางธุรกิจ</h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                <BaseForm required label="ประเภทผลิตภัณฑ์">
                    <div className="w-full">
                        <InputText
                            placeholder="ประเภทผลิตภัณฑ์"
                            value={value?.a??undefined}
                            disabled={true}
                        />
                    </div>
                </BaseForm>
                <BaseForm required label="เลขที่บัญชีเงินกู้">
                    <div className="w-full">
                        <InputText
                            placeholder="เลขที่บัญชีเงินกู้"
                            value={value?.b?? undefined}
                            disabled={true}
                        />
                    </div>
                </BaseForm>
                <BaseForm required label="วันที่ปิดบัญชีเงินกู้">
                    <div className="w-full">
                        <InputText
                            placeholder="วันที่ปิดบัญชีเงินกู้"
                            value={value?.c??undefined}
                            disabled={true}
                        />
                    </div>
                </BaseForm>
                <BaseForm required label="เลขที่สัญญาหลักประกันทางธุรกิจ">
                    <div className="w-full">
                        <InputText
                            placeholder="เลขที่สัญญาหลักประกันทางธุรกิจ"
                            value={value?.d??undefined}
                            disabled={true}
                        />
                    </div>
                </BaseForm>
                <BaseForm required label="วันที่จดทะเบียนสัญญาหลักประกันทางธุรกิจ">
                    <div className="w-full">
                        <InputText
                            placeholder="วันที่จดทะเบียนสัญญาหลักประกันทางธุรกิจ"
                            value={DateService.datetime(value?.e??"")}
                            disabled={true}
                        />
                    </div>
                </BaseForm>
            </div>
        </>
    )
}