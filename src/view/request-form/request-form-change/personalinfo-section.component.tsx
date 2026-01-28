import { useEffect, useState } from "react";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { IPersonInfo } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { IJuristicType, IPrefixMaster } from "../../../model/master/masterdata.model";
import RequestFormService from "../../../service/requestform.service";
import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import Dropdown from "../../../component/ui/dropdown.component";
import { INPUT_CONTROL } from "../../../const/requestform.const";

interface Props {
    value: Partial<IPersonInfo>;
    oldValue: Partial<IPersonInfo>;
    id?: number[]
    onChange?: React.Dispatch<React.SetStateAction<IPersonInfo>>;
    mode?: "edit" | "view" | undefined;
    submited?: boolean
    control: number[]
    status: number
    isEdit: boolean
}

const PersonalInfoForm: React.FC<Props> = ({ onChange, mode, value, oldValue, id, isEdit, submited, control , status }) => {
    const [prefixTypeDropDown, setPrefixTypeDropDown] = useState<IPrefixMaster[]>([]);

    const { success, error } = useToast();
    const { showLoading, hideLoading } = useLoading();

    const handleChange = (path: string | string[], valueInput: any) => {
        const keys = Array.isArray(path) ? path : [path];

        onChange?.((prev) => {
            const updated: any = { ...(prev ?? {}) };
            let current: any = updated;

            for (let i = 0; i < keys.length - 1; i++) {
                const k = keys[i];

                if (!current[k] || typeof current[k] !== "object") {
                    current[k] = {};
                } else {
                    current[k] = { ...current[k] };
                }

                current = current[k];
            }

            current[keys[keys.length - 1]] = valueInput;

            return updated;
        });
    };

    const handleGetData = () => {
        if (id && id.length > 0) {
            id.forEach((itemId) => {
                RequestFormService.getRegistrationCreate(itemId)
                    .then((res) => {
                        setPrefixTypeDropDown(res.prefixs)
                    })
                    .catch(() => { });
            })
        }
    };

    useEffect(() => {
        handleGetData();
    }, [value]);

    

    const Is = value.personType?.personTypeId === 2

    const Isju = value.juristicInfo?.juristicTypeId === 10


    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                {!Is && (
                    <BaseForm required label="คำนำหน้าชื่อ">
                        <Dropdown
                            data={prefixTypeDropDown}
                            value={!control.includes(9) ? oldValue.individualInfo?.prefixThId ?? undefined : value.individualInfo?.prefixThId ?? undefined}
                            onChange={(val) =>
                                handleChange(["individualInfo", "prefixThId"], val)
                            }
                            labelKey="dbdPrefixNameTh"
                            valueKey="prefixId"
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status ?? 0))}
                            required
                            submited={submited}
                        />
                    </BaseForm>
                )}
                {!Is && (
                    <div></div>
                )}
                {!Is && (
                    <BaseForm required label="ชื่อ">
                        <InputText
                            placeholder="ชื่อ"
                            value={
                                !control.includes(10)
                                    ? oldValue.individualInfo?.firstNameTh ?? undefined
                                    : value.individualInfo?.firstNameTh ?? undefined
                            }
                            maxLength={51}
                            onChange={(e) => handleChange(["individualInfo", "firstNameTh"], e)}
                            required
                            submited={submited}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status ?? 0))}
                        />
                    </BaseForm>
                )}
                {!Is && (
                    <BaseForm required label="นามสกุล">
                        <InputText
                            placeholder="นามสกุล"
                            value={
                                !control.includes(11) 
                                    ? oldValue.individualInfo?.lastNameTh ?? undefined 
                                    : value.individualInfo?.lastNameTh ?? undefined
                                }
                            maxLength={51}
                            onChange={(e) => handleChange(["individualInfo", "lastNameTh"], e)}
                            required
                            submited={submited}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status ?? 0))}
                        />
                    </BaseForm>
                )}
                {Is && (
                    <BaseForm required={true} label="ชื่อนิติบุคคล">
                        <InputText
                            placeholder="ชื่อนิติบุคคล"
                            value={!control.includes(13) ? oldValue.juristicInfo?.juristicNameTh ?? undefined : value.juristicInfo?.juristicNameTh ?? undefined}
                            maxLength={51}
                            onChange={(e) => handleChange(["juristicInfo", "juristicNameTh"], e)}
                            required
                            submited={submited}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status ?? 0))}
                        />
                    </BaseForm>
                )}
            </div>
        </>
    )
}

export default PersonalInfoForm;