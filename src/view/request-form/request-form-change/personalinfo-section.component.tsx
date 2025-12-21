import { useEffect, useState } from "react";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { IPersonInfo } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { IJuristicType, IPrefixMaster } from "../../../model/master/masterdata.model";
import RequestFormService from "../../../service/requestform.service";

interface Props {
    value: Partial<IPersonInfo>;
    id?: number[]
    onChange?: (data: IPersonInfo) => void;
    mode?: "edit" | "view" | undefined;
    submited?: boolean
}

const PersonalInfoForm: React.FC<Props> = ({ onChange, mode, value, id, submited, }) => {
    const { success, error } = useToast();
    const { showLoading, hideLoading } = useLoading();

    const handleGetData = () => {
        
    };

    useEffect(() => {
        handleGetData();
    }, [value]);

    return (
        <>
        </>
    )
}

export default PersonalInfoForm;