import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import { useEffect, useRef, useState } from "react";
import Dropdown from "../../../component/ui/dropdown.component";
import RequestFormService from "../../../service/requestform.service";
import {
    ICountryMaster,
    IDistrictMaster,
    IJuristicType,
    IPrefixMaster,
    IProvinceMaster,
    ISubDistrictMaster,
} from "../../../model/master/masterdata.model";
import AddressService from "../../../service/address.service";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useLoading } from "../../../component/ui/loading.component";
import {
    IAddress,
    IIndividualInfo,
    IJuristicInfo,
    IPersonInfo,
    IPersonType,
} from "../../../model/request-form/insuranceregistration/insuranceregistration";
import PopupDialog, { IPopupRef } from "../../../component/ui/popupdialog.component";
import DataTable from "../../../component/ui/datatable.component";
import { Button } from "../../../component/ui/button.component";
import { COLORS } from "../../../const/color.const";
import DataTableEdit from "../../../component/ui/datatableedit.component";
import { INPUT_CONTROL } from "../../../const/requestform.const";

// export interface IFormData {
//   cifNumber: string;
//   personType: IPersonType
//   address: IAddress;
//   individualInfo: IIndividualInfo;
//   juristicInfo: IJuristicInfo;
// }
interface IErrorMessage {
    cifNumber?: string;
    personType?: IPersonType;
    address?: IAddress;
    individualInfo?: IIndividualInfo;
    juristicInfo?: IJuristicInfo;
}
interface IMockType {
    value: string;
    label: string;
}
interface Props {
    value?: IPersonInfo[];
    mode?: "edit" | "view" | undefined;
    onChange?: (data: IPersonInfo[]) => void;
    id?: number[]
    control: number[]
    submitedlist?: boolean
    isEdit: boolean
    status: number
}
const PersonalGuarantorInfoForm: React.FC<Props> = ({ onChange, mode, value, id, control, isEdit, submitedlist, status }) => {

    const [submited, setSubmited] = useState<boolean>(false);


    const popupRef = useRef<IPopupRef>(null);
    const [editIndex, setEditIndex] = useState<number | null>(null);

    const [prefixTypeDropDown, setPrefixTypeDropDown] = useState<IPrefixMaster[]>([
    ]);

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

    const [nationalityDropDown, setNationalityDropDown] = useState<
        ICountryMaster[]
    >([]);

    const [formData, setFormData] = useState<Partial<IPersonInfo>>({
    });

    const [juristicTypeDropDown, setJuristicTypeDropDown] = useState<
        IJuristicType[]
    >([]);

    const [errorMessage, setErrorMessage] = useState<
        Record<string, string | undefined>
    >({});

    const handleChange = (path: (string | number)[], value: any) => {
        setFormData((prev) => {
            const newData = structuredClone(prev);
            let current: any = newData;

            for (let i = 0; i < path.length - 1; i++) {
                const key = path[i];
                if (!current[key]) current[key] = {};
                current = current[key];
            }

            current[path[path.length - 1]] = value;

            return newData;
        });

        setErrorMessage((prev) => {
            const newErr = { ...prev };
            const key = path.join(".");
            if (newErr[key]) newErr[key] = undefined;
            return newErr;
        });


    };

    const handleEdit = (row: any, index: number) => {
        setFormData(row);
        setEditIndex(index);
        popupRef.current?.openPopup();
    };
    const handleSave = () => {
        setSubmited(true)

        if (control.includes(6)) {
            if (!formData?.individualInfo?.prefixThId
            ) {
                return
            }
        }
        if (control.includes(7)) {
            if (!formData?.individualInfo?.firstNameTh
            ) {
                return
            }
        }
        if (control.includes(8)) {
            if (!formData?.individualInfo?.lastNameTh
            ) {
                return
            }
        }
        if (control.includes(12)) {
            if (!formData?.juristicInfo?.juristicNameTh
            ) {
                return
            }
        }

        if (control.includes(3)) {
            if (!formData?.address?.addressNumber || !formData?.address?.provinceId
                || !formData?.address?.districtId || !formData?.address?.subDistrictId
                || !formData?.address?.postalCode
            ) {
                return
            }
        }

        if (!formData || editIndex === null || !value) return;

        const newDeposits = [...value];
        newDeposits[editIndex] = formData;

        onChange?.(newDeposits);

        popupRef.current?.closePopup();
    };

    const handleGetData = () => {
        if (id && id.length > 0) {
            id.forEach((itemId) => {
                showLoading();
                RequestFormService.getRegistrationCreate(itemId, undefined, undefined, 'provinces')
                    .then((res) => {
                        setProvinceDropDown(res.provinces);
                        setDistrictTypeDropDown(res.districts);
                        setSubDistrictDropDown(res.subDistricts);
                        setNationalityDropDown(res.countryClass);
                        setPrefixTypeDropDown(res.prefixs)
                        setJuristicTypeDropDown(res.juristic)
                        hideLoading();
                    })
                    .catch((err) => {
                        error({ title: err.error });
                        hideLoading();
                    });
            })
        }
    };

    useEffect(() => {
        handleGetData();
    }, [id]);

    useEffect(() => {
        const provinceId = formData?.address?.provinceId;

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
    }, [formData?.address?.provinceId]);

    useEffect(() => {
        const districtId = formData?.address?.districtId;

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
    }, [formData?.address?.districtId]);


    const Is = formData.personType?.personTypeId === 2

    const Isju = formData.juristicInfo?.juristicTypeId === 10


    return (
        <>
            <div className="w-full mt-[0.7rem]">
                <DataTable
                    header="ข้อมูลผู้ให้หลักประกัน"
                    data={value ?? []}
                    columns={[
                        {
                            header: "ประเภทผู้ให้หลักประกัน", key: "", render: (data) => {
                                return data.personType?.personTypeTh
                            },
                        },
                        {
                            header: "ชื่อผู้ให้หลักประกัน", key: "", render: (data) => {
                                return data.personType?.personTypeId === 2 ? data.juristicInfo?.juristicNameTh : data.individualInfo?.firstNameTh + ' ' + data.individualInfo?.lastNameTh
                            },
                        },
                        {
                            header: "หมายเลขบัตรประจำตัวประชาชน/เลขขทะเบียนนิติบุคคล", key: "", render: (data) => {
                                return data.personType?.personTypeId === 2 ? data.juristicInfo?.registrationNumber : data.individualInfo?.identificationDocumentValue
                            },
                        },
                        {
                            header: "CIF", key: "", render: (data) => {
                                return data.cifNumber
                            },
                        },
                    ]}
                    showNo
                    showAction
                    showEdit={isEdit && (INPUT_CONTROL.ENABLED_RM1.includes(status))}
                    showView={!(isEdit && (INPUT_CONTROL.ENABLED_RM1.includes(status)))}
                    showHeader={false}
                    editFunction={handleEdit}
                    viewFunction={handleEdit}
                    showPagging={false}
                />

            </div>

            <PopupDialog ref={popupRef} header="ข้อมูลผู้ให้หลักประกัน">
                <div className="w-full">
                    <div className="grid grid-cols-2 gap-4 px-6">
                        <BaseForm required label="CIF">
                            <InputText
                                placeholder="CIF"
                                value={formData.cifNumber ?? undefined}
                                maxLength={51}
                                onChange={(e) => handleChange(["cifNumber"], e)}
                                disabled
                            />
                        </BaseForm>
                        {!Is && (
                            <BaseForm required={true} label="คำนำหน้าชื่อ">
                                <Dropdown
                                    data={prefixTypeDropDown}
                                    value={formData.individualInfo?.prefixThId ?? undefined}
                                    onChange={(val) =>
                                        handleChange(["individualInfo", "prefixThId"], val)
                                    }
                                    labelKey="dbdPrefixNameTh"
                                    valueKey="prefixId"
                                    required
                                    submited={submited || submitedlist}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(6))}
                                />
                            </BaseForm>
                        )}
                        {!Is && (
                            <BaseForm required label="ชื่อ">
                                <InputText
                                    placeholder="ชื่อ"
                                    value={formData.individualInfo?.firstNameTh ?? undefined}
                                    maxLength={51}
                                    required
                                    onChange={(e) => handleChange(["individualInfo", "firstNameTh"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(7))}
                                />
                            </BaseForm>
                        )}
                        {!Is && (
                            <BaseForm required label="นามสกุล">
                                <InputText
                                    placeholder="นามสกุล"
                                    value={formData.individualInfo?.lastNameTh ?? undefined}
                                    maxLength={51}
                                    required
                                    onChange={(e) => handleChange(["individualInfo", "lastNameTh"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(8))}
                                />
                            </BaseForm>
                        )}
                        {Is && (
                            <BaseForm required={true} label="ชื่อนิติบุคคล">
                                <InputText
                                    placeholder="ชื่อนิติบุคคล"
                                    value={formData.juristicInfo?.juristicNameTh ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["juristicInfo", "juristicNameTh"], e)}
                                    required
                                    submited={submited || submitedlist}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(12))}
                                />
                            </BaseForm>
                        )}
                        {/* ที่อยู่ */}
                        <BaseForm required={true} label="เลขที่">
                            <InputText
                                placeholder="เลขที่"
                                value={formData.address?.addressNumber ?? undefined}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "addressNumber"], e)}
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(3))}
                            />
                        </BaseForm>
                        <BaseForm label="หมู่ที่">
                            <InputText
                                placeholder="หมู่ที่"
                                value={formData.address?.moo ?? undefined}
                                maxLength={3}
                                onChange={(e) => handleChange(["address", "moo"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(3))}
                            />
                        </BaseForm>
                        <BaseForm label="อาคาร">
                            <InputText
                                placeholder="อาคาร"
                                value={formData.address?.building ?? undefined}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "building"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(3))}
                            />
                        </BaseForm>
                        <BaseForm label="เลขที่ห้อง">
                            <InputText
                                placeholder="เลขที่ห้อง"
                                value={formData.address?.roomNumber ?? undefined}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "roomNumber"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(3))}
                            />
                        </BaseForm>
                        <BaseForm label="ชั้นที่">
                            <InputText
                                placeholder="ชั้นที่"
                                value={formData.address?.floor ?? undefined}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "floor"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(3))}
                            />
                        </BaseForm>
                        <BaseForm label="หมู่บ้าน">
                            <InputText
                                placeholder="หมู่บ้าน"
                                value={formData.address?.village ?? undefined}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "village"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(3))}
                            />
                        </BaseForm>
                        <BaseForm label="ตรอก/ซอย">
                            <InputText
                                placeholder="ตรอก/ซอย"
                                value={formData.address?.alley ?? undefined}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "alley"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(3))}
                            />
                        </BaseForm>
                        <BaseForm label="ถนน">
                            <InputText
                                placeholder="ถนน"
                                value={formData.address?.road ?? undefined}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "road"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(3))}
                            />
                        </BaseForm>
                        <BaseForm required={true} label="จังหวัด">
                            <Dropdown
                                data={provinceDropDown}
                                value={formData.address?.provinceId ?? undefined}
                                onChange={(val, data) => {
                                    if (data) {
                                        handleChange(["address", "provinceId"], data.provinceId);
                                        if (data.provinceId !== formData.address?.provinceId) {
                                            handleChange(["address", "districtId"], undefined);
                                            handleChange(["address", "subDistrictId"], undefined);
                                            handleChange(["address", "postalCode"], undefined);
                                            setDistrictTypeDropDown([]);
                                        }
                                    } else {
                                        handleChange(["address", "provinceId"], undefined);
                                        handleChange(["address", "districtId"], undefined);
                                        handleChange(["address", "subDistrictId"], undefined);
                                        handleChange(["address", "postalCode"], undefined);
                                        setDistrictTypeDropDown([]);
                                    }
                                }}
                                labelKey="dbdProvinceName"
                                valueKey="provinceId"
                                placeholder="เลือกจังหวัด"
                                onClear={() => {
                                    handleChange(["address", "provinceId"], undefined);
                                    handleChange(["address", "districtId"], undefined);
                                    handleChange(["address", "subDistrictId"], undefined);
                                    handleChange(["address", "postalCode"], undefined);
                                }}
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(3))}
                            />
                        </BaseForm>
                        <BaseForm required={true} label="อำเภอ/เขต">
                            <Dropdown
                                data={districtDropDown}
                                value={formData.address?.districtId ?? undefined}
                                onChange={(val, data) => {
                                    if (data) {
                                        handleChange(["address", "districtId"], data.districtId);
                                        if (data.districtId !== formData.address?.districtId) {
                                            handleChange(["address", "subDistrictId"], undefined);
                                            handleChange(["address", "postalCode"], undefined);
                                            setSubDistrictDropDown([]);
                                        }
                                    } else {
                                        handleChange(["address", "districtId"], undefined);
                                        handleChange(["address", "subDistrictId"], undefined);
                                        handleChange(["address", "postalCode"], undefined);
                                        setSubDistrictDropDown([]);
                                    }
                                }}
                                // onChange={(val) => handleChange(["address", "districtId"], val)}
                                labelKey="dbdDistrictName"
                                valueKey="districtId"
                                placeholder="เลือกอำเภอ/เขต"
                                onClear={() => {
                                    handleChange(["address", "districtId"], undefined);
                                    handleChange(["address", "subDistrictId"], undefined);
                                    handleChange(["address", "postalCode"], undefined);
                                }}
                                onOpen={() => {
                                    if (!formData.address?.provinceId) {
                                        setDistrictTypeDropDown([]);
                                        setSubDistrictDropDown([]);
                                    } else {
                                        RequestFormService.getRegistrationCreate(undefined,
                                            formData?.address?.provinceId, undefined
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
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(3))}
                            />
                        </BaseForm>
                        <BaseForm required={true} label="ตำบล/แขวง">
                            <Dropdown
                                data={subDistrictDropDown}
                                value={formData.address?.subDistrictId ?? undefined}
                                onChange={(val, data) => {
                                    handleChange(["address", "subDistrictId"], val)
                                    handleChange(["address", "postalCode"], data?.postalCode)
                                }}
                                labelKey="dbdSubDistrictName"
                                valueKey="subDistrictId"
                                placeholder="เลือกตำบล/แขวง"
                                onClear={() => { handleChange(["address", "subDistrictId"], undefined); handleChange(["address", "postalCode"], undefined); }}
                                onOpen={() => {
                                    if (!formData.address?.districtId) {
                                        setSubDistrictDropDown([]);
                                    } else {
                                        RequestFormService.getRegistrationCreate(undefined, undefined,
                                            formData?.address?.districtId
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
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(3))}
                            />
                        </BaseForm>
                        <BaseForm required={true} label="รหัสไปรษณีย์">
                            <InputText
                                placeholder="รหัสไปรษณีย์"
                                maxLength={5}
                                value={formData.address?.postalCode ?? undefined}
                                onChange={(e) => handleChange(["address", "postalCode"], e)}
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) || (!control.includes(3))}
                            />
                        </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                        <div className="ml-auto flex space-x-4">
                            <Button
                                text={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status)) ? "ปิด" : "ยกเลิก"}
                                bgColor={`${COLORS.BLACK[500]}`}
                                textColor="white"
                                className="p-[12px] text-[16px]"
                                onClick={() => {
                                    popupRef.current?.closePopup();
                                }}
                            />
                            {!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))) && (
                                <Button
                                    text="บันทึก"
                                    className="p-[12px] text-[16px]  min-w-[100px]"
                                    onClick={handleSave}
                                />
                            )
                            }
                        </div>
                    </div>
                </div>
            </PopupDialog >

        </>
    );
};

export default PersonalGuarantorInfoForm;
