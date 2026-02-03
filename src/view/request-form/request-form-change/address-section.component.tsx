import { useEffect, useState } from "react";
import { IPersonInfo } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { ICountryMaster, IDistrictMaster, IJuristicType, IProvinceMaster, ISubDistrictMaster } from "../../../model/master/masterdata.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import RequestFormService from "../../../service/requestform.service";
import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import Dropdown from "../../../component/ui/dropdown.component";
import AddressService from "../../../service/address.service";
import { INPUT_CONTROL } from "../../../const/requestform.const";

interface Props {
    value: Partial<IPersonInfo>;
    id?: number[]
    onChange?: (data: IPersonInfo) => void;
    mode?: "edit" | "view" | undefined;
    submited?: boolean
    isEdit: boolean
    status: number
}

const PersonalAddressForm: React.FC<Props> = ({ onChange, mode, value, id, submited, isEdit, status }) => {
    const { success, error } = useToast();
    const { showLoading, hideLoading } = useLoading();

    const [provinceDropDown, setProvinceDropDown] = useState<IProvinceMaster[]>(
        []
    );

    const [districtDropDown, setDistrictTypeDropDown] = useState<
        IDistrictMaster[]
    >([]);

    const [subDistrictDropDown, setSubDistrictDropDown] = useState<
        ISubDistrictMaster[]
    >([]);

    // const handleChange = (
    //     path: string[],
    //     valueInput: any
    // ) => {

    //     console.log("path", path, "value", valueInput)
    //     console.log(typeof value?.address?.provinceId); // number หรือ string
    //     console.log(typeof provinceDropDown?.[0]?.provinceId); // number หรือ string

    //     const newValue = structuredClone(value)

    //     let obj: any = newValue
    //     for (let i = 0; i < path.length - 1; i++) {
    //         obj[path[i]] ??= {}
    //         obj = obj[path[i]]
    //     }

    //     obj[path[path.length - 1]] = valueInput
    //     onChange?.(newValue)
    // }

    type Patch = { path: string[]; value: any };

    const setAtPath = (root: any, path: string[], v: any) => {
        let obj = root;
        for (let i = 0; i < path.length - 1; i++) {
            obj[path[i]] ??= {};
            obj = obj[path[i]];
        }
        obj[path[path.length - 1]] = v;
    };

    const handleChange = (path: string[] | null, valueInput: any) => {
        const newValue = structuredClone(value);

        // ✅ batch mode
        if (Array.isArray(valueInput)) {
            (valueInput as Patch[]).forEach(p => setAtPath(newValue, p.path, p.value));
            onChange?.(newValue);
            return;
        }

        // ✅ single mode (เหมือนเดิม)
        setAtPath(newValue, path as string[], valueInput);
        onChange?.(newValue);
    };

    const handleGetData = () => {
        if (id && id.length > 0) {
            id.forEach((itemId) => {
                RequestFormService.getRegistrationCreate(itemId, undefined, undefined, 'provinces')
                    .then((res) => {
                        setProvinceDropDown(res.provinces);
                        setDistrictTypeDropDown(res.districts);
                        setSubDistrictDropDown(res.subDistricts);
                    })
                    .catch((err) => {
                        error({ title: err.error })
                    });
            })
        }
    };

    useEffect(() => {
        handleGetData();
    }, [value]);

    useEffect(() => {
        const provinceId = value?.address?.provinceId;

        if (!provinceId) {
            setDistrictTypeDropDown([]);
            setSubDistrictDropDown([]);
            return;
        }

        RequestFormService.getRegistrationCreate(
            undefined,
            provinceId,
            undefined
        )
            .then((res) => {
                setDistrictTypeDropDown(res.districts);
            })
            .catch((err) => {
                error({ title: err.error });
            });
    }, [value?.address?.provinceId]);

    useEffect(() => {
        const districtId = value?.address?.districtId;

        if (!districtId) {
            setSubDistrictDropDown([]);
            return;
        }

        RequestFormService.getRegistrationCreate(undefined, undefined, districtId)
            .then((res) => {
                setSubDistrictDropDown(res.subDistricts);
            })
            .catch((err) => {
                error({ title: err.error });
            });
    }, [value?.address?.districtId]);


    console.log("status", status)

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            <BaseForm required={true} label="เลขที่">
                <InputText
                    placeholder="เลขที่"
                    value={value.address?.addressNumber ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange(["address", "addressNumber"], e)}
                    required
                    submited={submited}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))}
                />
            </BaseForm>
            <BaseForm label="หมู่ที่">
                <InputText
                    placeholder="หมู่ที่"
                    value={value.address?.moo ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange(["address", "moo"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))}
                />
            </BaseForm>
            <BaseForm label="อาคาร">
                <InputText
                    placeholder="อาคาร"
                    value={value.address?.building ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange(["address", "building"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))}
                />
            </BaseForm>
            <BaseForm label="เลขที่ห้อง">
                <InputText
                    placeholder="เลขที่ห้อง"
                    value={value.address?.roomNumber ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange(["address", "roomNumber"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))}
                />
            </BaseForm>
            <BaseForm label="ชั้นที่">
                <InputText
                    placeholder="ชั้นที่"
                    value={value.address?.floor ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange(["address", "floor"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))}
                />
            </BaseForm>
            <BaseForm label="หมู่บ้าน">
                <InputText
                    placeholder="หมู่บ้าน"
                    value={value.address?.village ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange(["address", "village"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))}
                />
            </BaseForm>
            <BaseForm label="ตรอก/ซอย">
                <InputText
                    placeholder="ตรอก/ซอย"
                    value={value.address?.alley ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange(["address", "alley"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))}
                />
            </BaseForm>
            <BaseForm label="ถนน">
                <InputText
                    placeholder="ถนน"
                    value={value.address?.road ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange(["address", "road"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))}
                />
            </BaseForm>
            <BaseForm required={true} label="จังหวัด">
                <Dropdown
                    data={provinceDropDown}
                    value={
                        value?.address?.provinceId ??
                        undefined
                    }
                    // onChange={(val, data) => {
                    //     if (data) {
                    //         handleChange(
                    //             ["address", "provinceId"],
                    //             data.provinceId
                    //         );
                    //         if (
                    //             data.provinceId !==
                    //             value?.address?.provinceId
                    //         ) {
                    //             handleChange(
                    //                 ["address", "districtId"],
                    //                 undefined
                    //             );
                    //             setDistrictTypeDropDown([]);
                    //         }
                    //     } else {
                    //         handleChange(
                    //             ["address", "provinceId"],
                    //             undefined
                    //         );
                    //         handleChange(
                    //             ["address", "districtId"],
                    //             undefined
                    //         );
                    //         setDistrictTypeDropDown([]);
                    //     }
                    // }}
                    onChange={(val, data) => {
                        if (data) {
                            handleChange(null, [
                                { path: ["address", "provinceId"], value: data.provinceId },
                                { path: ["address", "districtId"], value: undefined },
                                { path: ["address", "subDistrictId"], value: undefined },
                                { path: ["address", "postalCode"], value: undefined },
                            ]);
                            setDistrictTypeDropDown([]);
                        } else {
                            handleChange(null, [
                                { path: ["address", "provinceId"], value: undefined },
                                { path: ["address", "districtId"], value: undefined },
                                { path: ["address", "subDistrictId"], value: undefined },
                                { path: ["address", "postalCode"], value: undefined },
                            ]);
                            setDistrictTypeDropDown([]);
                        }
                    }}
                    labelKey="dbdProvinceName"
                    valueKey="provinceId"
                    placeholder="เลือกจังหวัด"
                    onClear={() => {
                        handleChange(
                            ["address", "provinceId"],
                            undefined
                        );
                        handleChange(
                            ["address", "districtId"],
                            undefined
                        );
                        handleChange(
                            ["address", "subDistrictId"],
                            undefined
                        );
                        handleChange(
                            ["address", "postalCode"],
                            undefined
                        );
                    }}
                    required
                    submited={submited}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))}
                />
            </BaseForm>
            <BaseForm required={true} label="อำเภอ/เขต">
                <Dropdown
                    data={districtDropDown}
                    value={
                        value?.address?.districtId ??
                        undefined
                    }
                    // onChange={(val) =>
                    //     handleChange(
                    //         ["address", "districtId"],
                    //         val
                    //     )
                    // }
                    onChange={(val, data) => {
                        if (data) {
                            handleChange(null, [
                                { path: ["address", "districtId"], value: data.districtId },
                                { path: ["address", "subDistrictId"], value: undefined },
                                { path: ["address", "postalCode"], value: undefined },
                            ]);
                            setDistrictTypeDropDown([]);
                        } else {
                            handleChange(null, [
                                { path: ["address", "districtId"], value: undefined },
                                { path: ["address", "subDistrictId"], value: undefined },
                                { path: ["address", "postalCode"], value: undefined },
                            ]);
                            setDistrictTypeDropDown([]);
                        }
                    }}
                    labelKey="dbdDistrictName"
                    valueKey="districtId"
                    placeholder="เลือกอำเภอ/เขต"
                    onClear={() => {
                        handleChange(
                            ["address", "districtId"],
                            undefined
                        );
                        handleChange(
                            ["address", "subDistrictId"],
                            undefined
                        );
                        handleChange(
                            ["address", "postalCode"],
                            undefined
                        );
                    }}
                    onOpen={() => {
                        if (
                            !value?.address?.provinceId
                        ) {
                            setDistrictTypeDropDown([]);
                            setSubDistrictDropDown([]);
                        } else {
                            RequestFormService.getRegistrationCreate(undefined,
                                value?.address?.provinceId, undefined
                            )
                                .then((res) => {
                                    setDistrictTypeDropDown(res.districts);
                                })
                                .catch((err) => {
                                    error({ title: err.error });
                                });
                        }
                    }}
                    required
                    submited={submited}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))}
                />
            </BaseForm>
            <BaseForm required={true} label="ตำบล/แขวง">
                <Dropdown
                    data={subDistrictDropDown}
                    value={
                        value?.address?.subDistrictId ??
                        undefined
                    }
                    onChange={(val, data) => {
                        handleChange(null, [
                            { path: ["address", "subDistrictId"], value: val },
                            { path: ["address", "postalCode"], value: data?.postalCode ?? undefined },
                        ]);
                    }}
                    labelKey="dbdSubDistrictName"
                    valueKey="subDistrictId"
                    placeholder="เลือกตำบล/แขวง"
                    onClear={() => {
                        handleChange(
                            ["address", "subDistrictId"],
                            undefined
                        );
                        handleChange(
                            ["address", "postalCode"],
                            undefined
                        );
                    }}
                    onOpen={() => {
                        if (
                            !value?.address?.districtId
                        ) {
                            setSubDistrictDropDown([]);
                        } else {
                            RequestFormService.getRegistrationCreate(undefined, undefined,
                                value?.address?.districtId
                            )
                                .then((res) => {
                                    setSubDistrictDropDown(res.subDistricts);
                                })
                                .catch((err) => {
                                    error({ title: err.error });
                                });
                        }
                    }}
                    required
                    submited={submited}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))}
                />
            </BaseForm>
            <BaseForm required={true} label="รหัสไปรษณีย์">
                <InputText
                    placeholder="รหัสไปรษณีย์"
                    value={value?.address?.postalCode ?? undefined}
                    maxLength={5}
                    onChange={(e) =>
                        handleChange(["address", "postalCode"], e)
                    }
                    required
                    submited={submited}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status ?? 0))}
                />
            </BaseForm>
        </div>
    )
}

export default PersonalAddressForm;