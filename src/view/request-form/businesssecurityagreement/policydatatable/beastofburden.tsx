import { useEffect, useRef, useState } from "react";
import { IBeastOfBurdenTypeMaster, ICountryMaster, IDistrictMaster, IIdentificationDocumentType, IJuristicType, IPrefixMaster, IProvinceMaster, ISubDistrictMaster } from "../../../../model/master/masterdata.model";
import { IAssetItemBeastOfBurden, IAssetItemCar } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import PopupDialog, { IPopupRef } from "../../../../component/ui/popupdialog.component";
import { useToast } from "../../../../component/ui/toastnotify.component";
import { useLoading } from "../../../../component/ui/loading.component";
import RequestFormService from "../../../../service/requestform.service";
import { INPUT_CONTROL } from "../../../../const/requestform.const";
import DataTable from "../../../../component/ui/datatable.component";
import BaseForm from "../../../../component/ui/baseform.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import SingleRadio from "../../../../component/ui/radiobutton.component";
import InputText from "../../../../component/ui/inputtext.component";
import DatePicker from "../../../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";
import { Button } from "../../../../component/ui/button.component";

import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";
import InputTextArea from "../../../../component/ui/inputtextarea.component";
import { COLORS } from "../../../../const/color.const";

interface IBeastOfBurdenProps {
    value?: IAssetItemBeastOfBurden[];
    id?: number[]
    onChange?: (data: IAssetItemBeastOfBurden[]) => void;
    isEdit: boolean
    status?: number
    submitedlist?: boolean
    modeChange?: boolean
}

export const BeastOfBurden: React.FC<IBeastOfBurdenProps> = ({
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

    const [nationalityDropDown, setNationalityDropDown] = useState<
        ICountryMaster[]
    >([]);
    const [juristicTypeDropDown, setJuristicTypeDropDown] = useState<
        IJuristicType[]
    >([]);

    const [identificationDropDown, setidentificationDropDown] = useState<
        IIdentificationDocumentType[]
    >([]);

    const [prefixDropDown, setPrefixDropDown] = useState<
        IPrefixMaster[]
    >([]);

    const [BeastOfBurdenDropDown, setBeastOfBurdenDropDown] = useState<
        IBeastOfBurdenTypeMaster[]
    >([]);


    const popupRef = useRef<IPopupRef>(null);

    const { success, error } = useToast();

    const [submited, setSubmited] = useState<boolean>(false);

    const { showLoading, hideLoading } = useLoading();

    const [showForm, setShowForm] = useState(false);

    const [selectedBeastOfBurden, setSelectedBeastOfBurden] =
        useState<IAssetItemBeastOfBurden>({
            isRegisteredNumber: true,
        });

    const [editIndex, setEditIndex] = useState<number | null>(null);

    const handleEdit = (row: any, index: number) => {
        setSelectedBeastOfBurden(
            row
                ? {
                    ...row,
                    isRegisteredNumber: row.isRegisteredNumber ?? true,
                    otherCreditorAddress: row.otherCreditorAddressId
                        ? {
                            ...row.otherCreditorAddress,
                            otherCreditorAddressId: row.otherCreditorAddressId,
                        }
                        : null,
                }
                : null
        );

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
                        setNationalityDropDown(res.countryClass);
                        setPrefixDropDown(res.prefixs)
                        setJuristicTypeDropDown(res.juristic)
                        setidentificationDropDown(res.identificationDocumentType)
                        setBeastOfBurdenDropDown(res.beastOfBurdenTypeOption)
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
        const provinceId = selectedBeastOfBurden?.otherCreditorAddress?.provinceId;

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
    }, [selectedBeastOfBurden?.otherCreditorAddress?.provinceId]);

    useEffect(() => {
        const districtId = selectedBeastOfBurden?.otherCreditorAddress?.districtId;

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
    }, [selectedBeastOfBurden?.otherCreditorAddress?.districtId]);

    useEffect(() => {
        const person = selectedBeastOfBurden?.otherCreditorIndividual;
        const juristic = selectedBeastOfBurden?.otherCreditorJuristic;
        const addr = selectedBeastOfBurden?.otherCreditorAddress;

        const hasPersonData =
            !!person?.firstNameTh ||
            !!person?.lastNameTh ||
            !!person?.phoneNumber ||
            !!person?.nationalityId ||
            !!person?.prefixThId ||
            !!person?.identificationDocument?.value ||
            !!person?.identificationDocument?.expiredDate ||
            !!person?.identificationDocument?.identificationDocumentType?.identificationDocumentTypeId ||
            !!person?.identificationDocument?.identificationDocumentTypeOtherValue;

        const hasJuristicData =
            !!juristic?.juristicNameTh ||
            !!juristic?.registrationNumber ||
            !!juristic?.juristicTypeId ||
            !!juristic?.juristicTypeOtherValue ||
            !!juristic?.registeredCountryId;

        const hasAddressData =
            !!addr?.addressNumber ||
            !!addr?.moo ||
            !!addr?.building ||
            !!addr?.roomNumber ||
            !!addr?.floor ||
            !!addr?.village ||
            !!addr?.alley ||
            !!addr?.road ||
            !!addr?.provinceId ||
            !!addr?.districtId ||
            !!addr?.subDistrictId ||
            !!addr?.postalCode;

        const hasData = hasPersonData || hasJuristicData || hasAddressData;

        if (hasData) setShowForm(true);
    }, [
        // PERSON
        selectedBeastOfBurden?.otherCreditorIndividual?.firstNameTh,
        selectedBeastOfBurden?.otherCreditorIndividual?.lastNameTh,
        selectedBeastOfBurden?.otherCreditorIndividual?.phoneNumber,
        selectedBeastOfBurden?.otherCreditorIndividual?.nationalityId,
        selectedBeastOfBurden?.otherCreditorIndividual?.prefixThId,
        selectedBeastOfBurden?.otherCreditorIndividual?.identificationDocument?.value,
        selectedBeastOfBurden?.otherCreditorIndividual?.identificationDocument?.expiredDate,
        selectedBeastOfBurden?.otherCreditorIndividual?.identificationDocument?.identificationDocumentType?.identificationDocumentTypeId,
        selectedBeastOfBurden?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue,

        // JURISTIC
        selectedBeastOfBurden?.otherCreditorJuristic?.juristicNameTh,
        selectedBeastOfBurden?.otherCreditorJuristic?.registrationNumber,
        selectedBeastOfBurden?.otherCreditorJuristic?.juristicTypeId,
        selectedBeastOfBurden?.otherCreditorJuristic?.juristicTypeOtherValue,
        selectedBeastOfBurden?.otherCreditorJuristic?.registeredCountryId,

        // ADDRESS
        selectedBeastOfBurden?.otherCreditorAddress?.addressNumber,
        selectedBeastOfBurden?.otherCreditorAddress?.moo,
        selectedBeastOfBurden?.otherCreditorAddress?.building,
        selectedBeastOfBurden?.otherCreditorAddress?.roomNumber,
        selectedBeastOfBurden?.otherCreditorAddress?.floor,
        selectedBeastOfBurden?.otherCreditorAddress?.village,
        selectedBeastOfBurden?.otherCreditorAddress?.alley,
        selectedBeastOfBurden?.otherCreditorAddress?.road,
        selectedBeastOfBurden?.otherCreditorAddress?.provinceId,
        selectedBeastOfBurden?.otherCreditorAddress?.districtId,
        selectedBeastOfBurden?.otherCreditorAddress?.subDistrictId,
        selectedBeastOfBurden?.otherCreditorAddress?.postalCode,
    ]);

    useEffect(() => {
        if (identification) {
            handleChange(["otherCreditorIndividual", "identificationDocument", "identificationDocumentTypeOtherValue"], "");
        }
    }, [selectedBeastOfBurden?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId === 2]);


    useEffect(() => {
        if (!Is) {
            handleChange(["otherCreditorJuristic", "juristicTypeOtherValue"], "");
        }
    }, [selectedBeastOfBurden?.otherCreditorJuristic?.juristicTypeId === 10]);


    const handleChange = (path: string | string[], value: any) => {

        setSelectedBeastOfBurden((prev) => {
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

        if (!selectedBeastOfBurden?.guaranteeBahtAmount || !selectedBeastOfBurden?.assetBahtAmount
        ) {
            return
        }

        if (modeChange && (!selectedBeastOfBurden?.changeDetail || selectedBeastOfBurden?.changeDetail.trim() === "")) {
            return;
        }

        if (!selectedBeastOfBurden || editIndex === null || !value) return;
        const newBeastOfBurden = [...value];
        newBeastOfBurden[editIndex] = selectedBeastOfBurden;

        onChange?.(newBeastOfBurden);
        setSubmited(false)
        popupRef.current?.closePopup();
    };

    const isRegistered = selectedBeastOfBurden?.isRegisteredNumber ?? true;


    const creditorType =
        selectedBeastOfBurden?.otherCreditorPersonType?.personTypeId === 2
            ? "JURISTIC"
            : "PERSON";

    const identification = selectedBeastOfBurden?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId !== 2

    const Is = selectedBeastOfBurden?.otherCreditorJuristic?.juristicTypeId === 10

    return (
        <>
            <div className="w-full mt-4 px-[25px] ">
                <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-lg p-[25px]">
                    <DataTable
                        header="หลักประกันประเภทสัตว์พาหนะ"
                        data={value ?? []}
                        columns={[
                            {
                                header: "ชนิด/ประเภทสัตว์พาหนะ", key: "beastOfBurdenTypeId",
                                render: (row: IAssetItemBeastOfBurden) => {
                                    const type = BeastOfBurdenDropDown.find(
                                        (type) => type.beastOfBurdenTypeId === row.beastOfBurdenTypeId
                                    );
                                    return type ? type.dbdBeastOfBurdenTypeName : "-";
                                }
                            },
                            { header: "ตั๋วรูปพรรณ", key: "identityTicket" },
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
                                    if ((data.assetBahtAmount || 0) == 0 || (data.guaranteeBahtAmount || 0) == 0) {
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

            <PopupDialog ref={popupRef} header="สัตว์พาหนะ">
                <div className="w-full">
                    <div className="grid grid-cols-2 gap-4 px-6">
                        <BaseForm label="ประเภทการมีทะเบียน" >
                            <div className="flex gap-12">
                                <SingleRadio
                                    id="hasRegister"
                                    value="YES"
                                    label="มีทะเบียน"
                                    selectedValue={isRegistered ? "YES" : "NO"}
                                    onChange={() => handleChange("isRegisteredNumber", true)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />

                                <SingleRadio
                                    id="noRegister"
                                    value="NO"
                                    label="ไม่มีทะเบียน"
                                    selectedValue={isRegistered ? "YES" : "NO"}
                                    onChange={() => handleChange("isRegisteredNumber", false)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </div>
                        </BaseForm>
                        <div></div>

                        <BaseForm required label="Collateral Number">
                            <InputText
                                placeholder="Collateral Number"
                                value={selectedBeastOfBurden?.cbsCollateralNumber?.toString() ?? undefined}
                                disabled
                            />
                        </BaseForm>

                        <BaseForm></BaseForm>

                        {isRegistered && (
                            <BaseForm label="ชนิด/ประเภทสัตว์พาหนะ">
                                <Dropdown
                                    data={BeastOfBurdenDropDown}
                                    placeholder="ชนิด/ประเภทสัตว์พาหนะ"
                                    value={selectedBeastOfBurden?.beastOfBurdenTypeId ?? undefined}
                                    labelKey="dbdBeastOfBurdenTypeName"
                                    valueKey="beastOfBurdenTypeId"
                                    onChange={(val) => handleChange("beastOfBurdenTypeId", val)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>
                        )}
                        {!isRegistered && (
                            <BaseForm label="เอกสารแสดงสิทธิอื่นๆ" >
                                <InputText
                                    placeholder="เอกสารแสดงสิทธิอื่นๆ"
                                    value={selectedBeastOfBurden?.referenceBeastOfBurdenDocumentOtherDetail ?? ""
                                    }
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("referenceBeastOfBurdenDocumentOtherDetail", val)} />
                            </BaseForm>
                        )}

                        <BaseForm></BaseForm>

                        <BaseForm label="ตั๋วรูปพรรณ" >
                            <InputText
                                placeholder="ตั๋วรูปพรรณ"
                                value={selectedBeastOfBurden?.identityTicket ?? ""
                                }
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                onChange={(val) => handleChange("identityTicket", val)} />
                        </BaseForm>

                        <BaseForm label="จำนวน/ปริมาณ" >
                            <InputNumberFormat
                                placeholder="จำนวน/ปริมาณ"
                                value={
                                    selectedBeastOfBurden?.beastOfBurdenQuantity ?? 0
                                }
                                onChange={(e) =>
                                    handleChange("beastOfBurdenQuantity", e)
                                }
                                maxDecimal={0}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="หน่วย" >
                            <InputText
                                placeholder="หน่วย"
                                value={selectedBeastOfBurden?.unit ?? ""
                                }
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                onChange={(val) => handleChange("unit", val)} />
                        </BaseForm>

                        <BaseForm label="วันเดือนปีที่ได้มา" >
                            <DatePicker
                                pickerType="date"
                                placeholder="วันเดือนปีที่ได้มา"
                                value={selectedBeastOfBurden?.receiveDate ?? ""}
                                onChange={(val: Dayjs | null) =>
                                    handleChange("receiveDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                                }
                                onClear={() => {
                                    handleChange("receiveDate", undefined);
                                }}

                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="มูลค่าทรัพย์สิน (บาท)" required={true}>
                            <InputNumberFormat
                                placeholder="มูลค่าทรัพย์สิน (บาท)"
                                value={selectedBeastOfBurden?.assetBahtAmount ?? 0}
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
                                value={CurrencyTextService.numberToThaiText(selectedBeastOfBurden?.assetBahtAmount ?? 0)} disabled />
                        </BaseForm>


                        <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required={true}>
                            <InputNumberFormat
                                placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                                value={selectedBeastOfBurden?.guaranteeBahtAmount ?? 0}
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
                                value={CurrencyTextService.numberToThaiText(selectedBeastOfBurden?.guaranteeBahtAmount ?? 0)} disabled />
                        </BaseForm>
                        <div className="col-span-2">
                            <DataTable
                                header="ข้อมูลผู้ให้หลักประกัน"
                                data={selectedBeastOfBurden?.collacteralOwnerInfos || []}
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
                        {isRegistered && (<>
                            <div className="grid grid-cols-2 ">
                                <label className="mt-2">เจ้าหนี้บุริมสิทธิรายอื่น</label>
                                <div>
                                    <div>
                                        {!showForm && isEdit && (
                                            <div className="w-[120px] h-[40px]">
                                                <Button
                                                    text="เพิ่มเจ้าหนี้"
                                                    outline
                                                    onClick={() => setShowForm(true)}
                                                />
                                            </div>
                                        )}
                                        {showForm && isEdit && (
                                            <>
                                                <div className="w-[43px] h-[34px]">
                                                    <Button
                                                        outline
                                                        bgColor="red"
                                                        iconSrc="/icons/delete.svg"
                                                        onClick={() => setShowForm(false)}
                                                    />
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div></div>

                            {showForm && (<>
                                <div className="w-[calc(100%-8px)]">
                                    <BaseForm label="ประเภทเจ้าหนี้บุริมสิทธิ">
                                        <div className="flex gap-6 pl-2 pt-1">
                                            <SingleRadio
                                                id="person"
                                                value="PERSON"
                                                label="บุคคลธรรมดา"
                                                selectedValue={creditorType}
                                                onChange={(e) => {
                                                    handleChange(
                                                        ["otherCreditorPersonType", "personTypeId"],
                                                        1
                                                    )
                                                }}
                                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}

                                            />
                                            <SingleRadio
                                                id="juristic"
                                                value="JURISTIC"
                                                label="นิติบุคคล"
                                                selectedValue={creditorType}
                                                onChange={(e) => {
                                                    handleChange(
                                                        ["otherCreditorPersonType", "personTypeId"],
                                                        2
                                                    )
                                                }}
                                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}

                                            />
                                        </div>
                                    </BaseForm>
                                </div>

                                {creditorType === "PERSON" && (<>
                                    <div></div>
                                    <BaseForm className="col-span-2" label="สัญชาติ">
                                        <Dropdown
                                            data={nationalityDropDown}
                                            value={selectedBeastOfBurden?.otherCreditorIndividual?.nationalityId ?? undefined}
                                            onChange={(val) =>
                                                handleChange(["otherCreditorIndividual", "nationalityId"], val)
                                            }
                                            labelKey="nationalityTh"
                                            valueKey="countryId"
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <div></div>

                                    <BaseForm label="หลักฐานแสดงตัวตน">
                                        <Dropdown
                                            data={identificationDropDown}
                                            value={selectedBeastOfBurden?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId ?? undefined}
                                            onChange={(val) =>
                                                handleChange(["otherCreditorIndividual", "identificationDocument", "identificationDocumentTypeId"], val)
                                            }
                                            labelKey="identificationDocumentTypeTh"
                                            valueKey="identificationDocumentTypeId"
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>


                                    <BaseForm label="ระบุหลักฐานแสดงตัวตน กรณีบัตรอื่นๆ">
                                        <InputText
                                            placeholder="ระบุหลักฐานแสดงตัวตน กรณีบัตรอื่นๆ"
                                            value={selectedBeastOfBurden?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue ?? undefined}
                                            maxLength={51}
                                            onChange={(val) =>
                                                handleChange(["otherCreditorIndividual", "identificationDocument", "identificationDocumentTypeOtherValue"], val)
                                            }
                                            disabled={((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))) || identification}
                                        />
                                    </BaseForm>




                                    <BaseForm label="เลขที่หลักฐานแสดงตัวตน">
                                        <InputText
                                            placeholder="เลขที่หลักฐานแสดงตัวตน"
                                            value={selectedBeastOfBurden?.otherCreditorIndividual?.identificationDocument?.value ?? undefined}
                                            maxLength={51}
                                            onChange={(val) =>
                                                handleChange(["otherCreditorIndividual", "identificationDocument", "value"], val)
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>



                                    <BaseForm label="วันหมดอายุหลักฐานแสดงตัวตน">
                                        <DatePicker
                                            pickerType="date"
                                            placeholder="วันหมดอายุหลักฐานแสดงตัวตน"
                                            value={selectedBeastOfBurden?.otherCreditorIndividual?.identificationDocument?.expiredDate ?? ""}
                                            onChange={(date: Dayjs, dateString: string | string[]) =>
                                                handleChange(["otherCreditorIndividual", "identificationDocument", "expiredDate"], date?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                                            }
                                            onClear={() => {
                                                handleChange(["otherCreditorIndividual", "identificationDocument", "expiredDate"], undefined);
                                            }}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="คำนำหน้า">
                                        <Dropdown
                                            data={prefixDropDown}
                                            value={selectedBeastOfBurden?.otherCreditorIndividual?.prefixThId ?? undefined}
                                            labelKey="dbdPrefixNameTh"
                                            valueKey="prefixId"
                                            onChange={(val) =>
                                                handleChange(["otherCreditorIndividual", "prefixThId"], val)
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <div></div>

                                    <BaseForm label="ชื่อ">
                                        <InputText
                                            placeholder="ชื่อ"
                                            value={selectedBeastOfBurden?.otherCreditorIndividual?.firstNameTh ?? undefined}
                                            maxLength={51}
                                            onChange={(val) =>
                                                handleChange(["otherCreditorIndividual", "firstNameTh"], val)
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="นามสกุล">
                                        <InputText
                                            placeholder="ชื่อ"
                                            value={selectedBeastOfBurden?.otherCreditorIndividual?.lastNameTh ?? undefined}
                                            maxLength={51}
                                            onChange={(val) =>
                                                handleChange(["otherCreditorIndividual", "lastNameTh"], val)
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>



                                    <BaseForm label="เลขที่">
                                        <InputText
                                            placeholder="เลขที่"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.addressNumber ?? undefined}
                                            maxLength={51}
                                            onChange={(val) =>
                                                handleChange(["otherCreditorAddress", "addressNumber"], val)
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>



                                    <BaseForm label="หมู่">
                                        <InputText
                                            placeholder="หมู่"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.moo ?? undefined}
                                            maxLength={3}
                                            onChange={(val) =>
                                                handleChange(["otherCreditorAddress", "moo"], val)
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="อาคาร">
                                        <InputText
                                            placeholder="อาคาร"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.building ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "building"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="เลขที่ห้อง">
                                        <InputText
                                            placeholder="เลขที่ห้อง"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.roomNumber ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "roomNumber"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="ชั้นที่">
                                        <InputText
                                            placeholder="ชั้นที่"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.floor ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "floor"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="หมู่บ้าน">
                                        <InputText
                                            placeholder="หมู่บ้าน"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.village ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "village"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="ตรอก/ซอย">
                                        <InputText
                                            placeholder="ตรอก/ซอย"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.alley ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "alley"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="ถนน">
                                        <InputText
                                            placeholder="ถนน"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.road ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "road"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="จังหวัด">
                                        <Dropdown
                                            data={provinceDropDown}
                                            value={
                                                selectedBeastOfBurden?.otherCreditorAddress?.provinceId ??
                                                undefined
                                            }
                                            onChange={(val, data) => {
                                                const prevProvinceId = selectedBeastOfBurden?.otherCreditorAddress?.provinceId;

                                                // ถ้าเลือกค่าใหม่ (หรือเลือกจาก list)
                                                const nextProvinceId = data ? data.provinceId : undefined;

                                                // set จังหวัด
                                                handleChange(["otherCreditorAddress", "provinceId"], nextProvinceId);

                                                // ✅ ถ้าเปลี่ยนจังหวัดจริง ๆ ให้ล้าง chain ลงไปทั้งหมด
                                                if (nextProvinceId !== prevProvinceId) {
                                                    handleChange(["otherCreditorAddress", "districtId"], undefined);
                                                    handleChange(["otherCreditorAddress", "subDistrictId"], undefined);
                                                    handleChange(["otherCreditorAddress", "postalCode"], undefined);

                                                    setDistrictTypeDropDown([]);
                                                    setSubDistrictDropDown([]);
                                                }
                                            }}
                                            labelKey="dbdProvinceName"
                                            valueKey="provinceId"
                                            placeholder="เลือกจังหวัด"
                                            onClear={() => {
                                                handleChange(
                                                    ["otherCreditorAddress", "provinceId"],
                                                    undefined
                                                );
                                                handleChange(
                                                    ["otherCreditorAddress", "districtId"],
                                                    undefined
                                                );
                                                handleChange(
                                                    ["otherCreditorAddress", "subDistrictId"],
                                                    undefined
                                                );
                                                handleChange(
                                                    ["otherCreditorAddress", "postalCode"],
                                                    undefined
                                                );
                                            }}

                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>



                                    <BaseForm label="อำเภอ/เขต">
                                        <Dropdown
                                            data={districtDropDown}
                                            value={
                                                selectedBeastOfBurden?.otherCreditorAddress?.districtId ??
                                                undefined
                                            }
                                            onChange={(val) => {
                                                const prevDistrictId = selectedBeastOfBurden?.otherCreditorAddress?.districtId;
                                                const nextDistrictId = val ?? undefined;

                                                handleChange(["otherCreditorAddress", "districtId"], nextDistrictId);

                                                // ✅ ถ้าเปลี่ยนอำเภอจริง ๆ → ล้างตำบล/รหัสไปรษณีย์
                                                if (nextDistrictId !== prevDistrictId) {
                                                    handleChange(["otherCreditorAddress", "subDistrictId"], undefined);
                                                    handleChange(["otherCreditorAddress", "postalCode"], undefined);
                                                    setSubDistrictDropDown([]);
                                                }
                                            }
                                            }
                                            labelKey="dbdDistrictName"
                                            valueKey="districtId"
                                            placeholder="เลือกอำเภอ/เขต"
                                            onClear={() => {
                                                handleChange(
                                                    ["otherCreditorAddress", "districtId"],
                                                    undefined
                                                );
                                                handleChange(
                                                    ["otherCreditorAddress", "subDistrictId"],
                                                    undefined
                                                );
                                                handleChange(
                                                    ["otherCreditorAddress", "postalCode"],
                                                    undefined
                                                );
                                            }}
                                            onOpen={() => {
                                                if (
                                                    !selectedBeastOfBurden?.otherCreditorAddress?.provinceId
                                                ) {
                                                    setDistrictTypeDropDown([]);
                                                    setSubDistrictDropDown([]);
                                                } else {
                                                    RequestFormService.getRegistrationCreate(undefined,
                                                        selectedBeastOfBurden?.otherCreditorAddress?.provinceId, undefined
                                                    )
                                                        .then((res) => {
                                                            setDistrictTypeDropDown(res.districts);
                                                        })
                                                        .catch((err) => {
                                                            error({ title: err.error });
                                                        });
                                                }
                                            }}

                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>



                                    <BaseForm label="ตำบล/แขวง">
                                        <Dropdown
                                            data={subDistrictDropDown}
                                            value={
                                                selectedBeastOfBurden?.otherCreditorAddress?.subDistrictId ??
                                                undefined
                                            }
                                            onChange={(val, data) => {
                                                handleChange(
                                                    ["otherCreditorAddress", "subDistrictId"],
                                                    val
                                                )
                                                handleChange(["otherCreditorAddress", "postalCode"], data?.postalCode);
                                            }}
                                            labelKey="dbdSubDistrictName"
                                            valueKey="subDistrictId"
                                            placeholder="เลือกตำบล/แขวง"
                                            onClear={() => {
                                                handleChange(
                                                    ["otherCreditorAddress", "subDistrictId"],
                                                    undefined
                                                );
                                                handleChange(
                                                    ["otherCreditorAddress", "postalCode"],
                                                    undefined
                                                );
                                            }}
                                            onOpen={() => {
                                                if (
                                                    !selectedBeastOfBurden?.otherCreditorAddress?.districtId
                                                ) {
                                                    setSubDistrictDropDown([]);
                                                } else {
                                                    RequestFormService.getRegistrationCreate(undefined, undefined,
                                                        selectedBeastOfBurden?.otherCreditorAddress?.districtId
                                                    )
                                                        .then((res) => {
                                                            setSubDistrictDropDown(res.subDistricts);
                                                        })
                                                        .catch((err) => {
                                                            error({ title: err.error });
                                                        });
                                                }
                                            }}

                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>



                                    <BaseForm label="รหัสไปรษณีย์">
                                        <InputText
                                            placeholder="รหัสไปรษณีย์"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.postalCode ?? undefined}
                                            maxLength={5}
                                            onChange={(e) =>
                                                handleChange(["otherCreditorAddress", "postalCode"], e)
                                            }

                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="โทรศัพท์">
                                        <InputText
                                            placeholder="เบอร์โทร"
                                            maxLength={10}
                                            value={selectedBeastOfBurden?.otherCreditorIndividual?.phoneNumber ?? undefined}
                                            onChange={(e) => handleChange(["otherCreditorIndividual", "phoneNumber"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>





                                </>)}
                                {creditorType === "JURISTIC" && (<>
                                    {/* ================= ข้อมูลนิติบุคคล ================= */}
                                    <div></div>

                                    <BaseForm label="ประเภทนิติบุคคล" >
                                        <Dropdown
                                            data={juristicTypeDropDown}
                                            placeholder="เลือกประเภทนิติบุคคล"
                                            value={
                                                selectedBeastOfBurden?.otherCreditorJuristic?.juristicTypeId ??
                                                undefined
                                            }
                                            labelKey="juristicName"
                                            valueKey="juristicTypeId"
                                            onChange={(val) => handleChange(["otherCreditorJuristic", "juristicTypeId"], val)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>



                                    <BaseForm label="ระบุประเภทนิติบุคคลอื่นๆ">
                                        <InputText
                                            placeholder="ระบุประเภทนิติบุคคลอื่นๆ"
                                            value={
                                                selectedBeastOfBurden?.otherCreditorJuristic?.juristicTypeOtherValue ??
                                                undefined
                                            }
                                            onChange={(val) => handleChange(["otherCreditorJuristic", "juristicTypeOtherValue"], val)}
                                            disabled={((!Is) || (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)))}
                                        />
                                    </BaseForm>


                                    <BaseForm label="ประเทศที่จดทะเบียนนิติบุคคล" >
                                        <Dropdown
                                            data={nationalityDropDown}
                                            placeholder="ประเทศที่จดทะเบียนนิติบุคคล"
                                            value={

                                                selectedBeastOfBurden?.otherCreditorJuristic?.registeredCountryId ??
                                                undefined
                                            }
                                            labelKey="countryTh"
                                            valueKey="countryId"
                                            onChange={(val) => handleChange(["otherCreditorJuristic", "registeredCountryId"], val)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>



                                    <BaseForm label="เลขทะเบียนนิติบุคคล" >
                                        <InputText
                                            placeholder="เลขทะเบียนนิติบุคคล"
                                            value={
                                                selectedBeastOfBurden?.otherCreditorJuristic?.registrationNumber ??
                                                undefined
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                            onChange={(val) => handleChange(["otherCreditorJuristic", "registrationNumber"], val)} />
                                    </BaseForm>



                                    <BaseForm label="ชื่อนิติบุคคล" >
                                        <InputText
                                            placeholder="ชื่อนิติบุคคล"
                                            value={
                                                selectedBeastOfBurden?.otherCreditorJuristic?.juristicNameTh ??
                                                undefined
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                            onChange={(val) => handleChange(["otherCreditorJuristic", "juristicNameTh"], val)} />
                                    </BaseForm>



                                    <BaseForm label="เลขที่">
                                        <InputText
                                            placeholder="เลขที่"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.addressNumber ?? undefined}
                                            maxLength={51}
                                            onChange={(val) =>
                                                handleChange(["otherCreditorAddress", "addressNumber"], val)
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>



                                    <BaseForm label="หมู่">
                                        <InputText
                                            placeholder="หมู่"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.moo ?? undefined}
                                            maxLength={3}
                                            onChange={(val) =>
                                                handleChange(["otherCreditorAddress", "moo"], val)
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="อาคาร">
                                        <InputText
                                            placeholder="อาคาร"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.building ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "building"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="เลขที่ห้อง">
                                        <InputText
                                            placeholder="เลขที่ห้อง"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.roomNumber ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "roomNumber"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="ชั้นที่">
                                        <InputText
                                            placeholder="ชั้นที่"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.floor ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "floor"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="หมู่บ้าน">
                                        <InputText
                                            placeholder="หมู่บ้าน"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.village ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "village"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="ตรอก/ซอย">
                                        <InputText
                                            placeholder="ตรอก/ซอย"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.alley ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "alley"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="ถนน">
                                        <InputText
                                            placeholder="ถนน"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.road ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "road"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="จังหวัด">
                                        <Dropdown
                                            data={provinceDropDown}
                                            value={
                                                selectedBeastOfBurden?.otherCreditorAddress?.provinceId ??
                                                undefined
                                            }
                                            onChange={(val, data) => {
                                                const prevProvinceId = selectedBeastOfBurden?.otherCreditorAddress?.provinceId;

                                                // ถ้าเลือกค่าใหม่ (หรือเลือกจาก list)
                                                const nextProvinceId = data ? data.provinceId : undefined;

                                                // set จังหวัด
                                                handleChange(["otherCreditorAddress", "provinceId"], nextProvinceId);

                                                // ✅ ถ้าเปลี่ยนจังหวัดจริง ๆ ให้ล้าง chain ลงไปทั้งหมด
                                                if (nextProvinceId !== prevProvinceId) {
                                                    handleChange(["otherCreditorAddress", "districtId"], undefined);
                                                    handleChange(["otherCreditorAddress", "subDistrictId"], undefined);
                                                    handleChange(["otherCreditorAddress", "postalCode"], undefined);

                                                    setDistrictTypeDropDown([]);
                                                    setSubDistrictDropDown([]);
                                                }
                                            }}
                                            labelKey="dbdProvinceName"
                                            valueKey="provinceId"
                                            placeholder="เลือกจังหวัด"
                                            onClear={() => {
                                                handleChange(
                                                    ["otherCreditorAddress", "provinceId"],
                                                    undefined
                                                );
                                                handleChange(
                                                    ["otherCreditorAddress", "districtId"],
                                                    undefined
                                                );
                                                handleChange(
                                                    ["otherCreditorAddress", "subDistrictId"],
                                                    undefined
                                                );
                                                handleChange(
                                                    ["otherCreditorAddress", "postalCode"],
                                                    undefined
                                                );
                                            }}

                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>



                                    <BaseForm label="อำเภอ/เขต">
                                        <Dropdown
                                            data={districtDropDown}
                                            value={
                                                selectedBeastOfBurden?.otherCreditorAddress?.districtId ??
                                                undefined
                                            }
                                            onChange={(val) => {
                                                const prevDistrictId = selectedBeastOfBurden?.otherCreditorAddress?.districtId;
                                                const nextDistrictId = val ?? undefined;

                                                handleChange(["otherCreditorAddress", "districtId"], nextDistrictId);

                                                // ✅ ถ้าเปลี่ยนอำเภอจริง ๆ → ล้างตำบล/รหัสไปรษณีย์
                                                if (nextDistrictId !== prevDistrictId) {
                                                    handleChange(["otherCreditorAddress", "subDistrictId"], undefined);
                                                    handleChange(["otherCreditorAddress", "postalCode"], undefined);
                                                    setSubDistrictDropDown([]);
                                                }
                                            }
                                            }
                                            labelKey="dbdDistrictName"
                                            valueKey="districtId"
                                            placeholder="เลือกอำเภอ/เขต"
                                            onClear={() => {
                                                handleChange(
                                                    ["otherCreditorAddress", "districtId"],
                                                    undefined
                                                );
                                                handleChange(
                                                    ["otherCreditorAddress", "subDistrictId"],
                                                    undefined
                                                );
                                                handleChange(
                                                    ["otherCreditorAddress", "postalCode"],
                                                    undefined
                                                );
                                            }}
                                            onOpen={() => {
                                                if (
                                                    !selectedBeastOfBurden?.otherCreditorAddress?.provinceId
                                                ) {
                                                    setDistrictTypeDropDown([]);
                                                    setSubDistrictDropDown([]);
                                                } else {
                                                    RequestFormService.getRegistrationCreate(undefined,
                                                        selectedBeastOfBurden?.otherCreditorAddress?.provinceId, undefined
                                                    )
                                                        .then((res) => {
                                                            setDistrictTypeDropDown(res.districts);
                                                        })
                                                        .catch((err) => {
                                                            error({ title: err.error });
                                                        });
                                                }
                                            }}

                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>



                                    <BaseForm label="ตำบล/แขวง">
                                        <Dropdown
                                            data={subDistrictDropDown}
                                            value={
                                                selectedBeastOfBurden?.otherCreditorAddress?.subDistrictId ??
                                                undefined
                                            }
                                            onChange={(val, data) => {
                                                handleChange(
                                                    ["otherCreditorAddress", "subDistrictId"],
                                                    val
                                                )
                                                handleChange(["otherCreditorAddress", "postalCode"], data?.postalCode);
                                            }}
                                            labelKey="dbdSubDistrictName"
                                            valueKey="subDistrictId"
                                            placeholder="เลือกตำบล/แขวง"
                                            onClear={() => {
                                                handleChange(
                                                    ["otherCreditorAddress", "subDistrictId"],
                                                    undefined
                                                );
                                                handleChange(
                                                    ["otherCreditorAddress", "postalCode"],
                                                    undefined
                                                );
                                            }}
                                            onOpen={() => {
                                                if (
                                                    !selectedBeastOfBurden?.otherCreditorAddress?.districtId
                                                ) {
                                                    setSubDistrictDropDown([]);
                                                } else {
                                                    RequestFormService.getRegistrationCreate(undefined, undefined,
                                                        selectedBeastOfBurden?.otherCreditorAddress?.districtId
                                                    )
                                                        .then((res) => {
                                                            setSubDistrictDropDown(res.subDistricts);
                                                        })
                                                        .catch((err) => {
                                                            error({ title: err.error });
                                                        });
                                                }
                                            }}

                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>



                                    <BaseForm label="รหัสไปรษณีย์">
                                        <InputText
                                            placeholder="รหัสไปรษณีย์"
                                            value={selectedBeastOfBurden?.otherCreditorAddress?.postalCode ?? undefined}
                                            maxLength={5}
                                            onChange={(e) =>
                                                handleChange(["otherCreditorAddress", "postalCode"], e)
                                            }

                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="โทรศัพท์">
                                        <InputText
                                            placeholder="เบอร์โทร"
                                            maxLength={10}
                                            value={selectedBeastOfBurden?.otherCreditorIndividual?.phoneNumber ?? undefined}
                                            onChange={(e) => handleChange(["otherCreditorIndividual", "phoneNumber"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                </>)}
                            </>)}
                        </>)}
                    </div>
                </div>

                {modeChange && (
                    <div className="w-[calc(100%-8px)] ">
                        <BaseForm label="รายละเอียดรายการแก้ไขสัญญาหลักประกันทางธุรกิจ" required={true}>
                            <InputTextArea
                                value={selectedBeastOfBurden?.changeDetail}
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
};