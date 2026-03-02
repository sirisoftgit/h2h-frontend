import { useEffect, useRef, useState } from "react";
import { IAssetItemOtherAsset, IAssetItemProperty } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import { useLoading } from "../../../../component/ui/loading.component";
import { ICountryMaster, IDistrictMaster, IIdentificationDocumentType, IJuristicType, IPrefixMaster, IPropertyBuildingTypeMaster, IPropertyDocumentTypeMaster, IProvinceMaster, ISubDistrictMaster } from "../../../../model/master/masterdata.model";
import { useToast } from "../../../../component/ui/toastnotify.component";
import PopupDialog, { IPopupRef } from "../../../../component/ui/popupdialog.component";
import { INPUT_CONTROL } from "../../../../const/requestform.const";
import DataTable from "../../../../component/ui/datatable.component";
import { Button } from "../../../../component/ui/button.component";
import { COLORS } from "../../../../const/color.const";
import BaseForm from "../../../../component/ui/baseform.component";
import InputText from "../../../../component/ui/inputtext.component";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";
import DatePicker from "../../../../component/ui/datepicker.component";
import dayjs, { Dayjs } from "dayjs";
import SingleRadio from "../../../../component/ui/radiobutton.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import RequestFormService from "../../../../service/requestform.service";
import InputTextArea from "../../../../component/ui/inputtextarea.component";

interface IPropertyProps {
    value?: IAssetItemProperty[];
    id?: number[]
    onChange?: (data: IAssetItemProperty[]) => void;
    isEdit: boolean
    status?: number
    submitedlist?: boolean
    modeChange?: boolean
}

export const Property: React.FC<IPropertyProps> = ({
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

    const [propertyDocumentTypeDropDown, setPropertyDocumentTypeDropDown] = useState<
        IPropertyDocumentTypeMaster[]
    >([]);

    const [propertyBuildingTypeDropDown, setPropertyBuildingTypeDropDown] = useState<
        IPropertyBuildingTypeMaster[]
    >([]);

    const [prefixDropDown, setPrefixDropDown] = useState<
        IPrefixMaster[]
    >([]);

    const popupRef = useRef<IPopupRef>(null);

    const { success, error } = useToast();

    const [submited, setSubmited] = useState<boolean>(false);

    const { showLoading, hideLoading } = useLoading();

    const [showForm, setShowForm] = useState(false);

    const [selectedProperty, setSelectedProperty] =
        useState<IAssetItemProperty | null>(null);

    const handleEdit = (row: any, index: number) => {
        setSelectedProperty(
            row
                ? {
                    ...row,
                    propertyDocumentTypeId: row.propertyDocumentTypeId ?? null,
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
                        setPropertyDocumentTypeDropDown(res.propertyDocumentTypeOption)
                        setPropertyBuildingTypeDropDown(res.propertyBuildingTypeOption)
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
        const provinceId = selectedProperty?.address?.provinceId;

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
    }, [selectedProperty?.address?.provinceId]);

    useEffect(() => {
        const districtId = selectedProperty?.address?.districtId;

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
    }, [selectedProperty?.address?.districtId]);

    useEffect(() => {
        const person = selectedProperty?.otherCreditorIndividual;
        const juristic = selectedProperty?.otherCreditorJuristic;
        const addr = selectedProperty?.otherCreditorAddress;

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
        selectedProperty?.otherCreditorIndividual?.firstNameTh,
        selectedProperty?.otherCreditorIndividual?.lastNameTh,
        selectedProperty?.otherCreditorIndividual?.phoneNumber,
        selectedProperty?.otherCreditorIndividual?.nationalityId,
        selectedProperty?.otherCreditorIndividual?.prefixThId,
        selectedProperty?.otherCreditorIndividual?.identificationDocument?.value,
        selectedProperty?.otherCreditorIndividual?.identificationDocument?.expiredDate,
        selectedProperty?.otherCreditorIndividual?.identificationDocument?.identificationDocumentType?.identificationDocumentTypeId,
        selectedProperty?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue,

        // JURISTIC
        selectedProperty?.otherCreditorJuristic?.juristicNameTh,
        selectedProperty?.otherCreditorJuristic?.registrationNumber,
        selectedProperty?.otherCreditorJuristic?.juristicTypeId,
        selectedProperty?.otherCreditorJuristic?.juristicTypeOtherValue,
        selectedProperty?.otherCreditorJuristic?.registeredCountryId,

        // ADDRESS
        selectedProperty?.otherCreditorAddress?.addressNumber,
        selectedProperty?.otherCreditorAddress?.moo,
        selectedProperty?.otherCreditorAddress?.building,
        selectedProperty?.otherCreditorAddress?.roomNumber,
        selectedProperty?.otherCreditorAddress?.floor,
        selectedProperty?.otherCreditorAddress?.village,
        selectedProperty?.otherCreditorAddress?.alley,
        selectedProperty?.otherCreditorAddress?.road,
        selectedProperty?.otherCreditorAddress?.provinceId,
        selectedProperty?.otherCreditorAddress?.districtId,
        selectedProperty?.otherCreditorAddress?.subDistrictId,
        selectedProperty?.otherCreditorAddress?.postalCode,
    ]);

    useEffect(() => {
        if (!building) {
            handleChange("propertyBuildingTypeOtherDetail", "");
        }
    }, [selectedProperty?.propertyBuildingTypeId === 8]);

    useEffect(() => {
        if (identification) {
            handleChange(["otherCreditorIndividual", "identificationDocument", "identificationDocumentTypeOtherValue"], "");
        }
    }, [selectedProperty?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId === 2]);

    const [editIndex, setEditIndex] = useState<number | null>(null);

    const handleChange = (path: string | string[], value: any) => {
        setSelectedProperty((prev) => {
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

        const docType = selectedProperty?.propertyDocumentTypeId;

        if (!selectedProperty?.guaranteeBahtAmount || !selectedProperty?.assetBahtAmount
            || !selectedProperty?.address?.provinceId
            || !selectedProperty?.address?.districtId
            || !selectedProperty?.address?.subDistrictId
            || !selectedProperty?.registraName
            || !selectedProperty?.propertyDocumentTypeId
        ) {
            return
        }

        if (
            docType === 2 &&
            (
                !selectedProperty.utmLandNumber ||
                !selectedProperty.parcelPageNumber ||
                !selectedProperty.parcelNumber ||
                !selectedProperty.parcelSheet
            )) {
            return
        }

        if (
            docType === 3 &&
            (
                !selectedProperty.propertyNumber ||
                !selectedProperty.utmMap ||
                !selectedProperty.propertyBuildingTypeId
            )) {
            return
        }

        if (
            docType === 4 &&
            (
                !selectedProperty.utmLandNumber ||
                !selectedProperty.parcelPageNumber ||
                !selectedProperty.propertyNumber ||
                !selectedProperty.parcelSheet ||
                !selectedProperty.propertyBuildingTypeId
            )) {
            return
        }

        if (
            (docType === 5 || docType === 6) &&
            (
                !selectedProperty.buildingNumber ||
                !selectedProperty.totalAreaSquareMetreQuantity ||
                !selectedProperty.buildingName
            )) {
            return
        }

        if (
            docType === 7 &&
            (
                !selectedProperty.propertyBuildingTypeId
            )) {
            return
        }

        if (
            docType === 8 &&
            (
                !selectedProperty.buildingRegisteredNumber ||
                !selectedProperty.buildingName ||
                !selectedProperty.propertyBuildingTypeId ||
                (selectedProperty.propertyBuildingTypeId === 8 && !selectedProperty.propertyBuildingTypeOtherDetail)
            )) {
            return
        }

        if (modeChange && (!selectedProperty?.changeDetail || selectedProperty?.changeDetail.trim() === "")) {
            return;
        }

        // if (
        //     selectedProperty.propertyBuildingTypeId === 8 &&
        //     (
        //         !selectedProperty.propertyBuildingTypeOtherDetail
        //     )) {
        //     return
        // }

        if (!selectedProperty || editIndex === null || !value) return;
        const newProperty = [...value];
        newProperty[editIndex] = selectedProperty;

        onChange?.(newProperty);
        setSubmited(false)
        popupRef.current?.closePopup();
    };

    const creditorType =
        selectedProperty?.otherCreditorPersonType?.personTypeId === 2
            ? "JURISTIC"
            : "PERSON";

    const identification = selectedProperty?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId !== 2

    const Is = selectedProperty?.otherCreditorJuristic?.juristicTypeId === 10

    const building = selectedProperty?.propertyBuildingTypeId === 8




    return (
        <>
            <div className="w-full mt-4 px-[25px]">
                <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-[1px_1px_6px_rgba(0,0,0,0.15)] px-[25px]">
                    <DataTable
                        header="หลักประกันประเภทอสังหาริมทรัพย์"
                        data={value ?? []}
                        columns={[
                            {
                                header: "ประเภทเอกสารสิทธิ", key: "propertyDocumentTypeId",
                                render: (row: IAssetItemProperty) => {
                                    const type = propertyDocumentTypeDropDown.find(
                                        (type) => type.propertyDocumentTypeId === row.propertyDocumentTypeId
                                    );
                                    return type ? type.dbdPropertyDocumentTypeName : "-";
                                }
                            },
                            {
                                header: "วันที่จดทะเบียน", key: "propertyRegisteredDate", render: (row: IAssetItemProperty) => {
                                    const value = row.propertyRegisteredDate;

                                    if (!value) return "-";

                                    const d = dayjs(value);
                                    if (!d.isValid()) return "-";

                                    return `${d.format("DD/MM")}/${d.year() + 543}`;
                                },
                            },
                            { header: "ชื่อนายทะเบียน", key: "registraName" },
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
                                    const docType = data?.propertyDocumentTypeId;

                                    if (
                                        // ===== base required =====
                                        (data.guaranteeBahtAmount || 0) == 0 ||
                                        (data.assetBahtAmount || 0) == 0 ||
                                        (data.address?.provinceId || 0) == 0 ||
                                        (data.address?.districtId || 0) == 0 ||
                                        (data.address?.subDistrictId || 0) == 0 ||
                                        (data.registraName || 0) == 0 ||
                                        (data.propertyDocumentTypeId || 0) == 0 ||

                                        // ===== docType === 2 =====
                                        (
                                            docType === 2 &&
                                            (
                                                (data.utmLandNumber || 0) == 0 ||
                                                (data.parcelPageNumber || 0) == 0 ||
                                                (data.parcelNumber || 0) == 0 ||
                                                (data.parcelSheet || 0) == 0
                                            )
                                        ) ||

                                        // ===== docType === 3 =====
                                        (
                                            docType === 3 &&
                                            (
                                                (data.propertyNumber || 0) == 0 ||
                                                (data.utmMap || 0) == 0 ||
                                                (data.propertyBuildingTypeId || 0) == 0
                                            )
                                        ) ||

                                        // ===== docType === 4 =====
                                        (
                                            docType === 4 &&
                                            (
                                                (data.utmLandNumber || 0) == 0 ||
                                                (data.parcelPageNumber || 0) == 0 ||
                                                (data.propertyNumber || 0) == 0 ||
                                                (data.parcelNumber || 0) == 0 ||
                                                (data.parcelSheet || 0) == 0 ||
                                                (data.propertyBuildingTypeId || 0) == 0
                                            )
                                        ) ||

                                        // ===== docType === 5 or 6 =====
                                        (
                                            (docType === 5 || docType === 6) &&
                                            (
                                                (data.buildingNumber || 0) == 0 ||
                                                (data.totalAreaSquareMetreQuantity || 0) == 0 ||
                                                (data.buildingName || 0) == 0
                                            )
                                        ) ||

                                        // ===== docType === 7 =====
                                        (
                                            docType === 7 &&
                                            (
                                                (data.propertyBuildingTypeId || 0) == 0
                                            )
                                        ) ||

                                        // ===== docType === 8 =====
                                        (
                                            docType === 8 &&
                                            (
                                                (data.buildingRegisteredNumber || 0) == 0 ||
                                                (data.buildingName || 0) == 0 ||
                                                (data.propertyBuildingTypeId || 0) == 0
                                            )
                                        ) ||
                                        (
                                            data.propertyBuildingTypeId === 8 &&
                                            (
                                                (data.propertyBuildingTypeOtherDetail || 0) == 0
                                            )
                                        )
                                    ) {
                                        return <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>;
                                    }

                                    return <span className="text-[#00A371]">ข้อมูลครบถ้วน</span>;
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

                <PopupDialog ref={popupRef} header="อสังหาริมทรัพย์">
                    <div className="w-full">
                        <div className="grid grid-cols-2 gap-4 px-6">

                            <BaseForm label="Collateral Number">
                                <InputText
                                    placeholder="Collateral Number"
                                    value={selectedProperty?.cbsCollateralNumber?.toString() ?? undefined}
                                    disabled
                                />
                            </BaseForm>

                            <BaseForm></BaseForm>

                            <BaseForm label="ประเภทเอกสารสิทธิ" required={true}>
                                <Dropdown
                                    data={propertyDocumentTypeDropDown}
                                    placeholder="เลือกประเภทเอกสารอ้างอิง"
                                    value={selectedProperty?.propertyDocumentTypeId ?? undefined}
                                    labelKey="dbdPropertyDocumentTypeName"
                                    valueKey="propertyDocumentTypeId"
                                    required
                                    submited={submited || submitedlist}
                                    onChange={(val) => handleChange("propertyDocumentTypeId", val)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="วันที่จดทะเบียน" >
                                <DatePicker
                                    pickerType="date"
                                    placeholder="วันที่จดทะเบียน"
                                    value={selectedProperty?.propertyRegisteredDate ?? undefined}
                                    onChange={(val: Dayjs | null) =>
                                        handleChange("propertyRegisteredDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                                    }
                                    onClear={() => {
                                        handleChange("propertyRegisteredDate", undefined);
                                    }}
                                    maxDate={dayjs()}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="ชื่อนายทะเบียน" required={true}>
                                <InputText
                                    placeholder="ชื่อนายทะเบียน"
                                    value={selectedProperty?.registraName ?? undefined}
                                    required
                                    onChange={(e) =>
                                        handleChange("registraName", e)
                                    }
                                    submited={submited || submitedlist}
                                    maxLength={51}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm></BaseForm>

                            {selectedProperty?.propertyDocumentTypeId === 1 && (<>

                                <BaseForm label="เลขที่โฉนด" >
                                    <InputText
                                        placeholder="เลขที่โฉนด"
                                        value={
                                            selectedProperty?.propertyNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("propertyNumber", e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="ระวาง" >
                                    <InputText
                                        placeholder="ระวาง"
                                        value={
                                            selectedProperty?.utmMap ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("utmMap", e)
                                        }

                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="เลขที่ดิน" >
                                    <InputText
                                        placeholder="เลขที่ดิน"
                                        value={
                                            selectedProperty?.utmLandNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("utmLandNumber", e.toUpperCase())
                                        }
                                        alphaNumeric
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="หน้าสำรวจ" >
                                    <InputText
                                        placeholder="หน้าสำรวจ"
                                        value={
                                            selectedProperty?.surveyNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("surveyNumber", e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                            </>
                            )}

                            {selectedProperty?.propertyDocumentTypeId === 2 && (<>

                                <BaseForm label="เลขที่ดิน" required={true}>
                                    <InputText
                                        placeholder="เลขที่ดิน"
                                        value={
                                            selectedProperty?.utmLandNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("utmLandNumber", e.toUpperCase())
                                        }
                                        alphaNumeric
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="หน้า" required={true}>
                                    <InputText
                                        placeholder="หน้า"
                                        value={
                                            selectedProperty?.parcelPageNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("parcelPageNumber", e)
                                        }
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="หมายเลข" required={true}>
                                    <InputText
                                        placeholder="หมายเลข"
                                        value={
                                            selectedProperty?.parcelNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("parcelNumber", e)
                                        }
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="แผ่นที่" required={true}>
                                    <InputText
                                        placeholder="แผ่นที่"
                                        value={
                                            selectedProperty?.parcelSheet ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("parcelSheet", e)
                                        }
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                            </>
                            )}


                            {selectedProperty?.propertyDocumentTypeId === 3 && (<>

                                <BaseForm label="เลขที่โฉนด" required={true}>
                                    <InputText
                                        placeholder="เลขที่โฉนด"
                                        value={
                                            selectedProperty?.propertyNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("propertyNumber", e)
                                        }
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="ระวาง" required={true}>
                                    <InputText
                                        placeholder="ระวาง"
                                        value={
                                            selectedProperty?.utmMap ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("utmMap", e)
                                        }
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="เลขที่ดิน" >
                                    <InputText
                                        placeholder="เลขที่ดิน"
                                        value={
                                            selectedProperty?.utmLandNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("utmLandNumber", e.toUpperCase())
                                        }
                                        alphaNumeric
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="หน้าสำรวจ">
                                    <InputText
                                        placeholder="หน้าสำรวจ"
                                        value={
                                            selectedProperty?.surveyNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("surveyNumber", e)
                                        }

                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="เนื้อที่รวม (ตารางเมตร)">
                                    <InputNumberFormat
                                        placeholder="เนื้อที่รวม (ตารางเมตร)"
                                        value={
                                            selectedProperty?.totalAreaSquareMetreQuantity ?? 0
                                        }
                                        onChange={(e) =>
                                            handleChange("totalAreaSquareMetreQuantity", e)
                                        }

                                        maxDecimal={0}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm></BaseForm>

                                <BaseForm label="ประเภทสิ่งก่อสร้าง" required={true}>
                                    <Dropdown
                                        data={propertyBuildingTypeDropDown}
                                        placeholder="จังหวัดที่จดทะเบียน"
                                        value={selectedProperty?.propertyBuildingTypeId ?? undefined}
                                        labelKey="dbdPropertyBuildingTypeName"
                                        valueKey="propertyBuildingTypeId"
                                        required
                                        submited={submited || submitedlist}
                                        onChange={(val) => handleChange("propertyBuildingTypeId", val)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="ประเภทสิ่งก่อสร้างอื่นๆ" required>
                                    <InputText
                                        placeholder="ประเภทสิ่งก่อสร้างอื่นๆ"
                                        value={selectedProperty.propertyBuildingTypeOtherDetail ?? undefined}
                                        disabled={(!building) || (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange("propertyBuildingTypeOtherDetail", val)} />
                                </BaseForm>

                                <BaseForm label="ที่ตั้ง" >
                                    <InputText
                                        placeholder="ที่ตั้ง"
                                        value={selectedProperty?.propertyLocation ?? undefined}

                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange("propertyLocation", val)} />
                                </BaseForm>

                                <BaseForm label="เลขที่" >
                                    <InputText
                                        placeholder="เลขที่"
                                        value={selectedProperty?.address?.addressNumber ??
                                            undefined}

                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange(["address", "addressNumber"], val)} />
                                </BaseForm>

                                <BaseForm label="หมู่" >
                                    <InputText
                                        placeholder="หมู่"
                                        value={selectedProperty?.address?.moo ??
                                            undefined}
                                        maxLength={3}

                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange(["address", "moo"], val)} />
                                </BaseForm>


                                <BaseForm label="หมู่บ้าน">
                                    <InputText
                                        placeholder="หมู่บ้าน"
                                        value={
                                            selectedProperty?.address?.village ??
                                            undefined
                                        }
                                        maxLength={51}
                                        onChange={(e) =>
                                            handleChange(["address", "village"], e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>


                                <BaseForm label="ตรอก/ซอย">
                                    <InputText
                                        placeholder="ตรอก/ซอย"
                                        value={
                                            selectedProperty?.address?.alley ??
                                            undefined
                                        }
                                        maxLength={51}
                                        onChange={(e) =>
                                            handleChange(["address", "alley"], e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>


                                <BaseForm label="ถนน">
                                    <InputText
                                        placeholder="ถนน"
                                        value={
                                            selectedProperty?.address?.road ?? undefined
                                        }
                                        maxLength={51}
                                        onChange={(e) =>
                                            handleChange(["address", "road"], e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                            </>
                            )}


                            {selectedProperty?.propertyDocumentTypeId === 4 && (<>

                                <BaseForm label="เลขที่เอกสารสิทธิ" required={true}>
                                    <InputText
                                        placeholder="เลขที่เอกสารสิทธิ"
                                        value={
                                            selectedProperty?.propertyNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("propertyNumber", e)
                                        }
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="เลขที่ดิน" required={true}>
                                    <InputText
                                        placeholder="เลขที่ดิน"
                                        value={
                                            selectedProperty?.utmLandNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("utmLandNumber", e.toUpperCase())
                                        }
                                        alphaNumeric
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="เล่ม" >
                                    <InputText
                                        placeholder="เล่ม"
                                        value={
                                            selectedProperty?.parcelBookNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("parcelBookNumber", e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="หน้า" required={true}>
                                    <InputText
                                        placeholder="หน้า"
                                        value={
                                            selectedProperty?.parcelPageNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("parcelPageNumber", e)
                                        }
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>


                                <BaseForm label="หมายเลข" required={true}>
                                    <InputText
                                        placeholder="หมายเลข"
                                        value={
                                            selectedProperty?.parcelNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("parcelNumber", e)
                                        }
                                        required
                                        submited={submited || submitedlist}

                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>


                                <BaseForm label="แผ่นที่" required={true}>
                                    <InputText
                                        placeholder="แผ่นที่"
                                        value={
                                            selectedProperty?.parcelSheet ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("parcelSheet", e)
                                        }
                                        required
                                        submited={submited || submitedlist}

                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="เนื้อที่รวม (ตารางเมตร)">
                                    <InputNumberFormat
                                        placeholder="เนื้อที่รวม (ตารางเมตร)"
                                        value={
                                            selectedProperty?.totalAreaSquareMetreQuantity ?? 0
                                        }
                                        onChange={(e) =>
                                            handleChange("totalAreaSquareMetreQuantity", e)
                                        }

                                        maxDecimal={0}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm></BaseForm>

                                <BaseForm label="ประเภทสิ่งก่อสร้าง" required={true}>
                                    <Dropdown
                                        data={propertyBuildingTypeDropDown}
                                        placeholder="จังหวัดที่จดทะเบียน"
                                        value={selectedProperty?.propertyBuildingTypeId ?? undefined}
                                        labelKey="dbdPropertyBuildingTypeName"
                                        valueKey="propertyBuildingTypeId"
                                        required
                                        submited={submited || submitedlist}
                                        onChange={(val) => handleChange("propertyBuildingTypeId", val)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="ประเภทสิ่งก่อสร้างอื่นๆ" required>
                                    <InputText
                                        placeholder="ประเภทสิ่งก่อสร้างอื่นๆ"
                                        value={selectedProperty?.propertyBuildingTypeOtherDetail ?? undefined}

                                        disabled={(!building) || (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange("propertyBuildingTypeOtherDetail", val)} />
                                </BaseForm>

                                <BaseForm label="ที่ตั้ง" >
                                    <InputText
                                        placeholder="ที่ตั้ง"
                                        value={selectedProperty?.propertyLocation ?? undefined}

                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange("propertyLocation", val)} />
                                </BaseForm>

                                <BaseForm label="เลขที่" >
                                    <InputText
                                        placeholder="เลขที่"
                                        value={selectedProperty?.address?.addressNumber ??
                                            undefined}

                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange(["address", "addressNumber"], val)} />
                                </BaseForm>

                                <BaseForm label="หมู่" >
                                    <InputText
                                        placeholder="หมู่"
                                        value={selectedProperty?.address?.moo ??
                                            undefined}
                                        maxLength={3}
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange(["address", "moo"], val)} />
                                </BaseForm>


                                <BaseForm label="หมู่บ้าน">
                                    <InputText
                                        placeholder="หมู่บ้าน"
                                        value={
                                            selectedProperty?.address?.village ??
                                            undefined
                                        }
                                        maxLength={51}
                                        onChange={(e) =>
                                            handleChange(["address", "village"], e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>


                                <BaseForm label="ตรอก/ซอย">
                                    <InputText
                                        placeholder="ตรอก/ซอย"
                                        value={
                                            selectedProperty?.address?.alley ??
                                            undefined
                                        }
                                        maxLength={51}
                                        onChange={(e) =>
                                            handleChange(["address", "alley"], e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>


                                <BaseForm label="ถนน">
                                    <InputText
                                        placeholder="ถนน"
                                        value={
                                            selectedProperty?.address?.road ?? undefined
                                        }
                                        maxLength={51}
                                        onChange={(e) =>
                                            handleChange(["address", "road"], e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                            </>
                            )}


                            {(selectedProperty?.propertyDocumentTypeId === 5 ||
                                selectedProperty?.propertyDocumentTypeId === 6) && (<>

                                    <BaseForm label="ชั้นที่" >
                                        <InputNumberFormat
                                            placeholder="ชั้นที่"
                                            value={
                                                selectedProperty?.parcelFloor ?? 0
                                            }
                                            onChange={(e) =>
                                                handleChange("parcelFloor", e)
                                            }

                                            maxDecimal={0}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="อาคารเลขที่" required={true}>
                                        <InputText
                                            placeholder="อาคารเลขที่"
                                            value={
                                                selectedProperty?.buildingNumber ?? undefined
                                            }
                                            onChange={(e) =>
                                                handleChange("buildingNumber", e)
                                            }
                                            required
                                            submited={submited || submitedlist}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="เนื้อที่ประมาณ (ตารางเมตร)" required={true}>
                                        <InputNumberFormat
                                            placeholder="เนื้อที่ประมาณ (ตารางเมตร)"
                                            value={
                                                selectedProperty?.totalAreaSquareMetreQuantity ?? 0
                                            }
                                            onChange={(e) =>
                                                handleChange("totalAreaSquareMetreQuantity", e)
                                            }
                                            required
                                            submited={submited || submitedlist}
                                            maxDecimal={0}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="ชื่ออาคารชุด" required={true}>
                                        <InputText
                                            placeholder="ชื่ออาคารชุด"
                                            value={
                                                selectedProperty?.buildingName ?? undefined
                                            }
                                            onChange={(e) =>
                                                handleChange("buildingName", e)
                                            }
                                            required
                                            submited={submited || submitedlist}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="ระเบียง" >
                                        <InputText
                                            placeholder="ระเบียง"
                                            value={
                                                selectedProperty?.balconyAreaSquareMetreQuantity ?? undefined
                                            }
                                            onChange={(e) =>
                                                handleChange("balconyAreaSquareMetreQuantity", e)
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="ทะเบียนอาคารชุดเลขที่" >
                                        <InputText
                                            placeholder="ทะเบียนอาคารชุดเลขที่"
                                            value={
                                                selectedProperty?.buildingRegisteredNumber ?? undefined
                                            }
                                            onChange={(e) =>
                                                handleChange("buildingRegisteredNumber", e)
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="อาคารชั้นสูง(ชั้น)" >
                                        <InputText
                                            placeholder="อาคารชั้นสูง(ชั้น)"
                                            value={
                                                selectedProperty?.buildingFloorQuantity ?? undefined
                                            }
                                            onChange={(e) =>
                                                handleChange("buildingFloorQuantity", e)
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm></BaseForm>
                                </>
                                )}


                            {selectedProperty?.propertyDocumentTypeId === 7 && (<>

                                <BaseForm label="เนื้อที่รวม (ตารางเมตร)">
                                    <InputNumberFormat
                                        placeholder="เนื้อที่รวม (ตารางเมตร)"
                                        value={
                                            selectedProperty?.totalAreaSquareMetreQuantity ?? 0
                                        }
                                        onChange={(e) =>
                                            handleChange("totalAreaSquareMetreQuantity", e)
                                        }

                                        maxDecimal={0}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm></BaseForm>

                                <BaseForm label="ประเภทสิ่งก่อสร้าง" required={true}>
                                    <Dropdown
                                        data={propertyBuildingTypeDropDown}
                                        placeholder="จังหวัดที่จดทะเบียน"
                                        value={selectedProperty?.propertyBuildingTypeId ?? undefined}
                                        labelKey="dbdPropertyBuildingTypeName"
                                        valueKey="propertyBuildingTypeId"
                                        required
                                        submited={submited || submitedlist}
                                        onChange={(val) => handleChange("propertyBuildingTypeId", val)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="ประเภทสิ่งก่อสร้างอื่นๆ" required={true}>
                                    <InputText
                                        placeholder="ประเภทสิ่งก่อสร้างอื่นๆ"
                                        value={selectedProperty?.propertyBuildingTypeOtherDetail ?? undefined}
                                        required={building}
                                        submited={submited || submitedlist}
                                        disabled={(!building) || (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange("propertyBuildingTypeOtherDetail", val)} />
                                </BaseForm>

                                <BaseForm label="ที่ตั้ง" >
                                    <InputText
                                        placeholder="ที่ตั้ง"
                                        value={selectedProperty?.propertyLocation ?? undefined}

                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange("propertyLocation", val)} />
                                </BaseForm>

                                <BaseForm label="เลขที่" >
                                    <InputText
                                        placeholder="เลขที่"
                                        value={selectedProperty?.address?.addressNumber ??
                                            undefined}

                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange(["address", "addressNumber"], val)} />
                                </BaseForm>

                                <BaseForm label="หมู่" >
                                    <InputText
                                        placeholder="หมู่"
                                        value={selectedProperty?.address?.moo ??
                                            undefined}
                                        maxLength={3}
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange(["address", "moo"], val)} />
                                </BaseForm>


                                <BaseForm label="หมู่บ้าน">
                                    <InputText
                                        placeholder="หมู่บ้าน"
                                        value={
                                            selectedProperty?.address?.village ??
                                            undefined
                                        }
                                        maxLength={51}
                                        onChange={(e) =>
                                            handleChange(["address", "village"], e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>


                                <BaseForm label="ตรอก/ซอย">
                                    <InputText
                                        placeholder="ตรอก/ซอย"
                                        value={
                                            selectedProperty?.address?.alley ??
                                            undefined
                                        }
                                        maxLength={51}
                                        onChange={(e) =>
                                            handleChange(["address", "alley"], e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>


                                <BaseForm label="ถนน">
                                    <InputText
                                        placeholder="ถนน"
                                        value={
                                            selectedProperty?.address?.road ?? undefined
                                        }
                                        maxLength={51}
                                        onChange={(e) =>
                                            handleChange(["address", "road"], e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                            </>
                            )}


                            {selectedProperty?.propertyDocumentTypeId === 8 && (<>

                                <BaseForm label="เลขที่อาคาร" required={true}>
                                    <InputText
                                        placeholder="เลขที่อาคาร"
                                        value={
                                            selectedProperty?.buildingNumber ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("buildingNumber", e)
                                        }
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="เนื้อที่รวม (ตารางเมตร)">
                                    <InputNumberFormat
                                        placeholder="เนื้อที่รวม (ตารางเมตร)"
                                        value={
                                            selectedProperty?.totalAreaSquareMetreQuantity ?? 0
                                        }
                                        onChange={(e) =>
                                            handleChange("totalAreaSquareMetreQuantity", e)
                                        }

                                        maxDecimal={0}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="ประเภทสิ่งก่อสร้าง" required={true}>
                                    <Dropdown
                                        data={propertyBuildingTypeDropDown}
                                        placeholder="จังหวัดที่จดทะเบียน"
                                        value={selectedProperty?.propertyBuildingTypeId ?? undefined}
                                        labelKey="dbdPropertyBuildingTypeName"
                                        valueKey="propertyBuildingTypeId"
                                        required
                                        submited={submited || submitedlist}
                                        onChange={(val) => handleChange("propertyBuildingTypeId", val)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="ประเภทสิ่งก่อสร้างอื่นๆ" required>
                                    <InputText
                                        placeholder="ประเภทสิ่งก่อสร้างอื่นๆ"
                                        value={selectedProperty?.propertyBuildingTypeOtherDetail ?? undefined}

                                        disabled={(!building) || (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange("propertyBuildingTypeOtherDetail", val)} />
                                </BaseForm>

                                <BaseForm label="ชื่ออาคาร" required={true}>
                                    <InputText
                                        placeholder="ชื่ออาคาร"
                                        value={
                                            selectedProperty?.buildingName ?? undefined
                                        }
                                        onChange={(e) =>
                                            handleChange("buildingName", e)
                                        }
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm></BaseForm>

                                <BaseForm label="ที่ตั้ง" >
                                    <InputText
                                        placeholder="ที่ตั้ง"
                                        value={selectedProperty?.propertyLocation ?? undefined}

                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange("propertyLocation", val)} />
                                </BaseForm>

                                <BaseForm label="เลขที่" >
                                    <InputText
                                        placeholder="เลขที่"
                                        value={selectedProperty?.address?.addressNumber ??
                                            undefined}

                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange(["address", "addressNumber"], val)} />
                                </BaseForm>

                                <BaseForm label="หมู่" >
                                    <InputText
                                        placeholder="หมู่"
                                        value={selectedProperty?.address?.moo ??
                                            undefined}
                                        maxLength={3}
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange(["address", "moo"], val)} />
                                </BaseForm>


                                <BaseForm label="หมู่บ้าน">
                                    <InputText
                                        placeholder="หมู่บ้าน"
                                        value={
                                            selectedProperty?.address?.village ??
                                            undefined
                                        }
                                        maxLength={51}
                                        onChange={(e) =>
                                            handleChange(["address", "village"], e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>


                                <BaseForm label="ตรอก/ซอย">
                                    <InputText
                                        placeholder="ตรอก/ซอย"
                                        value={
                                            selectedProperty?.address?.alley ??
                                            undefined
                                        }
                                        maxLength={51}
                                        onChange={(e) =>
                                            handleChange(["address", "alley"], e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>


                                <BaseForm label="ถนน">
                                    <InputText
                                        placeholder="ถนน"
                                        value={
                                            selectedProperty?.address?.road ?? undefined
                                        }
                                        maxLength={51}
                                        onChange={(e) =>
                                            handleChange(["address", "road"], e)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                            </>
                            )}




                            <BaseForm label="จังหวัด" required={true}>
                                <Dropdown
                                    data={provinceDropDown}
                                    value={
                                        selectedProperty?.address?.provinceId ??
                                        undefined
                                    }
                                    onChange={(val, data) => {
                                        const prevProvinceId = selectedProperty?.address?.provinceId;
                                        // ถ้าเลือกค่าใหม่ (หรือเลือกจาก list)
                                        const nextProvinceId = data ? data.provinceId : undefined;

                                        // set จังหวัด
                                        handleChange(["address", "provinceId"], nextProvinceId);

                                        // ✅ ถ้าเปลี่ยนจังหวัดจริง ๆ ให้ล้าง chain ลงไปทั้งหมด
                                        if (nextProvinceId !== prevProvinceId) {
                                            handleChange(["address", "districtId"], undefined);
                                            handleChange(["address", "subDistrictId"], undefined);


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
                                        selectedProperty?.address?.districtId ??
                                        undefined
                                    }
                                    onChange={(val) => {
                                        const prevDistrictId = selectedProperty?.address?.districtId;
                                        const nextDistrictId = val ?? undefined;

                                        handleChange(["address", "districtId"], nextDistrictId);

                                        // ✅ ถ้าเปลี่ยนอำเภอจริง ๆ → ล้างตำบล/รหัสไปรษณีย์
                                        if (nextDistrictId !== prevDistrictId) {
                                            handleChange(["address", "subDistrictId"], undefined);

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

                                    }}
                                    onOpen={() => {
                                        if (
                                            !selectedProperty?.address?.provinceId
                                        ) {
                                            setDistrictTypeDropDown([]);
                                            setSubDistrictDropDown([]);
                                        } else {
                                            RequestFormService.getRegistrationCreate(undefined,
                                                selectedProperty?.address?.provinceId, undefined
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
                                        selectedProperty?.address?.subDistrictId ??
                                        undefined
                                    }
                                    onChange={(val, data) => {
                                        handleChange(
                                            ["address", "subDistrictId"],
                                            val
                                        )

                                    }}
                                    labelKey="dbdSubDistrictName"
                                    valueKey="subDistrictId"
                                    placeholder="เลือกตำบล/แขวง"
                                    onClear={() => {
                                        handleChange(
                                            ["address", "subDistrictId"],
                                            undefined
                                        );

                                    }}
                                    onOpen={() => {
                                        if (
                                            !selectedProperty?.address?.districtId
                                        ) {
                                            setSubDistrictDropDown([]);
                                        } else {
                                            RequestFormService.getRegistrationCreate(undefined, undefined,
                                                selectedProperty?.address?.districtId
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

                            <BaseForm></BaseForm>

                            <BaseForm label="เนื้อที่ของที่ดิน (ไร่)" >
                                <InputNumberFormat
                                    placeholder="เนื้อที่ของที่ดิน (ไร่)"
                                    value={
                                        selectedProperty?.raiQuantity ?? undefined
                                    }
                                    onChange={(e) =>
                                        handleChange("raiQuantity", e)
                                    }
                                    maxDecimal={0}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>



                            <BaseForm label="รายการสิ่งปลูกสร้าง" >
                                <InputText
                                    placeholder="รายการสิ่งปลูกสร้าง"
                                    value={selectedProperty?.constructionListItem ?? undefined}
                                    maxLength={51}
                                    onChange={(e) => handleChange("constructionListItem", e)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>




                            <BaseForm label="มูลค่าหลักประกัน (บาท)" required={true}>
                                <InputNumberFormat
                                    placeholder="มูลค่าหลักประกัน"
                                    value={selectedProperty?.assetBahtAmount ?? 0}
                                    onChange={(val) =>
                                        handleChange("assetBahtAmount", Number(val) || 0)
                                    }
                                    required
                                    submited={submited || submitedlist}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>



                            <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)" required>
                                <InputText
                                    placeholder="มูลค่าหลักประกัน (ตัวอักษร)"
                                    value={CurrencyTextService.numberToThaiText(selectedProperty?.assetBahtAmount ?? 0)}
                                    disabled
                                />
                            </BaseForm>



                            <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required={true}>
                                <InputNumberFormat
                                    placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                                    value={selectedProperty?.guaranteeBahtAmount ?? 0}
                                    onChange={(val) =>
                                        handleChange("guaranteeBahtAmount", Number(val) || 0)
                                    }
                                    required
                                    submited={submited || submitedlist}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>



                            <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
                                <InputText
                                    placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                                    value={CurrencyTextService.numberToThaiText(selectedProperty?.guaranteeBahtAmount ?? 0)}
                                    disabled
                                />
                            </BaseForm>



                            <div className="col-span-2">
                                <DataTable
                                    header="ข้อมูลผู้ให้หลักประกัน"
                                    data={selectedProperty?.collacteralOwnerInfos ?? []}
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
                                            value={selectedProperty?.otherCreditorIndividual?.nationalityId ?? undefined}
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
                                            value={selectedProperty?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId ?? undefined}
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
                                            value={selectedProperty?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue ?? undefined}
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
                                            value={selectedProperty?.otherCreditorIndividual?.identificationDocument?.value ?? undefined}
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
                                            value={selectedProperty?.otherCreditorIndividual?.identificationDocument?.expiredDate ?? ""}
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
                                            value={selectedProperty?.otherCreditorIndividual?.prefixThId ?? undefined}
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
                                            value={selectedProperty?.otherCreditorIndividual?.firstNameTh ?? undefined}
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
                                            value={selectedProperty?.otherCreditorIndividual?.lastNameTh ?? undefined}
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
                                            value={selectedProperty?.otherCreditorAddress?.addressNumber ?? undefined}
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
                                            value={selectedProperty?.otherCreditorAddress?.moo ?? undefined}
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
                                            value={selectedProperty?.otherCreditorAddress?.building ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "building"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="เลขที่ห้อง">
                                        <InputText
                                            placeholder="เลขที่ห้อง"
                                            value={selectedProperty?.otherCreditorAddress?.roomNumber ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "roomNumber"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="ชั้นที่">
                                        <InputText
                                            placeholder="ชั้นที่"
                                            value={selectedProperty?.otherCreditorAddress?.floor ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "floor"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="หมู่บ้าน">
                                        <InputText
                                            placeholder="หมู่บ้าน"
                                            value={selectedProperty?.otherCreditorAddress?.village ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "village"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="ตรอก/ซอย">
                                        <InputText
                                            placeholder="ตรอก/ซอย"
                                            value={selectedProperty?.otherCreditorAddress?.alley ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "alley"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="ถนน">
                                        <InputText
                                            placeholder="ถนน"
                                            value={selectedProperty?.otherCreditorAddress?.road ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "road"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="จังหวัด">
                                        <Dropdown
                                            data={provinceDropDown}
                                            value={
                                                selectedProperty?.otherCreditorAddress?.provinceId ??
                                                undefined
                                            }
                                            onChange={(val, data) => {
                                                const prevProvinceId = selectedProperty?.otherCreditorAddress?.provinceId;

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
                                                selectedProperty?.otherCreditorAddress?.districtId ??
                                                undefined
                                            }
                                            onChange={(val) => {
                                                const prevDistrictId = selectedProperty?.otherCreditorAddress?.districtId;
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
                                                    !selectedProperty?.otherCreditorAddress?.provinceId
                                                ) {
                                                    setDistrictTypeDropDown([]);
                                                    setSubDistrictDropDown([]);
                                                } else {
                                                    RequestFormService.getRegistrationCreate(undefined,
                                                        selectedProperty?.otherCreditorAddress?.provinceId, undefined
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
                                                selectedProperty?.otherCreditorAddress?.subDistrictId ??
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
                                                    !selectedProperty?.otherCreditorAddress?.districtId
                                                ) {
                                                    setSubDistrictDropDown([]);
                                                } else {
                                                    RequestFormService.getRegistrationCreate(undefined, undefined,
                                                        selectedProperty?.otherCreditorAddress?.districtId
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
                                            value={selectedProperty?.otherCreditorAddress?.postalCode ?? undefined}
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
                                            value={selectedProperty?.otherCreditorIndividual?.phoneNumber ?? undefined}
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
                                                selectedProperty?.otherCreditorJuristic?.juristicTypeId ??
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
                                                selectedProperty?.otherCreditorJuristic?.juristicTypeOtherValue ??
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

                                                selectedProperty?.otherCreditorJuristic?.registeredCountryId ??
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
                                                selectedProperty?.otherCreditorJuristic?.registrationNumber ??
                                                undefined
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                            onChange={(val) => handleChange(["otherCreditorJuristic", "registrationNumber"], val)} />
                                    </BaseForm>



                                    <BaseForm label="ชื่อนิติบุคคล" >
                                        <InputText
                                            placeholder="ชื่อนิติบุคคล"
                                            value={
                                                selectedProperty?.otherCreditorJuristic?.juristicNameTh ??
                                                undefined
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                            onChange={(val) => handleChange(["otherCreditorJuristic", "juristicNameTh"], val)} />
                                    </BaseForm>



                                    <BaseForm label="เลขที่">
                                        <InputText
                                            placeholder="เลขที่"
                                            value={selectedProperty?.otherCreditorAddress?.addressNumber ?? undefined}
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
                                            value={selectedProperty?.otherCreditorAddress?.moo ?? undefined}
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
                                            value={selectedProperty?.otherCreditorAddress?.building ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "building"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="เลขที่ห้อง">
                                        <InputText
                                            placeholder="เลขที่ห้อง"
                                            value={selectedProperty?.otherCreditorAddress?.roomNumber ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "roomNumber"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="ชั้นที่">
                                        <InputText
                                            placeholder="ชั้นที่"
                                            value={selectedProperty?.otherCreditorAddress?.floor ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "floor"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="หมู่บ้าน">
                                        <InputText
                                            placeholder="หมู่บ้าน"
                                            value={selectedProperty?.otherCreditorAddress?.village ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "village"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="ตรอก/ซอย">
                                        <InputText
                                            placeholder="ตรอก/ซอย"
                                            value={selectedProperty?.otherCreditorAddress?.alley ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "alley"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="ถนน">
                                        <InputText
                                            placeholder="ถนน"
                                            value={selectedProperty?.otherCreditorAddress?.road ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "road"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="จังหวัด">
                                        <Dropdown
                                            data={provinceDropDown}
                                            value={
                                                selectedProperty?.otherCreditorAddress?.provinceId ??
                                                undefined
                                            }
                                            onChange={(val, data) => {
                                                const prevProvinceId = selectedProperty?.otherCreditorAddress?.provinceId;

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
                                                selectedProperty?.otherCreditorAddress?.districtId ??
                                                undefined
                                            }
                                            onChange={(val) => {
                                                const prevDistrictId = selectedProperty?.otherCreditorAddress?.districtId;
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
                                                    !selectedProperty?.otherCreditorAddress?.provinceId
                                                ) {
                                                    setDistrictTypeDropDown([]);
                                                    setSubDistrictDropDown([]);
                                                } else {
                                                    RequestFormService.getRegistrationCreate(undefined,
                                                        selectedProperty?.otherCreditorAddress?.provinceId, undefined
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
                                                selectedProperty?.otherCreditorAddress?.subDistrictId ??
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
                                                    !selectedProperty?.otherCreditorAddress?.districtId
                                                ) {
                                                    setSubDistrictDropDown([]);
                                                } else {
                                                    RequestFormService.getRegistrationCreate(undefined, undefined,
                                                        selectedProperty?.otherCreditorAddress?.districtId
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
                                            value={selectedProperty?.otherCreditorAddress?.postalCode ?? undefined}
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
                                            value={selectedProperty?.otherCreditorIndividual?.phoneNumber ?? undefined}
                                            onChange={(e) => handleChange(["otherCreditorIndividual", "phoneNumber"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                </>)}
                            </>)}
                            {modeChange && (
                                <div className="w-[calc(100%-8px)] ">
                                    <BaseForm label="รายละเอียดรายการแก้ไขสัญญาหลักประกันทางธุรกิจ" required={true} >
                                        <InputTextArea
                                            value={selectedProperty?.changeDetail}
                                            onChange={(e) => handleChange("changeDetail", e)}
                                            placeholder="รายละเอียดรายการแก้ไขรายละเอียดหลักประกัน"
                                            required
                                            submited={submited}
                                        />
                                    </BaseForm>
                                </div>
                            )}

                        </div>
                    </div>
                    {/* ปุ่มด้านล่าง */}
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
            </div>
        </>
    )
}