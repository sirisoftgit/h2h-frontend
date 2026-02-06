import { useEffect, useRef, useState } from "react";
import { IAssetItemAircraft, IAssetItemShip, IChettleType } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import RequestFormService from "../../../../service/requestform.service";
import { useLoading } from "../../../../component/ui/loading.component";
import { useToast } from "../../../../component/ui/toastnotify.component";
import PopupDialog, { IPopupRef } from "../../../../component/ui/popupdialog.component";
import { IAircraftDocumentTypeMaster, ICountryMaster, IDistrictMaster, IIdentificationDocumentType, IJuristicType, IPrefixMaster, IProvinceMaster, ISubDistrictMaster } from "../../../../model/master/masterdata.model";
import { INPUT_CONTROL } from "../../../../const/requestform.const";
import { Button } from "../../../../component/ui/button.component";
import { COLORS } from "../../../../const/color.const";
import BaseForm from "../../../../component/ui/baseform.component";
import InputTextArea from "../../../../component/ui/inputtextarea.component";
import InputText from "../../../../component/ui/inputtext.component";
import DataTable from "../../../../component/ui/datatable.component";
import CurrencyTextService from "../../../../service/currencytext.service";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import SingleRadio from "../../../../component/ui/radiobutton.component";
import DatePicker from "../../../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";

interface IAircraftProps {
    value?: IAssetItemAircraft[];
    id?: number[]
    onChange?: (data: IAssetItemAircraft[]) => void;
    isEdit: boolean
    status?: number
    submitedlist?: boolean
    modeChange?: boolean
}

const mockrstatus = [
    {
        id: "L",
        option: "เช่าซื้อ (LEASING)"
    },
    {
        id: "O",
        option: "เจ้าของ (OWNED)"
    },
];

export const Aircraft: React.FC<IAircraftProps> = ({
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

    const [aircraftDocumentDropDown, setAircraftDocumentDropDown] = useState<
        IAircraftDocumentTypeMaster[]
    >([]);

    const [prefixDropDown, setPrefixDropDown] = useState<
        IPrefixMaster[]
    >([]);

    const [ChettleTypeDropDown, setChettleTypeDropDown] = useState<
        IChettleType[]
    >([]);



    const popupRef = useRef<IPopupRef>(null);

    const { success, error } = useToast();

    const [submited, setSubmited] = useState<boolean>(false);

    const { showLoading, hideLoading } = useLoading();

    const [showForm, setShowForm] = useState(false);

    const [selectedAircraft, setSelectedAircraft] =
        useState<IAssetItemAircraft>({
            isRegisteredNumber: true,
        });

    const [editIndex, setEditIndex] = useState<number | null>(null);

    const handleEdit = (row: any, index: number) => {
        setSelectedAircraft(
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
                        setAircraftDocumentDropDown(res.aircraftDocumentType)
                        setChettleTypeDropDown(res.chettleTypeOption)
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
        const provinceId = selectedAircraft?.address?.provinceId;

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
    }, [selectedAircraft?.address?.provinceId]);

    useEffect(() => {
        const districtId = selectedAircraft?.address?.districtId;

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
    }, [selectedAircraft?.address?.districtId]);

    useEffect(() => {
        const person = selectedAircraft?.otherCreditorIndividual;
        const juristic = selectedAircraft?.otherCreditorJuristic;
        const addr = selectedAircraft?.otherCreditorAddress;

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
        selectedAircraft?.otherCreditorIndividual?.firstNameTh,
        selectedAircraft?.otherCreditorIndividual?.lastNameTh,
        selectedAircraft?.otherCreditorIndividual?.phoneNumber,
        selectedAircraft?.otherCreditorIndividual?.nationalityId,
        selectedAircraft?.otherCreditorIndividual?.prefixThId,
        selectedAircraft?.otherCreditorIndividual?.identificationDocument?.value,
        selectedAircraft?.otherCreditorIndividual?.identificationDocument?.expiredDate,
        selectedAircraft?.otherCreditorIndividual?.identificationDocument?.identificationDocumentType?.identificationDocumentTypeId,
        selectedAircraft?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue,

        // JURISTIC
        selectedAircraft?.otherCreditorJuristic?.juristicNameTh,
        selectedAircraft?.otherCreditorJuristic?.registrationNumber,
        selectedAircraft?.otherCreditorJuristic?.juristicTypeId,
        selectedAircraft?.otherCreditorJuristic?.juristicTypeOtherValue,
        selectedAircraft?.otherCreditorJuristic?.registeredCountryId,

        // ADDRESS
        selectedAircraft?.otherCreditorAddress?.addressNumber,
        selectedAircraft?.otherCreditorAddress?.moo,
        selectedAircraft?.otherCreditorAddress?.building,
        selectedAircraft?.otherCreditorAddress?.roomNumber,
        selectedAircraft?.otherCreditorAddress?.floor,
        selectedAircraft?.otherCreditorAddress?.village,
        selectedAircraft?.otherCreditorAddress?.alley,
        selectedAircraft?.otherCreditorAddress?.road,
        selectedAircraft?.otherCreditorAddress?.provinceId,
        selectedAircraft?.otherCreditorAddress?.districtId,
        selectedAircraft?.otherCreditorAddress?.subDistrictId,
        selectedAircraft?.otherCreditorAddress?.postalCode,
    ]);




    const handleChange = (path: string | string[], value: any) => {

        setSelectedAircraft((prev) => {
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

        if (!selectedAircraft?.guaranteeBahtAmount || !selectedAircraft?.assetBahtAmount
            || !selectedAircraft?.address?.provinceId
            || !selectedAircraft?.address?.districtId
            || !selectedAircraft?.address?.subDistrictId
            || !selectedAircraft?.address?.postalCode
        ) {
            return
        }

        if (modeChange && (!selectedAircraft?.changeDetail || selectedAircraft?.changeDetail.trim() === "")) {
            return;
        }

        if (!selectedAircraft || editIndex === null || !value) return;
        const newAircraft = [...value];
        newAircraft[editIndex] = selectedAircraft;

        onChange?.(newAircraft);

        popupRef.current?.closePopup();
    };

    const isRegistered = selectedAircraft?.isRegisteredNumber ?? true;

    const creditorType =
        selectedAircraft?.otherCreditorPersonType?.personTypeId === 2
            ? "JURISTIC"
            : "PERSON";

    const Is = selectedAircraft?.otherCreditorJuristic?.juristicTypeId === 10

    const identification = selectedAircraft?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId !== 2

    return (<>
        <div className="w-full mt-4 px-[25px] ">
            <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-lg p-[25px]">
                <DataTable
                    header="หลักประกันประเภทเครื่องบิน"
                    data={value ?? []}
                    columns={[
                        { header: "รุ่นของอากาศยาน", key: "aircraftModel" },
                        {
                            header: "Serial Number", key: "serialNumber"
                        },
                        { header: "ชนิดเครื่องยนต์", key: "engineType" },
                        { header: "หมายเลขเครื่องยนต์", key: "engineNumber" },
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
                                    || (data.address?.subDistrictId || 0) == 0) {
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

        <PopupDialog ref={popupRef} header="เครื่องบิน">
            <div className="w-full">
                <div className="grid grid-cols-2 gap-4 px-6">
                    <BaseForm label="ประเภทสังหาริมทรัพย์" required>
                        <Dropdown
                            data={ChettleTypeDropDown}
                            placeholder="เลือกประเภทสังหาริมทรัพย์"
                            value={12}
                            labelKey="cbsAssetName"
                            valueKey="assetTypeId"
                            // required
                            // submited={submited || submitedlist}
                            onChange={(val) => { }}
                            // disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            disabled
                        />
                    </BaseForm>

                    <BaseForm></BaseForm>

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

                    <BaseForm label="Collateral Number">
                        <InputText
                            placeholder="Collateral Number"
                            value={selectedAircraft?.cbsCollateralNumber?.toString() ?? undefined}
                            disabled
                        />
                    </BaseForm>

                    <BaseForm></BaseForm>

                    {isRegistered && (
                        <>



                            <BaseForm label="ทะเบียนอากาศยาน"  >
                                <InputText
                                    placeholder="หมายเลขทะเบียนเรือไทย"
                                    value={selectedAircraft?.registrationMark ?? ""}

                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("registrationMark", val)} />
                            </BaseForm>


                            <BaseForm label="นายทะเบียน/เจ้าพนักงานทะเบียน"  >
                                <InputText
                                    placeholder="นายทะเบียน/เจ้าพนักงานทะเบียน"
                                    value={selectedAircraft.registraName ?? ""
                                    }

                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("registraName", val)} />
                            </BaseForm>

                            <BaseForm label="ปีผลิต" >
                                <InputText
                                    placeholder="ปีผลิต"
                                    value={
                                        selectedAircraft?.manufacturingYear ?? ""
                                    }
                                    onChange={(val) =>
                                        handleChange("manufacturingYear", val)
                                    }

                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="อายุ: ปี">
                                <InputNumberFormat
                                    placeholder="อายุ: ปี"
                                    value={
                                        selectedAircraft?.ageYear ?? undefined
                                    }
                                    onChange={(val) =>
                                        handleChange("ageYear", val)
                                    }
                                    maxDecimal={0}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="อายุ: เดือน" >
                                <InputNumberFormat
                                    placeholder="อายุ: เดือน"
                                    value={
                                        selectedAircraft?.ageMonth ?? undefined
                                    }
                                    onChange={(val) =>
                                        handleChange("ageMonth", val)
                                    }
                                    maxDecimal={0}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="อายุ: วัน" >
                                <InputNumberFormat
                                    placeholder="อายุ: วัน"
                                    value={
                                        selectedAircraft?.ageDay ?? undefined
                                    }
                                    onChange={(val) =>
                                        handleChange("ageDay", val)
                                    }
                                    maxDecimal={0}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="ชนิดเครื่องยนต์"  >
                                <InputText

                                    placeholder="ชนิดเครื่องยนต์"
                                    value={selectedAircraft?.engineType ?? ""
                                    }

                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("engineType", val)} />
                            </BaseForm>

                            <BaseForm label="หมายเลขเครื่องยนต์"  >
                                <InputText
                                    placeholder="หมายเลขเครื่องยนต์"
                                    value={selectedAircraft?.engineNumber ?? ""
                                    }
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("engineNumber", val)} />
                            </BaseForm>

                            <BaseForm label="จำนวนเครื่องยนต์" >
                                <InputNumberFormat
                                    placeholder="จำนวนเครื่องยนต์"
                                    value={
                                        selectedAircraft.engineQuantity ?? undefined
                                    }
                                    onChange={(val) =>
                                        handleChange("engineQuantity", val)
                                    }
                                    maxDecimal={0}

                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="น้ำหนัก (มวล) สูงสุดขณะขึ้นบิน" >
                                <InputNumberFormat
                                    placeholder="น้ำหนัก (มวล) สูงสุดขณะขึ้นบิน"
                                    value={
                                        selectedAircraft?.maxTakeOffMass ?? undefined
                                    }
                                    onChange={(e) =>
                                        handleChange("maxTakeOffMass", e)
                                    }
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="สถานะ" >
                                <Dropdown
                                    data={mockrstatus}
                                    placeholder="สถานะ"
                                    value={selectedAircraft?.ownStatus ?? ""}
                                    labelKey="option"
                                    valueKey="id"
                                    onChange={(val) => handleChange("ownStatus", val)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="วันที่จดทะเบียน" >
                                <DatePicker
                                    pickerType="date"
                                    placeholder="วันที่จดทะเบียน"
                                    value={selectedAircraft.aircraftRegisteredDate ?? undefined}
                                    onChange={(val: Dayjs | null) =>
                                        handleChange("aircraftRegisteredDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                                    }
                                    onClear={() => {
                                        handleChange("aircraftRegisteredDate", undefined);
                                    }}

                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="จำนวน/ปริมาณ" >
                                <InputNumberFormat
                                    placeholder="จำนวน/ปริมาณ"
                                    value={
                                        selectedAircraft?.assetQuantity ?? undefined
                                    }
                                    onChange={(e) =>
                                        handleChange("assetQuantity", e)
                                    }
                                    maxDecimal={0}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="หน่วยงานที่รับจดทะเบียน" >
                                <InputText
                                    placeholder="หน่วยงานที่รับจดทะเบียน"
                                    value={selectedAircraft?.registraOrganization ?? ""}
                                    onChange={(val) => handleChange("registraOrganization", val)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>


                        </>
                    )}

                    {!isRegistered && (
                        <>


                            <BaseForm></BaseForm>

                            <BaseForm label="รุ่นของอากาศยาน"  >
                                <InputText
                                    placeholder="รุ่นของอากาศยาน"
                                    value={selectedAircraft?.aircraftModel ?? ""
                                    }

                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("aircraftModel", val)} />
                            </BaseForm>

                            <BaseForm label="Serial Number"  >
                                <InputText
                                    placeholder="Serial Number"
                                    value={selectedAircraft?.serialNumber ?? ""
                                    }

                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("serialNumber", val)} />
                            </BaseForm>

                            <BaseForm label="จำนวน/ปริมาณ" >
                                <InputNumberFormat
                                    placeholder="จำนวน/ปริมาณ"
                                    value={
                                        selectedAircraft?.assetQuantity ?? undefined
                                    }
                                    onChange={(e) =>
                                        handleChange("assetQuantity", e)
                                    }
                                    maxDecimal={0}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="ประเภทเอกสารอ้างอิง" >
                                <Dropdown
                                    data={aircraftDocumentDropDown}
                                    placeholder="เลือกประเภทเอกสารอ้างอิง"
                                    value={selectedAircraft?.referenceAircraftDocumentTypeId ?? ""}
                                    labelKey="dbdAircraftDocumentTypeName"
                                    valueKey="aircraftDocumentTypeId"

                                    onChange={(val) => handleChange("referenceAircraftDocumentTypeId", val)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="เลขที่เอกสารอ้างอิง"  >
                                <InputText
                                    placeholder="เลขที่เอกสารอ้างอิง"
                                    value={selectedAircraft?.referenceAircraftDocumentNumber ?? ""
                                    }
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("referenceAircraftDocumentNumber", val)} />
                            </BaseForm>

                            <BaseForm label="วันที่เอกสารอ้างอิง">
                                <DatePicker
                                    pickerType="date"
                                    placeholder="วันที่เอกสารอ้างอิง"
                                    value={selectedAircraft?.referenceAircraftDocumentDate ?? undefined}

                                    onChange={(val: Dayjs | null) =>
                                        handleChange("referenceAircraftDocumentDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                                    }
                                    onClear={() => {
                                        handleChange("referenceAircraftDocumentDate", undefined);
                                    }}

                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="ยี่ห้อ"  >
                                <InputText
                                    placeholder="ยี่ห้อ"
                                    value={selectedAircraft?.aircraftBrand ?? ""
                                    }
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("aircraftBrand", val)} />
                            </BaseForm>

                            <BaseForm label="หน่วยงานที่รับจดทะเบียน"  >
                                <InputText
                                    placeholder="หน่วยงานที่รับจดทะเบียน"
                                    value={selectedAircraft?.registraOrganization ?? ""
                                    }
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("registraOrganization", val)} />
                            </BaseForm>

                        </>
                    )}


                    <BaseForm label="เลขที่">
                        <InputText
                            placeholder="เลขที่"
                            value={selectedAircraft?.address?.addressNumber || ""}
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
                            value={selectedAircraft?.address?.moo || ""}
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
                            value={selectedAircraft?.address?.building || ""}
                            maxLength={51}
                            onChange={(e) => handleChange(["address", "building"], e)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>
                    <BaseForm label="เลขที่ห้อง">
                        <InputText
                            placeholder="เลขที่ห้อง"
                            value={selectedAircraft?.address?.roomNumber || ""}
                            maxLength={51}
                            onChange={(e) => handleChange(["address", "roomNumber"], e)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>
                    <BaseForm label="ชั้นที่">
                        <InputText
                            placeholder="ชั้นที่"
                            value={selectedAircraft?.address?.floor || ""}
                            maxLength={51}
                            onChange={(e) => handleChange(["address", "floor"], e)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>
                    <BaseForm label="หมู่บ้าน">
                        <InputText
                            placeholder="หมู่บ้าน"
                            value={selectedAircraft?.address?.village || ""}
                            maxLength={51}
                            onChange={(e) => handleChange(["address", "village"], e)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>
                    <BaseForm label="ตรอก/ซอย">
                        <InputText
                            placeholder="ตรอก/ซอย"
                            value={selectedAircraft?.address?.alley || ""}
                            maxLength={51}
                            onChange={(e) => handleChange(["address", "alley"], e)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="ถนน">
                        <InputText
                            placeholder="ถนน"
                            value={selectedAircraft?.address?.road || ""}
                            maxLength={51}
                            onChange={(e) => handleChange(["address", "road"], e)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="จังหวัด" required={true}>
                        <Dropdown
                            data={provinceDropDown}
                            value={
                                selectedAircraft?.address?.provinceId ??
                                undefined
                            }
                            onChange={(val, data) => {
                                const prevProvinceId = selectedAircraft?.address?.provinceId;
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
                                selectedAircraft?.address?.districtId ??
                                undefined
                            }
                            onChange={(val) => {
                                const prevDistrictId = selectedAircraft?.address?.districtId;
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
                                    !selectedAircraft?.address?.provinceId
                                ) {
                                    setDistrictTypeDropDown([]);
                                    setSubDistrictDropDown([]);
                                } else {
                                    RequestFormService.getRegistrationCreate(undefined,
                                        selectedAircraft?.address?.provinceId, undefined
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
                                selectedAircraft?.address?.subDistrictId ??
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
                                    !selectedAircraft?.address?.districtId
                                ) {
                                    setSubDistrictDropDown([]);
                                } else {
                                    RequestFormService.getRegistrationCreate(undefined, undefined,
                                        selectedAircraft?.address?.districtId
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
                            value={selectedAircraft?.address?.postalCode || ""}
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
                            value={selectedAircraft?.assetBahtAmount ?? 0}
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
                            value={CurrencyTextService.numberToThaiText(selectedAircraft?.assetBahtAmount ?? 0)} disabled />
                    </BaseForm>


                    <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required={true}>
                        <InputNumberFormat
                            placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                            value={selectedAircraft?.guaranteeBahtAmount ?? 0}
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
                            value={CurrencyTextService.numberToThaiText(selectedAircraft?.guaranteeBahtAmount ?? 0)} disabled />
                    </BaseForm>

                    <div className="col-span-2">
                        <DataTable
                            header="ข้อมูลผู้ให้หลักประกัน"
                            data={selectedAircraft?.collacteralOwnerInfos || []}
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
                                    value={selectedAircraft?.otherCreditorIndividual?.nationalityId ?? undefined}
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
                                    value={selectedAircraft?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId ?? undefined}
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
                                    value={selectedAircraft?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue ?? undefined}
                                    maxLength={51}
                                    onChange={(val) =>
                                        handleChange(["otherCreditorIndividual", "identificationDocument", "identificationDocumentTypeOthervalue"], val)
                                    }
                                    disabled={((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))) || identification}
                                />
                            </BaseForm>




                            <BaseForm label="เลขที่หลักฐานแสดงตัวตน">
                                <InputText
                                    placeholder="เลขที่หลักฐานแสดงตัวตน"
                                    value={selectedAircraft?.otherCreditorIndividual?.identificationDocument?.value ?? undefined}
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
                                    value={selectedAircraft?.otherCreditorIndividual?.identificationDocument?.expiredDate ?? ""}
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
                                    value={selectedAircraft?.otherCreditorIndividual?.prefixThId ?? undefined}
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
                                    value={selectedAircraft?.otherCreditorIndividual?.firstNameTh ?? undefined}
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
                                    value={selectedAircraft?.otherCreditorIndividual?.lastNameTh ?? undefined}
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
                                    value={selectedAircraft?.otherCreditorAddress?.addressNumber ?? undefined}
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
                                    value={selectedAircraft?.otherCreditorAddress?.moo ?? undefined}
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
                                    value={selectedAircraft?.otherCreditorAddress?.building ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["otherCreditorAddress", "building"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>
                            <BaseForm label="เลขที่ห้อง">
                                <InputText
                                    placeholder="เลขที่ห้อง"
                                    value={selectedAircraft?.otherCreditorAddress?.roomNumber ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["otherCreditorAddress", "roomNumber"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>
                            <BaseForm label="ชั้นที่">
                                <InputText
                                    placeholder="ชั้นที่"
                                    value={selectedAircraft?.otherCreditorAddress?.floor ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["otherCreditorAddress", "floor"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>
                            <BaseForm label="หมู่บ้าน">
                                <InputText
                                    placeholder="หมู่บ้าน"
                                    value={selectedAircraft?.otherCreditorAddress?.village ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["otherCreditorAddress", "village"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>
                            <BaseForm label="ตรอก/ซอย">
                                <InputText
                                    placeholder="ตรอก/ซอย"
                                    value={selectedAircraft?.otherCreditorAddress?.alley ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["otherCreditorAddress", "alley"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="ถนน">
                                <InputText
                                    placeholder="ถนน"
                                    value={selectedAircraft?.otherCreditorAddress?.road ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["otherCreditorAddress", "road"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="จังหวัด">
                                <Dropdown
                                    data={provinceDropDown}
                                    value={
                                        selectedAircraft?.otherCreditorAddress?.provinceId ??
                                        undefined
                                    }
                                    onChange={(val, data) => {
                                        const prevProvinceId = selectedAircraft?.otherCreditorAddress?.provinceId;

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
                                        selectedAircraft?.otherCreditorAddress?.districtId ??
                                        undefined
                                    }
                                    onChange={(val) => {
                                        const prevDistrictId = selectedAircraft?.otherCreditorAddress?.districtId;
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
                                            !selectedAircraft?.otherCreditorAddress?.provinceId
                                        ) {
                                            setDistrictTypeDropDown([]);
                                            setSubDistrictDropDown([]);
                                        } else {
                                            RequestFormService.getRegistrationCreate(undefined,
                                                selectedAircraft?.otherCreditorAddress?.provinceId, undefined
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
                                        selectedAircraft?.otherCreditorAddress?.subDistrictId ??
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
                                            !selectedAircraft?.otherCreditorAddress?.districtId
                                        ) {
                                            setSubDistrictDropDown([]);
                                        } else {
                                            RequestFormService.getRegistrationCreate(undefined, undefined,
                                                selectedAircraft?.otherCreditorAddress?.districtId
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
                                    value={selectedAircraft?.otherCreditorAddress?.postalCode ?? undefined}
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
                                    value={selectedAircraft?.otherCreditorIndividual?.phoneNumber ?? undefined}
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
                                        selectedAircraft?.otherCreditorJuristic?.juristicTypeId ??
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
                                        selectedAircraft?.otherCreditorJuristic?.juristicTypeOtherValue ??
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

                                        selectedAircraft?.otherCreditorJuristic?.registeredCountryId ??
                                        undefined
                                    }
                                    labelKey="nationalityTh"
                                    valueKey="countryId"
                                    onChange={(val) => handleChange(["otherCreditorJuristic", "registeredCountryId"], val)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>



                            <BaseForm label="เลขทะเบียนนิติบุคคล" >
                                <InputText
                                    placeholder="เลขทะเบียนนิติบุคคล"
                                    value={
                                        selectedAircraft?.otherCreditorJuristic?.registrationNumber ??
                                        undefined
                                    }
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange(["otherCreditorJuristic", "registrationNumber"], val)} />
                            </BaseForm>



                            <BaseForm label="ชื่อนิติบุคคล" >
                                <InputText
                                    placeholder="ชื่อนิติบุคคล"
                                    value={
                                        selectedAircraft?.otherCreditorJuristic?.juristicNameTh ??
                                        undefined
                                    }
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange(["otherCreditorJuristic", "juristicNameTh"], val)} />
                            </BaseForm>



                            <BaseForm label="เลขที่">
                                <InputText
                                    placeholder="เลขที่"
                                    value={selectedAircraft?.otherCreditorAddress?.addressNumber ?? undefined}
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
                                    value={selectedAircraft?.otherCreditorAddress?.moo ?? undefined}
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
                                    value={selectedAircraft?.otherCreditorAddress?.building ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["otherCreditorAddress", "building"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>
                            <BaseForm label="เลขที่ห้อง">
                                <InputText
                                    placeholder="เลขที่ห้อง"
                                    value={selectedAircraft?.otherCreditorAddress?.roomNumber ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["otherCreditorAddress", "roomNumber"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>
                            <BaseForm label="ชั้นที่">
                                <InputText
                                    placeholder="ชั้นที่"
                                    value={selectedAircraft?.otherCreditorAddress?.floor ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["otherCreditorAddress", "floor"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>
                            <BaseForm label="หมู่บ้าน">
                                <InputText
                                    placeholder="หมู่บ้าน"
                                    value={selectedAircraft?.otherCreditorAddress?.village ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["otherCreditorAddress", "village"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>
                            <BaseForm label="ตรอก/ซอย">
                                <InputText
                                    placeholder="ตรอก/ซอย"
                                    value={selectedAircraft?.otherCreditorAddress?.alley ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["otherCreditorAddress", "alley"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="ถนน">
                                <InputText
                                    placeholder="ถนน"
                                    value={selectedAircraft?.otherCreditorAddress?.road ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange(["otherCreditorAddress", "road"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="จังหวัด">
                                <Dropdown
                                    data={provinceDropDown}
                                    value={
                                        selectedAircraft?.otherCreditorAddress?.provinceId ??
                                        undefined
                                    }
                                    onChange={(val, data) => {
                                        const prevProvinceId = selectedAircraft?.otherCreditorAddress?.provinceId;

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
                                        selectedAircraft?.otherCreditorAddress?.districtId ??
                                        undefined
                                    }
                                    onChange={(val) => {
                                        const prevDistrictId = selectedAircraft?.otherCreditorAddress?.districtId;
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
                                            !selectedAircraft?.otherCreditorAddress?.provinceId
                                        ) {
                                            setDistrictTypeDropDown([]);
                                            setSubDistrictDropDown([]);
                                        } else {
                                            RequestFormService.getRegistrationCreate(undefined,
                                                selectedAircraft?.otherCreditorAddress?.provinceId, undefined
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
                                        selectedAircraft?.otherCreditorAddress?.subDistrictId ??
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
                                            !selectedAircraft?.otherCreditorAddress?.districtId
                                        ) {
                                            setSubDistrictDropDown([]);
                                        } else {
                                            RequestFormService.getRegistrationCreate(undefined, undefined,
                                                selectedAircraft?.otherCreditorAddress?.districtId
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
                                    value={selectedAircraft?.otherCreditorAddress?.postalCode ?? undefined}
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
                                    value={selectedAircraft?.otherCreditorIndividual?.phoneNumber ?? undefined}
                                    onChange={(e) => handleChange(["otherCreditorIndividual", "phoneNumber"], e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>
                        </>)}
                    </>)}
                </div>
            </div>

            {modeChange && (
                <div className="w-[calc(100%-8px)] ">
                    <BaseForm label="รายละเอียดรายการแก้ไขสัญญาหลักประกันทางธุรกิจ" required={true}>
                        <InputTextArea
                            value={selectedAircraft?.changeDetail}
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
    </>);
}