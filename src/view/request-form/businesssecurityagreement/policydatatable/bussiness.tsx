import { useEffect, useRef, useState } from "react";
import PopupDialog, { IPopupRef } from "../../../../component/ui/popupdialog.component";
import { ICountryMaster, IDistrictMaster, IJuristicType, IProvinceMaster, ISubDistrictMaster } from "../../../../model/master/masterdata.model";
import RequestFormService from "../../../../service/requestform.service";
import { useToast } from "../../../../component/ui/toastnotify.component";
import { useLoading } from "../../../../component/ui/loading.component";
import DataTable from "../../../../component/ui/datatable.component";
import { INPUT_CONTROL } from "../../../../const/requestform.const";
import BaseForm from "../../../../component/ui/baseform.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import InputText from "../../../../component/ui/inputtext.component";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";
import DatePicker from "../../../../component/ui/datepicker.component";
import { Button } from "../../../../component/ui/button.component";
import dayjs, { Dayjs } from "dayjs";
import InputTextArea from "../../../../component/ui/inputtextarea.component";
import { COLORS } from "../../../../const/color.const";
import { IAssetItemBussiness } from "../../../../model/request-form/insuranceregistration/assetitem.model";

interface IBussinessProps {
    value?: IAssetItemBussiness[];
    id?: number[]
    onChange?: (data: IAssetItemBussiness[]) => void;
    isEdit: boolean
    status?: number
    submitedlist?: boolean
    modeChange?: boolean
}

export const Bussiness: React.FC<IBussinessProps> = ({
    value,
    onChange,
    id,
    isEdit,
    submitedlist,
    status = 0,
    modeChange = undefined
}) => {

    const [provinceDropDown, setProvinceDropDown] = useState<IProvinceMaster[]>(
        []
    );

    const [districtDropDown, setDistrictTypeDropDown] = useState<
        IDistrictMaster[]
    >([]);

    const [subDistrictDropDown, setSubDistrictDropDown] = useState<
        ISubDistrictMaster[]
    >([]);

    const [juristicDropDown, setjuristicDropDown] = useState<
        IJuristicType[]
    >([]);

    const [nationalityDropDown, setNationalityDropDown] = useState<
        ICountryMaster[]
    >([]);

    const popupRef = useRef<IPopupRef>(null);

    const { success, error } = useToast();

    const [submited, setSubmited] = useState<boolean>(false);

    const { showLoading, hideLoading } = useLoading();

    const [showForm, setShowForm] = useState(false);

    const [selectedBussiness, setSelectedBussiness] =
        useState<IAssetItemBussiness | null>(null);

    const [editIndex, setEditIndex] = useState<number | null>(null);

    const handleEdit = (row: any, index: number) => {
        setSelectedBussiness(row);
        setEditIndex(index);
        popupRef.current?.openPopup();
    };

    const handleGetData = () => {
        showLoading();
        if (id && id.length > 0) {
            id.forEach((itemId) => {
                RequestFormService.getRegistrationCreate(itemId, undefined, undefined, 'provinces')
                    .then((res) => {
                        setProvinceDropDown(res.provinces);
                        setDistrictTypeDropDown(res.districts);
                        setSubDistrictDropDown(res.subDistricts);
                        setjuristicDropDown(res.juristic);
                        setNationalityDropDown(res.countryClass);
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

    }, []);

    useEffect(() => {
        const provinceId = selectedBussiness?.address?.provinceId;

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
    }, [selectedBussiness?.address?.provinceId]);

    useEffect(() => {
        const districtId = selectedBussiness?.address?.districtId;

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
    }, [selectedBussiness?.address?.districtId]);

    useEffect(() => {
        setShowForm(!!selectedBussiness?.letterOfConsent);
    }, [selectedBussiness?.letterOfConsent]);

    useEffect(() => {
        if (!Is) {
            handleChange(["juristicTypeOtherDetail"], "");
        }
    }, [selectedBussiness?.juristicTypeId === 10]);





    const handleChange = (path: string | string[], value: any) => {

        setSelectedBussiness((prev) => {
            if (!prev) return prev;

            const keys = Array.isArray(path) ? path : [path];

            const updated = { ...prev };
            let current: any = updated;

            for (let i = 0; i < keys.length - 1; i++) {
                const key = keys[i];

                // ถ้ายังไม่มี object ให้สร้างก่อน
                if (!current[key]) {
                    current[key] = {};
                } else {
                    current[key] = { ...current[key] };
                }

                current = current[key];
            }

            current[keys[keys.length - 1]] = value;
            return updated;
        });
    };

    const handleSave = () => {
        setSubmited(true)

        if (!selectedBussiness?.guaranteeBahtAmount || !selectedBussiness?.assetBahtAmount
            || !selectedBussiness?.address?.provinceId
            || !selectedBussiness?.address?.districtId
            || !selectedBussiness?.address?.subDistrictId
            || !selectedBussiness?.address?.postalCode
            || !selectedBussiness?.juristicTypeId
            || !selectedBussiness?.juristicNameTh
        ) {
            return
        }

        if (modeChange && (!selectedBussiness?.changeDetail || selectedBussiness?.changeDetail.trim() === "")) {
            return;
        }

        if (!selectedBussiness || editIndex === null || !value) return;
        const newBussiness = [...value];
        newBussiness[editIndex] = selectedBussiness;

        onChange?.(newBussiness);
        setSubmited(false)
        popupRef.current?.closePopup();
    };

    const clearLetterOfConsent = () => {
        handleChange(["letterOfConsent", "organizationName"], undefined)
        handleChange(["letterOfConsent", "documentName"], undefined)
        handleChange(["letterOfConsent", "documentNumber"], undefined)
        handleChange(["letterOfConsent", "documentDate"], undefined)
        handleChange(["letterOfConsent", "remark"], undefined)
        setShowForm(false)
    };

    const Is = selectedBussiness?.juristicTypeId === 10


    return (
        <>
            <div className="w-full mt-4 px-[25px] ">
                <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-lg p-[25px]">
                    <DataTable
                        header="หลักประกันประเภทกิจการ"
                        data={value ?? []}
                        columns={[
                            {
                                header: "ประเภทนิติบุคคล", key: "juristicTypeId",
                                render: (row: IAssetItemBussiness) => {
                                    const type = juristicDropDown.find(
                                        (type) => type.juristicTypeId === row.juristicTypeId
                                    );
                                    return type ? type.juristicName : "-";
                                }
                            },
                            {
                                header: "ประเทศที่จดทะเบียนนิติบุคคล", key: "registeredCountryId",
                                render: (row: IAssetItemBussiness) => {
                                    const type = nationalityDropDown.find(
                                        (type) => type.countryId === row.registeredCountryId
                                    );
                                    return type ? type.nationalityTh : "-";
                                }
                            },
                            { header: "เลขทะเบียนนิติบุคคล", key: "registrationNumber" },
                            { header: "ชื่อกิจการ", key: "juristicNameTh" },
                            {
                                header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)",
                                key: "guaranteeBahtAmount",
                                render: (data) => data.guaranteeBahtAmount != null ? Number(data.guaranteeBahtAmount).toLocaleString("th-TH", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                }) : "-",
                            },
                            {
                                header: "สถานะการกรอกข้อมูล",
                                key: "status",
                                render: (data) => {
                                    if ((data.guaranteeBahtAmount || 0) == 0 || (data.assetBahtAmount || 0) == 0
                                        || (data.address?.postalCode || 0) == 0
                                        || (data.address?.provinceId || 0) == 0 || (data.address?.districtId || 0) == 0
                                        || (data.address?.subDistrictId || 0) == 0
                                        || (data.juristicTypeId || 0) == 0
                                        || (data.juristicNameTh || undefined) == undefined
                                    ) {
                                        return <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>
                                    } else {
                                        return <span className="text-[#00A371]">ข้อมูลครบถ้วน</span>
                                    }
                                },
                            },
                        ]}
                        showNo
                        showAction
                        showEdit={!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)))}
                        showView={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        editFunction={handleEdit}
                        viewFunction={handleEdit}
                        showPagging={false}
                    />
                </div>
            </div>

            <PopupDialog ref={popupRef} header="กิจการ">
                <div className="w-full">
                    <div className="grid grid-cols-2 gap-4 px-6">

                        <BaseForm required label="Collateral Number">
                            <InputText
                                placeholder="Collateral Number"
                                value={selectedBussiness?.cbsCollateralNumber?.toString() ?? undefined}
                                disabled
                            />
                        </BaseForm>

                        <BaseForm></BaseForm>

                        <BaseForm label="ประเภทนิติบุคคล" required={true}>
                            <Dropdown
                                data={juristicDropDown}
                                placeholder="เลือกประเภทนิติบุคคล"
                                value={selectedBussiness?.juristicTypeId ?? undefined}
                                labelKey="juristicName"
                                valueKey="juristicTypeId"
                                required
                                submited={submited || submitedlist}
                                onChange={(val) => handleChange("juristicTypeId", val)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="ระบุประเภทนิติบุคคลอื่นๆ">
                            <InputText
                                placeholder="ระบุประเภทนิติบุคคลอื่นๆ"
                                value={selectedBussiness?.juristicTypeOtherDetail || ""}
                                onChange={(val) => handleChange("juristicTypeOtherDetail", val)}
                                disabled={((!Is) || (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)))}
                            />
                        </BaseForm>


                        <BaseForm label="ประเทศที่จดทะเบียนนิติบุคคล" >
                            <Dropdown
                                data={nationalityDropDown}
                                placeholder="ประเทศที่จดทะเบียนนิติบุคคล"
                                value={selectedBussiness?.registeredCountryId ?? undefined}
                                labelKey="nationalityTh"
                                valueKey="countryId"
                                onChange={(val) => handleChange("registeredCountryId", val)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>



                        <BaseForm label="เลขทะเบียนนิติบุคคล" >
                            <InputText
                                placeholder="เลขทะเบียนนิติบุคคล"
                                value={selectedBussiness?.registrationNumber || undefined}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                onChange={(val) => handleChange("registrationNumber", val)} />
                        </BaseForm>

                        <BaseForm label="ชื่อกิจการ" required={true}>
                            <InputText
                                placeholder="ชื่อกิจการ"
                                value={selectedBussiness?.juristicNameTh || ""}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                onChange={(val) => handleChange("juristicNameTh", val)}
                                required
                                submited={submited || submitedlist}
                            />
                        </BaseForm>

                        <BaseForm ></BaseForm>

                        <BaseForm label="เลขที่">
                            <InputText
                                placeholder="เลขที่"
                                value={selectedBussiness?.address?.addressNumber || ""}
                                maxLength={51}
                                onChange={(val) =>
                                    handleChange(["address", "addressNumber"], val)
                                }
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>



                        <BaseForm label="หมู่">
                            <InputText
                                placeholder="หมู่"
                                value={selectedBussiness?.address?.moo || ""}
                                maxLength={3}
                                onChange={(val) =>
                                    handleChange(["address", "moo"], val)
                                }
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="อาคาร">
                            <InputText
                                placeholder="อาคาร"
                                value={selectedBussiness?.address?.building || ""}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "building"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>
                        <BaseForm label="เลขที่ห้อง">
                            <InputText
                                placeholder="เลขที่ห้อง"
                                value={selectedBussiness?.address?.roomNumber || ""}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "roomNumber"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>
                        <BaseForm label="ชั้นที่">
                            <InputText
                                placeholder="ชั้นที่"
                                value={selectedBussiness?.address?.floor || ""}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "floor"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>
                        <BaseForm label="หมู่บ้าน">
                            <InputText
                                placeholder="หมู่บ้าน"
                                value={selectedBussiness?.address?.village || ""}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "village"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>
                        <BaseForm label="ตรอก/ซอย">
                            <InputText
                                placeholder="ตรอก/ซอย"
                                value={selectedBussiness?.address?.alley || ""}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "alley"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="ถนน">
                            <InputText
                                placeholder="ถนน"
                                value={selectedBussiness?.address?.road || ""}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "road"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="จังหวัด" required={true}>
                            <Dropdown
                                data={provinceDropDown}
                                value={
                                    selectedBussiness?.address?.provinceId ??
                                    undefined
                                }
                                onChange={(val, data) => {
                                    const prevProvinceId = selectedBussiness?.address?.provinceId;

                                    // ถ้าเลือกค่าใหม่ (หรือเลือกจาก list)
                                    const nextProvinceId = data ? data.provinceId : undefined;

                                    // set จังหวัด
                                    handleChange(["address", "provinceId"], nextProvinceId);

                                    // ✅ ถ้าเปลี่ยนจังหวัดจริง ๆ ให้ล้าง chain ลงไปทั้งหมด
                                    if (nextProvinceId !== prevProvinceId) {
                                        handleChange(["address", "districtId"], undefined);
                                        handleChange(["address", "subDistrictId"], undefined);
                                        handleChange(["address", "postalCode"], undefined);

                                        setDistrictTypeDropDown([]);
                                        setSubDistrictDropDown([]);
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
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>



                        <BaseForm label="อำเภอ/เขต" required={true}>
                            <Dropdown
                                data={districtDropDown}
                                value={
                                    selectedBussiness?.address?.districtId ??
                                    undefined
                                }
                                onChange={(val) => {
                                    const prevDistrictId = selectedBussiness?.address?.districtId;
                                    const nextDistrictId = val ?? undefined;

                                    handleChange(["address", "districtId"], nextDistrictId);

                                    // ✅ ถ้าเปลี่ยนอำเภอจริง ๆ → ล้างตำบล/รหัสไปรษณีย์
                                    if (nextDistrictId !== prevDistrictId) {
                                        handleChange(["address", "subDistrictId"], undefined);
                                        handleChange(["address", "postalCode"], undefined);
                                        setSubDistrictDropDown([]);
                                    }
                                }
                                }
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
                                        !selectedBussiness?.address?.provinceId
                                    ) {
                                        setDistrictTypeDropDown([]);
                                        setSubDistrictDropDown([]);
                                    } else {
                                        RequestFormService.getRegistrationCreate(undefined,
                                            selectedBussiness?.address?.provinceId, undefined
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
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>



                        <BaseForm label="ตำบล/แขวง" required={true}>
                            <Dropdown
                                data={subDistrictDropDown}
                                value={
                                    selectedBussiness?.address?.subDistrictId ??
                                    undefined
                                }
                                onChange={(val, data) => {
                                    handleChange(
                                        ["address", "subDistrictId"],
                                        val
                                    )
                                    handleChange(["address", "postalCode"], data?.postalCode);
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
                                        !selectedBussiness?.address?.districtId
                                    ) {
                                        setSubDistrictDropDown([]);
                                    } else {
                                        RequestFormService.getRegistrationCreate(undefined, undefined,
                                            selectedBussiness?.address?.districtId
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
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>



                        <BaseForm label="รหัสไปรษณีย์" required={true}>
                            <InputText
                                placeholder="รหัสไปรษณีย์"
                                value={selectedBussiness?.address?.postalCode ?? ""}
                                maxLength={5}
                                onChange={(e) =>
                                    handleChange(["address", "postalCode"], e)
                                }
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="มูลค่าทรัพย์สิน (บาท)" required={true}>
                            <InputNumberFormat
                                placeholder="มูลค่าทรัพย์สิน (บาท)"
                                value={selectedBussiness?.assetBahtAmount ?? 0}
                                onChange={(val) =>
                                    handleChange("assetBahtAmount", val)
                                }
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>



                        <BaseForm label="มูลค่าทรัพย์สิน (ตัวอักษร)" required>
                            <InputText placeholder="มูลค่าทรัพย์สิน (ตัวอักษร)"
                                value={CurrencyTextService.numberToThaiText(selectedBussiness?.assetBahtAmount ?? 0)} disabled />
                        </BaseForm>


                        <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required={true}>
                            <InputNumberFormat
                                placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                                value={selectedBussiness?.guaranteeBahtAmount ?? 0}
                                onChange={(val) =>
                                    handleChange("guaranteeBahtAmount", val)
                                }
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>



                        <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
                            <InputText placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                                value={CurrencyTextService.numberToThaiText(selectedBussiness?.guaranteeBahtAmount ?? 0)} disabled />
                        </BaseForm>

                        <div className="col-span-2">
                            <DataTable
                                header="ข้อมูลผู้ให้หลักประกัน"
                                data={selectedBussiness?.collacteralOwnerInfos ?? []}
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
                                showAction={false}
                                showEdit={false}
                                showPagging={false}
                            />
                        </div>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="mt-5 ml-6">
                        <label>หนังสือยินยอมของผู้อนุญาติให้ใช้สิทธิ</label>
                    </div>



                    {!showForm && isEdit && (
                        <div className="w-[120px] h-[40px] mt-3">
                            <Button
                                text="หนังสือยินยอม"
                                outline
                                onClick={() => setShowForm(true)}
                            />
                        </div>
                    )}
                    {showForm && isEdit && (
                        <>
                            <div className="w-[43px] h-[34px]  mt-3">
                                <Button
                                    outline
                                    bgColor="red"
                                    iconSrc="/icons/delete.svg"
                                    onClick={() => clearLetterOfConsent()}
                                />
                            </div>
                        </>
                    )}


                </div>

                {showForm && (<>
                    <div className="grid grid-cols-2 gap-4 px-6">
                        <BaseForm label="ชื่อหน่วยงาน">
                            <InputText
                                placeholder="ชื่อหน่วยงาน"
                                value={selectedBussiness?.letterOfConsent?.organizationName || ""}
                                onChange={(e) => handleChange(["letterOfConsent", "organizationName"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>



                        <BaseForm label="ชื่อหนังสือ">
                            <InputText
                                placeholder="ชื่อหนังสือ"
                                value={selectedBussiness?.letterOfConsent?.documentName || ""}
                                onChange={(e) => handleChange(["letterOfConsent", "documentName"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>



                        <BaseForm label="เลขที่หนังสือ">
                            <InputText
                                placeholder="เลขที่หนังสือ"
                                value={selectedBussiness?.letterOfConsent?.documentNumber || ""}
                                onChange={(e) => handleChange(["letterOfConsent", "documentNumber"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>



                        <BaseForm label="วันที่หนังสือ">
                            <DatePicker
                                pickerType="date"
                                placeholder="วันที่หนังสือ"
                                value={selectedBussiness?.letterOfConsent?.documentDate ?? undefined}
                                onChange={(val: Dayjs | null) =>
                                    handleChange(["letterOfConsent", "documentDate"], val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                                }
                                onClear={() => {
                                    handleChange(["letterOfConsent", "documentDate"], undefined);
                                }}
                                maxDate={dayjs()}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>


                    </div>
                    <div className="px-6">
                        <BaseForm label="รายละเอียดอื่น">
                            <InputTextArea
                                placeholder="รายละเอียดอื่น"
                                value={selectedBussiness?.letterOfConsent?.remark || ""}
                                onChange={(e) => handleChange(["letterOfConsent", "remark"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>
                    </div>

                </>)}
                {modeChange && (
                    <div className="w-[calc(100%-8px)] ">
                        <BaseForm label="รายละเอียดรายการแก้ไขสัญญาหลักประกันทางธุรกิจ" required={true}>
                            <InputTextArea
                                value={selectedBussiness?.changeDetail}
                                onChange={(e) => handleChange("changeDetail", e)}
                                placeholder="รายละเอียดรายการแก้ไขรายละเอียดหลักประกัน"
                                required
                                submited={submited}
                            />
                        </BaseForm>
                    </div>
                )}

                <div className="flex mt-6 space-x-4 mx-8 mb-4">
                    <div className="ml-auto flex space-x-4">
                        <Button
                            text={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)) ? "ปิด" : "ยกเลิก"}
                            bgColor={`${COLORS.BLACK[500]}`}
                            textColor="white"
                            className="p-[12px] text-[16px]"
                            onClick={() => {
                                popupRef.current?.closePopup();
                            }}
                        />
                        {!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))) && (
                            <Button
                                text="บันทึก"
                                className="p-[12px] text-[16px]  min-w-[100px]"
                                onClick={handleSave}
                            />
                        )}
                    </div>
                </div>
            </PopupDialog>
        </>
    );
}