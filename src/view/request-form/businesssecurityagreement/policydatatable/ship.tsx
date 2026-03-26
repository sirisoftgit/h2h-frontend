import { useEffect, useRef, useState } from "react";
import { IAssetItemShip, IChettleType } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import RequestFormService from "../../../../service/requestform.service";
import { useLoading } from "../../../../component/ui/loading.component";
import { useToast } from "../../../../component/ui/toastnotify.component";
import PopupDialog, { IPopupRef } from "../../../../component/ui/popupdialog.component";
import { ICountryMaster, IDistrictMaster, IIdentificationDocumentType, IJuristicType, IPrefixMaster, IProvinceMaster, IShipDocumentTypeMaster, ISubDistrictMaster } from "../../../../model/master/masterdata.model";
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

interface IShipProps {
    value?: IAssetItemShip[];
    id?: number[]
    onChange?: (data: IAssetItemShip[]) => void;
    isEdit: boolean
    status?: number
    submitedlist?: boolean
    modeChange?: boolean
}

export const Ship: React.FC<IShipProps> = ({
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

    const [shipDocumentTypeDropDown, setShipDocumentTypeDropDown] = useState<
        IShipDocumentTypeMaster[]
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

    const [selectedShip, setSelectedShip] =
        useState<IAssetItemShip>({
            isRegisteredNumber: true,
        });

    const [editIndex, setEditIndex] = useState<number | null>(null);

    const handleEdit = (row: any, index: number) => {
        setSelectedShip(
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
                        setShipDocumentTypeDropDown(res.shipDocumentTypeOption)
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
        const provinceId = selectedShip?.address?.provinceId;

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
    }, [selectedShip?.address?.provinceId]);

    useEffect(() => {
        const districtId = selectedShip?.address?.districtId;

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
    }, [selectedShip?.address?.districtId]);

    useEffect(() => {
        const person = selectedShip?.otherCreditorIndividual;
        const juristic = selectedShip?.otherCreditorJuristic;
        const addr = selectedShip?.otherCreditorAddress;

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
        selectedShip?.otherCreditorIndividual?.firstNameTh,
        selectedShip?.otherCreditorIndividual?.lastNameTh,
        selectedShip?.otherCreditorIndividual?.phoneNumber,
        selectedShip?.otherCreditorIndividual?.nationalityId,
        selectedShip?.otherCreditorIndividual?.prefixThId,
        selectedShip?.otherCreditorIndividual?.identificationDocument?.value,
        selectedShip?.otherCreditorIndividual?.identificationDocument?.expiredDate,
        selectedShip?.otherCreditorIndividual?.identificationDocument?.identificationDocumentType?.identificationDocumentTypeId,
        selectedShip?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue,

        // JURISTIC
        selectedShip?.otherCreditorJuristic?.juristicNameTh,
        selectedShip?.otherCreditorJuristic?.registrationNumber,
        selectedShip?.otherCreditorJuristic?.juristicTypeId,
        selectedShip?.otherCreditorJuristic?.juristicTypeOtherValue,
        selectedShip?.otherCreditorJuristic?.registeredCountryId,

        // ADDRESS
        selectedShip?.otherCreditorAddress?.addressNumber,
        selectedShip?.otherCreditorAddress?.moo,
        selectedShip?.otherCreditorAddress?.building,
        selectedShip?.otherCreditorAddress?.roomNumber,
        selectedShip?.otherCreditorAddress?.floor,
        selectedShip?.otherCreditorAddress?.village,
        selectedShip?.otherCreditorAddress?.alley,
        selectedShip?.otherCreditorAddress?.road,
        selectedShip?.otherCreditorAddress?.provinceId,
        selectedShip?.otherCreditorAddress?.districtId,
        selectedShip?.otherCreditorAddress?.subDistrictId,
        selectedShip?.otherCreditorAddress?.postalCode,
    ]);

    useEffect(() => {
        if (!rs) {
            handleChange("referenceShipDocumentOtherDetail", "");
        }
    }, [selectedShip?.referenceShipDocumentTypeId === 6]);

    useEffect(() => {
        if (identification) {
            handleChange(["otherCreditorIndividual", "identificationDocument", "identificationDocumentTypeOtherValue"], "");
        }
    }, [selectedShip?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId === 2]);


    const handleChange = (path: string | string[], value: any) => {

        setSelectedShip((prev) => {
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

        if (!selectedShip?.guaranteeBahtAmount || !selectedShip?.assetBahtAmount
            || !selectedShip?.address?.provinceId
            || !selectedShip?.address?.districtId
            || !selectedShip?.address?.subDistrictId
            || !selectedShip?.shipType
        ) {
            return
        }

        if (
            selectedShip?.isRegisteredNumber === true &&
            (
                !selectedShip?.shipPlateNumber ||
                !selectedShip?.registraName ||
                !selectedShip?.shipName ||
                !selectedShip?.shipQuantity
            )) {
            return
        }

        if (
            selectedShip?.isRegisteredNumber === false &&
            (
                !selectedShip?.referenceShipDocumentTypeId ||
                !selectedShip?.referenceShipDocumentNumber
            )) {
            return
        }

        if (
            selectedShip.referenceShipDocumentTypeId === 6 &&
            (
                !selectedShip.referenceShipDocumentOtherDetail
            )) {
            return
        }

        if (modeChange && (!selectedShip?.changeDetail || selectedShip?.changeDetail.trim() === "")) {
            return;
        }

        if (!selectedShip || editIndex === null || !value) return;
        const newShip = [...value];
        newShip[editIndex] = selectedShip;

        onChange?.(newShip);
        setSubmited(false)
        popupRef.current?.closePopup();
    };

    const isRegistered = selectedShip?.isRegisteredNumber ?? true;


    const creditorType =
        selectedShip?.otherCreditorPersonType?.personTypeId === 2
            ? "JURISTIC"
            : "PERSON";

    const Is = selectedShip?.otherCreditorJuristic?.juristicTypeId === 10

    const identification = selectedShip?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId !== 2

    const rs = selectedShip.referenceShipDocumentTypeId === 6



    return (<>
        <div className="w-full mt-4 px-[25px] ">
            <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-lg p-[25px]">
                <DataTable
                    header="หลักประกันประเภทเรือ"
                    data={value ?? []}
                    columns={[
                        { header: "ประเภทสังหาริมทรัพย์", key: " ", render: () => "เรือ", },
                        {
                            header: "ชื่อเรือ", key: "shipName"
                        },
                        { header: "ยี่ห่อ", key: "shipBrand" },
                        { header: "รุ่น", key: "shipModel" },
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
                                const rowIsRegistered = data?.isRegisteredNumber === true;

                                if (
                                    // ===== base required =====
                                    (data.guaranteeBahtAmount || 0) == 0 ||
                                    (data.assetBahtAmount || 0) == 0 ||
                                    (data.shipType || 0) == 0 ||
                                    (data.address?.provinceId || 0) == 0 ||
                                    (data.address?.districtId || 0) == 0 ||
                                    (data.address?.subDistrictId || 0) == 0 ||

                                    // ===== registered ship =====
                                    (
                                        rowIsRegistered &&
                                        (
                                            (data.shipPlateNumber || 0) == 0 ||
                                            (data.registraName || 0) == 0 ||
                                            (data.shipName || 0) == 0 ||
                                            (data.shipQuantity || 0) == 0
                                        )
                                    ) ||

                                    // ===== not registered ship =====
                                    (
                                        data?.isRegisteredNumber === false &&
                                        (
                                            (data.referenceShipDocumentTypeId || 0) == 0 ||
                                            (data.referenceShipDocumentNumber || 0) == 0
                                        )
                                    ) ||

                                    (
                                        data?.referenceShipDocumentTypeId === 6 &&
                                        (
                                            (data?.referenceShipDocumentOtherDetail || 0) == 0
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
        </div>

        <PopupDialog ref={popupRef} header="เรือ">
            <div className="w-full">
                <div className="grid grid-cols-2 gap-4 px-6">
                    <BaseForm label="ประเภทสังหาริมทรัพย์" required>
                        <Dropdown
                            data={ChettleTypeDropDown}
                            placeholder="เลือกประเภทสังหาริมทรัพย์"
                            value={9}
                            labelKey="cbsAssetName"
                            valueKey="assetTypeId"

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

                    <BaseForm required label="Collateral Number">
                        <InputText
                            placeholder="Collateral Number"
                            value={selectedShip?.cbsCollateralNumber?.toString() ?? undefined}
                            disabled
                        />
                    </BaseForm>

                    <BaseForm></BaseForm>

                    {isRegistered && (
                        <>
                            <BaseForm label="หมายเลขทะเบียนเรือไทย" required={true} >
                                <InputText
                                    placeholder="หมายเลขทะเบียนเรือไทย"
                                    value={selectedShip?.shipPlateNumber ?? ""}
                                    required
                                    submited={submited || submitedlist}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("shipPlateNumber", val)} />
                            </BaseForm>


                            <BaseForm label="นายทะเบียนที่จดทะเบียนเรือ" required={true} >
                                <InputText
                                    placeholder="นายทะเบียนที่จดทะเบียนเรือ"
                                    value={selectedShip?.registraName ?? ""}
                                    required
                                    submited={submited || submitedlist}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("registraName", val)} />
                            </BaseForm>

                            <BaseForm label="วันที่จดทะเบียนเรือ" required={true}>
                                <DatePicker
                                    pickerType="date"
                                    placeholder="วันที่จดทะเบียนเรือ"
                                    value={selectedShip?.shipRegisteredDate ?? undefined}
                                    onChange={(val: Dayjs | null) =>
                                        handleChange("shipRegisteredDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                                    }
                                    onClear={() => {
                                        handleChange("shipRegisteredDate", undefined);
                                    }}
                                    required
                                    submited={submited || submitedlist}

                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="ชื่อเรือ" required={true}>
                                <InputText
                                    placeholder="ชื่อเรือ"
                                    value={selectedShip.shipName ?? ""}
                                    required
                                    submited={submited || submitedlist}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("shipName", val)} />
                            </BaseForm>

                            <BaseForm label="จำนวนลำ" required={true}>
                                <InputText
                                    placeholder="จำนวนลำ"
                                    value={
                                        selectedShip.shipQuantity?.toString() ?? ""
                                    }
                                    onChange={(val) =>
                                        handleChange("shipQuantity", Number(val) || 0)
                                    }
                                    required
                                    submited={submited || submitedlist}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm></BaseForm>
                        </>
                    )}

                    {!isRegistered && (
                        <>
                            <BaseForm label="ประเภทเอกสารอ้างอิง" required={true}>
                                <Dropdown
                                    data={shipDocumentTypeDropDown}
                                    placeholder="เลือกประเภทเอกสารอ้างอิง"
                                    value={selectedShip?.referenceShipDocumentTypeId ?? ""}
                                    labelKey="dbdShipDocumentTypeName"
                                    valueKey="shipDocumentTypeId"
                                    required
                                    submited={submited || submitedlist}
                                    onChange={(val) => handleChange("referenceShipDocumentTypeId", val)}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                            <BaseForm label="ประเภทเอกสารอ้างอิงอื่นๆ" required={true} >
                                <InputText
                                    placeholder="ประเภทเอกสารอ้างอิงอื่นๆ"
                                    value={selectedShip.referenceShipDocumentOtherDetail ?? ""
                                    }
                                    required={rs}
                                    submited={submited || submitedlist}
                                    disabled={(!rs) || (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("referenceShipDocumentOtherDetail", val)} />
                            </BaseForm>

                            <BaseForm label="เลขที่เอกสารอ้างอิง" required >
                                <InputText
                                    placeholder="เลขที่เอกสารอ้างอิง"
                                    value={selectedShip.referenceShipDocumentNumber ?? ""
                                    }
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    onChange={(val) => handleChange("referenceShipDocumentNumber", val)} />
                            </BaseForm>

                            <BaseForm label="วันที่เอกสารอ้างอิง">
                                <DatePicker
                                    pickerType="date"
                                    placeholder="วันที่เอกสารอ้างอิง"
                                    value={selectedShip.referenceShipDocumentDate ?? undefined}

                                    onChange={(val: Dayjs | null) =>
                                        handleChange("referenceShipDocumentDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                                    }
                                    onClear={() => {
                                        handleChange("referenceShipDocumentDate", undefined);
                                    }}

                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>

                        </>
                    )}
                    <BaseForm label="ชนิด/ประเภทเรือ" required={true}>
                        <InputText
                            placeholder="ชนิด/ประเภทเรือ"
                            value={selectedShip.shipType ?? ""}
                            maxLength={51}
                            onChange={(val) => handleChange("shipType", val)}
                            required
                            submited={submited || submitedlist}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>


                    <BaseForm label="หมายเลขประจำตัวเรือสากล" >
                        <InputText
                            placeholder="หมายเลขประจำตัวเรือสากล"
                            value={selectedShip.imoNumber ?? ""}
                            maxLength={51}
                            onChange={(val) => handleChange("imoNumber", val)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>


                    <BaseForm label="หมายเลขตัวเรือ (Hull Number)" >
                        <InputText
                            placeholder="หมายเลขตัวเรือ (Hull Number)"
                            value={selectedShip.hullNumber ?? ""}
                            maxLength={51}
                            onChange={(val) => handleChange("hullNumber", val)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="ขนาดเรือ (ยาวตลอดลำ x กว้าง x ลึก)">
                        <InputText
                            placeholder="ขนาดเรือ (ยาวตลอดลำ x กว้าง x ลึก)"
                            value={selectedShip.shipSize ?? ""}
                            maxLength={51}
                            onChange={(val) => handleChange("shipSize", val)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="ตันกรอส" >
                        <InputText
                            placeholder="ตันกรอส"
                            value={
                                selectedShip.shipTonGross ?? ""
                            }
                            onChange={(val) =>
                                handleChange("shipTonGross", val)
                            }
                            required
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="ระวางเรือ" >
                        <InputText
                            placeholder="ระวางเรือ"
                            value={selectedShip.shipTonnage ?? ""}
                            onChange={(val) =>
                                handleChange("shipTonnage", val)
                            }
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="ยี่ห้อ" >
                        <InputText
                            placeholder="ยี่ห้อ"
                            value={selectedShip?.shipBrand ?? ""}
                            maxLength={51}
                            onChange={(val) => handleChange("shipBrand", val)}

                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="รุ่น" >
                        <InputText
                            placeholder="รุ่น"
                            value={selectedShip?.shipModel ?? ""}
                            maxLength={51}
                            onChange={(val) => handleChange("shipModel", val)}

                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="ปีผลิต" >
                        <InputText
                            placeholder="ปีผลิต"
                            value={
                                selectedShip?.manufactureYear ?? ""
                            }
                            onChange={(val) =>
                                handleChange("manufactureYear", val)
                            }

                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="จำนวน/ปริมาณ">
                        <InputText
                            placeholder="จำนวน/ปริมาณ"
                            value={selectedShip.assetQuantity?.toString() ?? ""}
                            onChange={(val) =>
                                handleChange("assetQuantity", Number(val) || 0)
                            }

                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="เลขที่">
                        <InputText
                            placeholder="เลขที่"
                            value={selectedShip.address?.addressNumber ?? ""}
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
                            value={selectedShip.address?.moo ?? ""}
                            maxLength={51}
                            onChange={(val) =>
                                handleChange(["address", "moo"], val)
                            }
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="อาคาร">
                        <InputText
                            placeholder="อาคาร"
                            value={selectedShip.address?.building ?? ""}
                            maxLength={51}
                            onChange={(e) => handleChange(["address", "building"], e)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>
                    <BaseForm label="เลขที่ห้อง">
                        <InputText
                            placeholder="เลขที่ห้อง"
                            value={selectedShip.address?.roomNumber ?? ""}
                            maxLength={51}
                            onChange={(e) => handleChange(["address", "roomNumber"], e)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>
                    <BaseForm label="ชั้นที่">
                        <InputText
                            placeholder="ชั้นที่"
                            value={selectedShip.address?.floor ?? ""}
                            maxLength={51}
                            onChange={(e) => handleChange(["address", "floor"], e)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>
                    <BaseForm label="หมู่บ้าน">
                        <InputText
                            placeholder="หมู่บ้าน"
                            value={selectedShip.address?.village ?? ""}
                            maxLength={51}
                            onChange={(e) => handleChange(["address", "village"], e)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>
                    <BaseForm label="ตรอก/ซอย">
                        <InputText
                            placeholder="ตรอก/ซอย"
                            value={selectedShip.address?.alley ?? ""}
                            maxLength={51}
                            onChange={(e) => handleChange(["address", "alley"], e)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="ถนน">
                        <InputText
                            placeholder="ถนน"
                            value={selectedShip.address?.road ?? ""}
                            maxLength={51}
                            onChange={(e) => handleChange(["address", "road"], e)}
                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                        />
                    </BaseForm>

                    <BaseForm label="จังหวัด" required={true}>
                        <Dropdown
                            data={provinceDropDown}
                            value={
                                selectedShip?.address?.provinceId ??
                                undefined
                            }
                            onChange={(val, data) => {
                                const prevProvinceId = selectedShip?.address?.provinceId;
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
                                selectedShip?.address?.districtId ??
                                undefined
                            }
                            onChange={(val) => {
                                const prevDistrictId = selectedShip?.address?.districtId;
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
                                    !selectedShip?.address?.provinceId
                                ) {
                                    setDistrictTypeDropDown([]);
                                    setSubDistrictDropDown([]);
                                } else {
                                    RequestFormService.getRegistrationCreate(undefined,
                                        selectedShip?.address?.provinceId, undefined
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
                                selectedShip?.address?.subDistrictId ??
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
                                    !selectedShip?.address?.districtId
                                ) {
                                    setSubDistrictDropDown([]);
                                } else {
                                    RequestFormService.getRegistrationCreate(undefined, undefined,
                                        selectedShip?.address?.districtId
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
                            value={selectedShip.address?.postalCode ?? ""}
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
                            value={selectedShip.assetBahtAmount ?? 0}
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
                            value={CurrencyTextService.numberToThaiText(selectedShip.assetBahtAmount ?? 0)} disabled />
                    </BaseForm>


                    <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required={true}>
                        <InputNumberFormat
                            placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                            value={selectedShip.guaranteeBahtAmount ?? 0}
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
                            value={CurrencyTextService.numberToThaiText(selectedShip.guaranteeBahtAmount ?? 0)} disabled />
                    </BaseForm>

                    <div className="col-span-2">
                        <DataTable
                            header="ข้อมูลผู้ให้หลักประกัน"
                            data={selectedShip?.collacteralOwnerInfos || []}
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
                                        value={selectedShip?.otherCreditorIndividual?.nationalityId ?? undefined}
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
                                        value={selectedShip?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId ?? undefined}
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
                                        value={selectedShip?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue ?? undefined}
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
                                        value={selectedShip?.otherCreditorIndividual?.identificationDocument?.value ?? undefined}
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
                                        value={selectedShip?.otherCreditorIndividual?.identificationDocument?.expiredDate ?? ""}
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
                                        value={selectedShip?.otherCreditorIndividual?.prefixThId ?? undefined}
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
                                        value={selectedShip?.otherCreditorIndividual?.firstNameTh ?? undefined}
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
                                        value={selectedShip?.otherCreditorIndividual?.lastNameTh ?? undefined}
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
                                        value={selectedShip?.otherCreditorAddress?.addressNumber ?? undefined}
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
                                        value={selectedShip?.otherCreditorAddress?.moo ?? undefined}
                                        maxLength={51}
                                        onChange={(val) =>
                                            handleChange(["otherCreditorAddress", "moo"], val)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="อาคาร">
                                    <InputText
                                        placeholder="อาคาร"
                                        value={selectedShip?.otherCreditorAddress?.building ?? undefined}
                                        maxLength={51}
                                        onChange={(e) => handleChange(["otherCreditorAddress", "building"], e)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                                <BaseForm label="เลขที่ห้อง">
                                    <InputText
                                        placeholder="เลขที่ห้อง"
                                        value={selectedShip?.otherCreditorAddress?.roomNumber ?? undefined}
                                        maxLength={51}
                                        onChange={(e) => handleChange(["otherCreditorAddress", "roomNumber"], e)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                                <BaseForm label="ชั้นที่">
                                    <InputText
                                        placeholder="ชั้นที่"
                                        value={selectedShip?.otherCreditorAddress?.floor ?? undefined}
                                        maxLength={51}
                                        onChange={(e) => handleChange(["otherCreditorAddress", "floor"], e)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                                <BaseForm label="หมู่บ้าน">
                                    <InputText
                                        placeholder="หมู่บ้าน"
                                        value={selectedShip?.otherCreditorAddress?.village ?? undefined}
                                        maxLength={51}
                                        onChange={(e) => handleChange(["otherCreditorAddress", "village"], e)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                                <BaseForm label="ตรอก/ซอย">
                                    <InputText
                                        placeholder="ตรอก/ซอย"
                                        value={selectedShip?.otherCreditorAddress?.alley ?? undefined}
                                        maxLength={51}
                                        onChange={(e) => handleChange(["otherCreditorAddress", "alley"], e)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="ถนน">
                                    <InputText
                                        placeholder="ถนน"
                                        value={selectedShip?.otherCreditorAddress?.road ?? undefined}
                                        maxLength={51}
                                        onChange={(e) => handleChange(["otherCreditorAddress", "road"], e)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="จังหวัด">
                                    <Dropdown
                                        data={provinceDropDown}
                                        value={
                                            selectedShip?.otherCreditorAddress?.provinceId ??
                                            undefined
                                        }
                                        onChange={(val, data) => {
                                            const prevProvinceId = selectedShip?.otherCreditorAddress?.provinceId;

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
                                            selectedShip?.otherCreditorAddress?.districtId ??
                                            undefined
                                        }
                                        onChange={(val) => {
                                            const prevDistrictId = selectedShip?.otherCreditorAddress?.districtId;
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
                                                !selectedShip?.otherCreditorAddress?.provinceId
                                            ) {
                                                setDistrictTypeDropDown([]);
                                                setSubDistrictDropDown([]);
                                            } else {
                                                RequestFormService.getRegistrationCreate(undefined,
                                                    selectedShip?.otherCreditorAddress?.provinceId, undefined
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
                                            selectedShip?.otherCreditorAddress?.subDistrictId ??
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
                                                !selectedShip?.otherCreditorAddress?.districtId
                                            ) {
                                                setSubDistrictDropDown([]);
                                            } else {
                                                RequestFormService.getRegistrationCreate(undefined, undefined,
                                                    selectedShip?.otherCreditorAddress?.districtId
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
                                        value={selectedShip?.otherCreditorAddress?.postalCode ?? undefined}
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
                                        value={selectedShip?.otherCreditorIndividual?.phoneNumber ?? undefined}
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
                                            selectedShip?.otherCreditorJuristic?.juristicTypeId ??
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
                                            selectedShip?.otherCreditorJuristic?.juristicTypeOtherValue ??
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

                                            selectedShip?.otherCreditorJuristic?.registeredCountryId ??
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
                                            selectedShip?.otherCreditorJuristic?.registrationNumber ??
                                            undefined
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange(["otherCreditorJuristic", "registrationNumber"], val)} />
                                </BaseForm>



                                <BaseForm label="ชื่อนิติบุคคล" >
                                    <InputText
                                        placeholder="ชื่อนิติบุคคล"
                                        value={
                                            selectedShip?.otherCreditorJuristic?.juristicNameTh ??
                                            undefined
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange(["otherCreditorJuristic", "juristicNameTh"], val)} />
                                </BaseForm>



                                <BaseForm label="เลขที่">
                                    <InputText
                                        placeholder="เลขที่"
                                        value={selectedShip?.otherCreditorAddress?.addressNumber ?? undefined}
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
                                        value={selectedShip?.otherCreditorAddress?.moo ?? undefined}
                                        maxLength={51}
                                        onChange={(val) =>
                                            handleChange(["otherCreditorAddress", "moo"], val)
                                        }
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="อาคาร">
                                    <InputText
                                        placeholder="อาคาร"
                                        value={selectedShip?.otherCreditorAddress?.building ?? undefined}
                                        maxLength={51}
                                        onChange={(e) => handleChange(["otherCreditorAddress", "building"], e)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                                <BaseForm label="เลขที่ห้อง">
                                    <InputText
                                        placeholder="เลขที่ห้อง"
                                        value={selectedShip?.otherCreditorAddress?.roomNumber ?? undefined}
                                        maxLength={51}
                                        onChange={(e) => handleChange(["otherCreditorAddress", "roomNumber"], e)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                                <BaseForm label="ชั้นที่">
                                    <InputText
                                        placeholder="ชั้นที่"
                                        value={selectedShip?.otherCreditorAddress?.floor ?? undefined}
                                        maxLength={51}
                                        onChange={(e) => handleChange(["otherCreditorAddress", "floor"], e)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                                <BaseForm label="หมู่บ้าน">
                                    <InputText
                                        placeholder="หมู่บ้าน"
                                        value={selectedShip?.otherCreditorAddress?.village ?? undefined}
                                        maxLength={51}
                                        onChange={(e) => handleChange(["otherCreditorAddress", "village"], e)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>
                                <BaseForm label="ตรอก/ซอย">
                                    <InputText
                                        placeholder="ตรอก/ซอย"
                                        value={selectedShip?.otherCreditorAddress?.alley ?? undefined}
                                        maxLength={51}
                                        onChange={(e) => handleChange(["otherCreditorAddress", "alley"], e)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="ถนน">
                                    <InputText
                                        placeholder="ถนน"
                                        value={selectedShip?.otherCreditorAddress?.road ?? undefined}
                                        maxLength={51}
                                        onChange={(e) => handleChange(["otherCreditorAddress", "road"], e)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="จังหวัด">
                                    <Dropdown
                                        data={provinceDropDown}
                                        value={
                                            selectedShip?.otherCreditorAddress?.provinceId ??
                                            undefined
                                        }
                                        onChange={(val, data) => {
                                            const prevProvinceId = selectedShip?.otherCreditorAddress?.provinceId;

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
                                            selectedShip?.otherCreditorAddress?.districtId ??
                                            undefined
                                        }
                                        onChange={(val) => {
                                            const prevDistrictId = selectedShip?.otherCreditorAddress?.districtId;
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
                                                !selectedShip?.otherCreditorAddress?.provinceId
                                            ) {
                                                setDistrictTypeDropDown([]);
                                                setSubDistrictDropDown([]);
                                            } else {
                                                RequestFormService.getRegistrationCreate(undefined,
                                                    selectedShip?.otherCreditorAddress?.provinceId, undefined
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
                                            selectedShip?.otherCreditorAddress?.subDistrictId ??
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
                                                !selectedShip?.otherCreditorAddress?.districtId
                                            ) {
                                                setSubDistrictDropDown([]);
                                            } else {
                                                RequestFormService.getRegistrationCreate(undefined, undefined,
                                                    selectedShip?.otherCreditorAddress?.districtId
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
                                        value={selectedShip?.otherCreditorAddress?.postalCode ?? undefined}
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
                                        value={selectedShip?.otherCreditorIndividual?.phoneNumber ?? undefined}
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
                            value={selectedShip?.changeDetail}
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