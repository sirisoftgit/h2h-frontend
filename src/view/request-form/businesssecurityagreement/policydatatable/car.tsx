import { useEffect, useRef, useState } from "react";
import { ICarDocumentTypeMaster, ICarTypeMaster, ICountryMaster, IDistrictMaster, IIdentificationDocumentType, IJuristicType, IPrefixMaster, IProvinceMaster, ISubDistrictMaster } from "../../../../model/master/masterdata.model";
import { IAssetItemCar, IChettleType } from "../../../../model/request-form/insuranceregistration/assetitem.model";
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

interface ICarProps {
    value?: IAssetItemCar[];
    id?: number[]
    onChange?: (data: IAssetItemCar[]) => void;
    isEdit: boolean
    status?: number
    submitedlist?: boolean
    modeChange?: boolean
}

export const Car: React.FC<ICarProps> = ({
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

    const [carDocumentTypeDropDown, setCarDocumentTypeDropDown] = useState<
        ICarDocumentTypeMaster[]
    >([]);

    const [prefixDropDown, setPrefixDropDown] = useState<
        IPrefixMaster[]
    >([]);

    const [carDropDown, setCarDropDown] = useState<
        ICarTypeMaster[]
    >([]);

    const [ChettleTypeDropDown, setChettleTypeDropDown] = useState<
        IChettleType[]
    >([]);


    const popupRef = useRef<IPopupRef>(null);

    const { success, error } = useToast();

    const [submited, setSubmited] = useState<boolean>(false);

    const { showLoading, hideLoading } = useLoading();

    const [showForm, setShowForm] = useState(false);

    const [selectedCar, setSelectedCar] =
        useState<IAssetItemCar>({
            isRegisteredNumber: true,
        });

    const [editIndex, setEditIndex] = useState<number | null>(null);

    const handleEdit = (row: any, index: number) => {
        setSelectedCar(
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
                        setCarDocumentTypeDropDown(res.carDocumentTypeOption)
                        setidentificationDropDown(res.identificationDocumentType)
                        setCarDropDown(res.carTypeOption)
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
        const provinceId = selectedCar?.address?.provinceId;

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
    }, [selectedCar?.address?.provinceId]);

    useEffect(() => {
        const districtId = selectedCar?.address?.districtId;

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
    }, [selectedCar?.address?.districtId]);

    useEffect(() => {
        const person = selectedCar?.otherCreditorIndividual;
        const juristic = selectedCar?.otherCreditorJuristic;
        const addr = selectedCar?.otherCreditorAddress;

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
        selectedCar?.otherCreditorIndividual?.firstNameTh,
        selectedCar?.otherCreditorIndividual?.lastNameTh,
        selectedCar?.otherCreditorIndividual?.phoneNumber,
        selectedCar?.otherCreditorIndividual?.nationalityId,
        selectedCar?.otherCreditorIndividual?.prefixThId,
        selectedCar?.otherCreditorIndividual?.identificationDocument?.value,
        selectedCar?.otherCreditorIndividual?.identificationDocument?.expiredDate,
        selectedCar?.otherCreditorIndividual?.identificationDocument?.identificationDocumentType?.identificationDocumentTypeId,
        selectedCar?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue,

        // JURISTIC
        selectedCar?.otherCreditorJuristic?.juristicNameTh,
        selectedCar?.otherCreditorJuristic?.registrationNumber,
        selectedCar?.otherCreditorJuristic?.juristicTypeId,
        selectedCar?.otherCreditorJuristic?.juristicTypeOtherValue,
        selectedCar?.otherCreditorJuristic?.registeredCountryId,

        // ADDRESS
        selectedCar?.otherCreditorAddress?.addressNumber,
        selectedCar?.otherCreditorAddress?.moo,
        selectedCar?.otherCreditorAddress?.building,
        selectedCar?.otherCreditorAddress?.roomNumber,
        selectedCar?.otherCreditorAddress?.floor,
        selectedCar?.otherCreditorAddress?.village,
        selectedCar?.otherCreditorAddress?.alley,
        selectedCar?.otherCreditorAddress?.road,
        selectedCar?.otherCreditorAddress?.provinceId,
        selectedCar?.otherCreditorAddress?.districtId,
        selectedCar?.otherCreditorAddress?.subDistrictId,
        selectedCar?.otherCreditorAddress?.postalCode,
    ]);

    useEffect(() => {
        if (identification) {
            handleChange(["otherCreditorIndividual", "identificationDocument", "identificationDocumentTypeOtherValue"], "");
        }
    }, [selectedCar?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId === 2]);

    useEffect(() => {
        if (!Cd) {
            handleChange("referenceCarDocumentOtherDetail", "");
        }
    }, [selectedCar?.referenceCarDocumentTypeId === 5]);

    useEffect(() => {
        if (!Is) {
            handleChange(["otherCreditorJuristic", "juristicTypeOtherValue"], "");
        }
    }, [selectedCar?.otherCreditorJuristic?.juristicTypeId === 10]);



    const handleChange = (path: string | string[], value: any) => {

        setSelectedCar((prev) => {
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

        if (!selectedCar?.guaranteeBahtAmount || !selectedCar?.assetBahtAmount
            || !selectedCar?.address?.provinceId
            || !selectedCar?.address?.districtId
            || !selectedCar?.address?.subDistrictId
            || !selectedCar?.carTypeId
            || !selectedCar?.carBrand
            || !selectedCar?.chassisNumber
            || !selectedCar?.engineNumber
        ) {
            return
        }

        if (
            selectedCar?.isRegisteredNumber === true &&
            (
                !selectedCar?.carPlateNumber ||
                !selectedCar?.provinceId ||
                !selectedCar?.carRegisteredDate ||
                !selectedCar?.registraName ||
                !selectedCar?.referenceCarDocumentDate
            )) {
            return
        }

        if (
            selectedCar?.isRegisteredNumber === false &&
            (
                !selectedCar?.referenceCarDocumentTypeId
            )) {
            return
        }

        if (
            selectedCar?.referenceCarDocumentTypeId === 5 &&
            (
                !selectedCar?.referenceCarDocumentOtherDetail
            )) {
            return
        }

        if (modeChange && (!selectedCar?.changeDetail || selectedCar?.changeDetail.trim() === "")) {
            return;
        }



        if (!selectedCar || editIndex === null || !value) return;
        const newCar = [...value];
        newCar[editIndex] = selectedCar;

        onChange?.(newCar);
        setSubmited(false)
        popupRef.current?.closePopup();
    };

    const isRegistered = selectedCar?.isRegisteredNumber ?? true;


    const creditorType =
        selectedCar?.otherCreditorPersonType?.personTypeId === 2
            ? "JURISTIC"
            : "PERSON";

    const identification = selectedCar?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId !== 2

    const Is = selectedCar?.otherCreditorJuristic?.juristicTypeId === 10

    const Cd = selectedCar?.referenceCarDocumentTypeId === 5



    return (
        <>
            <div className="w-full mt-4 px-[25px] ">
                <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-lg p-[25px]">
                    <DataTable
                        header="หลักประกันประเภทรถยนต์"
                        data={value ?? []}
                        columns={[
                            { header: "ประเภทสังหาริมทรัพย์", key: "", render: () => "รถยนต์", },
                            {
                                header: "ชนิด/ประเภทรถยนต์", key: "carTypeId",
                                render: (row: IAssetItemCar) => {
                                    const type = carDropDown.find(
                                        (type) => type.carTypeId === row.carTypeId
                                    );
                                    return type ? type.dbdCarTypeName : "-";
                                }
                            },
                            { header: "ยี่ห้อ", key: "carBrand" },
                            { header: "รุ่น", key: "carModel" },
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
                                        (data.carTypeId || 0) == 0 ||
                                        (data.carBrand || 0) == 0 ||
                                        (data.chassisNumber || 0) == 0 ||
                                        (data.engineNumber || 0) == 0 ||
                                        (data.address?.provinceId || 0) == 0 ||
                                        (data.address?.districtId || 0) == 0 ||
                                        (data.address?.subDistrictId || 0) == 0 ||
                                        (
                                            rowIsRegistered &&
                                            (
                                                (data.carPlateNumber || 0) == 0 ||
                                                (data.provinceId || 0) == 0 ||
                                                (data.carRegisteredDate || 0) == 0 ||
                                                (data.registraName || 0) == 0 ||
                                                (data.referenceCarDocumentDate || 0) == 0
                                            )
                                        ) ||
                                        (
                                            !rowIsRegistered &&
                                            (
                                                (data.referenceCarDocumentTypeId || 0) == 0
                                            )
                                        ) ||
                                        (
                                            data.referenceCarDocumentTypeId === 5 &&
                                            (
                                                (data.referenceCarDocumentOtherDetail || 0) == 0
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

            <PopupDialog ref={popupRef} header="รถยนต์">
                <div className="w-full">
                    <div className="grid grid-cols-2 gap-4 px-6">



                        <BaseForm label="ประเภทสังหาริมทรัพย์" required>
                            <Dropdown
                                data={ChettleTypeDropDown}
                                placeholder="เลือกประเภทสังหาริมทรัพย์"
                                value={8}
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

                        <BaseForm required label="Collateral Number">
                            <InputText
                                placeholder="Collateral Number"
                                value={selectedCar?.cbsCollateralNumber?.toString() ?? undefined}
                                disabled
                            />
                        </BaseForm>

                        <BaseForm></BaseForm>

                        {isRegistered && (
                            <>
                                <BaseForm label="หมายเลขทะเบียนรถยนต์" required={true} >
                                    <InputText
                                        placeholder="หมายเลขทะเบียนรถยนต์"
                                        value={selectedCar?.carPlateNumber || ""}
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange("carPlateNumber", val)} />
                                </BaseForm>


                                <BaseForm label="จังหวัดที่จดทะเบียน" required={true}>
                                    <Dropdown
                                        data={provinceDropDown}
                                        placeholder="จังหวัดที่จดทะเบียน"
                                        value={selectedCar?.provinceId || ""}
                                        labelKey="dbdProvinceName"
                                        valueKey="provinceId"
                                        required
                                        submited={submited || submitedlist}
                                        onChange={(val) => handleChange("provinceId", val)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="วันที่จดทะเบียนรถยนต์" required={true}>
                                    <DatePicker
                                        pickerType="date"
                                        placeholder="วันที่จดทะเบียนรถยนต์"
                                        value={selectedCar?.carRegisteredDate ?? undefined}
                                        onChange={(val: Dayjs | null) =>
                                            handleChange("carRegisteredDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                                        }
                                        onClear={() => {
                                            handleChange("carRegisteredDate", undefined);
                                        }}
                                        required
                                        submited={submited || submitedlist}

                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="นายทะเบียน/เจ้าพนักงานทะเบียน" required={true}>
                                    <InputText
                                        placeholder="นายทะเบียน/เจ้าพนักงานทะเบียน"
                                        value={selectedCar?.registraName || ""}
                                        required
                                        submited={submited || submitedlist}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange("registraName", val)} />
                                </BaseForm>

                                <BaseForm label="วันที่เอกสารอ้างอิง">
                                    <DatePicker
                                        pickerType="date"
                                        placeholder="วันที่เอกสารอ้างอิง"
                                        value={selectedCar?.referenceCarDocumentDate ?? undefined}

                                        onChange={(val: Dayjs | null) =>
                                            handleChange("referenceCarDocumentDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                                        }
                                        onClear={() => {
                                            handleChange("referenceCarDocumentDate", undefined);
                                        }}

                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm> </BaseForm>
                            </>
                        )}

                        {!isRegistered && (
                            <>
                                <BaseForm label="ประเภทเอกสารอ้างอิง" required={true}>
                                    <Dropdown
                                        data={carDocumentTypeDropDown}
                                        placeholder="เลือกประเภทเอกสารอ้างอิง"
                                        value={selectedCar?.referenceCarDocumentTypeId || ""}
                                        labelKey="dbdCarDocumentTypeName"
                                        valueKey="carDocumentTypeId"
                                        required
                                        submited={submited || submitedlist}
                                        onChange={(val) => handleChange("referenceCarDocumentTypeId", val)}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                                <BaseForm label="ประเภทเอกสารอ้างอิงอื่นๆ" required={Cd} >
                                    <InputText
                                        placeholder="ประเภทเอกสารอ้างอิงอื่นๆ"
                                        value={selectedCar?.referenceCarDocumentOtherDetail || ""}
                                        required={Cd}
                                        submited={submited || submitedlist}
                                        disabled={(!Cd) || (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange("referenceCarDocumentOtherDetail", val)} />
                                </BaseForm>

                                <BaseForm label="เลขที่เอกสารอ้างอิง" required >
                                    <InputText
                                        placeholder="เลขที่เอกสารอ้างอิง"
                                        value={selectedCar?.referenceCarDocumentNumber || ""}
                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        onChange={(val) => handleChange("referenceCarDocumentNumber", val)} />
                                </BaseForm>

                                <BaseForm label="วันที่เอกสารอ้างอิง">
                                    <DatePicker
                                        pickerType="date"
                                        placeholder="วันที่เอกสารอ้างอิง"
                                        value={selectedCar?.referenceCarDocumentDate ?? undefined}

                                        onChange={(val: Dayjs | null) =>
                                            handleChange("referenceCarDocumentDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                                        }
                                        onClear={() => {
                                            handleChange("referenceCarDocumentDate", undefined);
                                        }}

                                        disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                    />
                                </BaseForm>

                            </>
                        )}



                        <BaseForm label="ชนิด/ประเภทรถยนต์" required={true}>
                            <Dropdown
                                data={carDropDown}
                                placeholder="เลือกชนิด/ประเภทรถยนต์"
                                value={selectedCar?.carTypeId || ""}
                                labelKey="dbdCarTypeName"
                                valueKey="carTypeId"
                                required
                                submited={submited || submitedlist}
                                onChange={(val) => handleChange("carTypeId", val)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="ยี่ห้อ" required={true}>
                            <InputText
                                placeholder="ยี่ห้อ"
                                value={selectedCar?.carBrand || ""}
                                maxLength={51}
                                onChange={(val) => handleChange("carBrand", val)}
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>



                        <BaseForm label="รุ่น" required={true}>
                            <InputText
                                placeholder="รุ่น"
                                value={selectedCar?.carModel ?? ""}
                                maxLength={51}
                                onChange={(val) => handleChange("carModel", val)}
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="เลขตัวถัง" required={true}>
                            <InputText
                                placeholder="เลขตัวถัง"
                                value={selectedCar?.chassisNumber ?? ""}
                                maxLength={51}
                                onChange={(val) => handleChange("chassisNumber", val)}
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="เลขเครื่องยนต์" required={true}>
                            <InputText
                                placeholder="เลขเครื่องยนต์"
                                value={selectedCar?.engineNumber ?? ""}
                                maxLength={51}
                                onChange={(val) => handleChange("engineNumber", val)}
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="ปีผลิต" required={true}>
                            <InputText
                                placeholder="ปีผลิต"
                                value={selectedCar?.manufactureYear?.toString() ?? ""}
                                onChange={(val) =>
                                    handleChange("manufactureYear", val)
                                }
                                maxLength={10}
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="จำนวน/ปริมาณ" required={true}>
                            <InputText
                                placeholder="จำนวน/ปริมาณ"
                                value={selectedCar?.assetQuantity?.toString() ?? ""}
                                onChange={(val) =>
                                    handleChange("assetQuantity", Number(val) || 0)
                                }
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="หน่วยงานที่รับจดทะเบียน" required={true}>
                            <InputText
                                placeholder="หน่วยงานที่รับจดทะเบียน"
                                value={selectedCar?.registraOrganization ?? ""}
                                maxLength={51}
                                onChange={(val) => handleChange("registraOrganization", val)}
                                required
                                submited={submited || submitedlist}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>



                        <BaseForm label="เลขที่">
                            <InputText
                                placeholder="เลขที่"
                                value={selectedCar?.address?.addressNumber || ""}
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
                                value={selectedCar?.address?.moo || ""}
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
                                value={selectedCar?.address?.building || ""}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "building"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>
                        <BaseForm label="เลขที่ห้อง">
                            <InputText
                                placeholder="เลขที่ห้อง"
                                value={selectedCar?.address?.roomNumber || ""}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "roomNumber"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>
                        <BaseForm label="ชั้นที่">
                            <InputText
                                placeholder="ชั้นที่"
                                value={selectedCar?.address?.floor || ""}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "floor"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>
                        <BaseForm label="หมู่บ้าน">
                            <InputText
                                placeholder="หมู่บ้าน"
                                value={selectedCar?.address?.village || ""}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "village"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>
                        <BaseForm label="ตรอก/ซอย">
                            <InputText
                                placeholder="ตรอก/ซอย"
                                value={selectedCar?.address?.alley || ""}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "alley"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="ถนน">
                            <InputText
                                placeholder="ถนน"
                                value={selectedCar?.address?.road || ""}
                                maxLength={51}
                                onChange={(e) => handleChange(["address", "road"], e)}
                                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                            />
                        </BaseForm>

                        <BaseForm label="จังหวัด" required={true}>
                            <Dropdown
                                data={provinceDropDown}
                                value={
                                    selectedCar?.address?.provinceId ??
                                    undefined
                                }
                                onChange={(val, data) => {
                                    const prevProvinceId = selectedCar?.address?.provinceId;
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
                                    selectedCar?.address?.districtId ??
                                    undefined
                                }
                                onChange={(val) => {
                                    const prevDistrictId = selectedCar?.address?.districtId;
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
                                        !selectedCar?.address?.provinceId
                                    ) {
                                        setDistrictTypeDropDown([]);
                                        setSubDistrictDropDown([]);
                                    } else {
                                        RequestFormService.getRegistrationCreate(undefined,
                                            selectedCar?.address?.provinceId, undefined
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
                                    selectedCar?.address?.subDistrictId ??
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
                                        !selectedCar?.address?.districtId
                                    ) {
                                        setSubDistrictDropDown([]);
                                    } else {
                                        RequestFormService.getRegistrationCreate(undefined, undefined,
                                            selectedCar?.address?.districtId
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
                                value={selectedCar?.address?.postalCode || ""}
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
                                value={selectedCar.assetBahtAmount ?? 0}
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
                                value={CurrencyTextService.numberToThaiText(selectedCar.assetBahtAmount ?? 0)} disabled />
                        </BaseForm>


                        <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required={true}>
                            <InputNumberFormat
                                placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                                value={selectedCar.guaranteeBahtAmount ?? 0}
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
                                value={CurrencyTextService.numberToThaiText(selectedCar.guaranteeBahtAmount ?? 0)} disabled />
                        </BaseForm>

                        <div className="col-span-2">
                            <DataTable
                                header="ข้อมูลผู้ให้หลักประกัน"
                                data={selectedCar?.collacteralOwnerInfos ?? []}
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
                                            value={selectedCar?.otherCreditorIndividual?.nationalityId ?? undefined}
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
                                            value={selectedCar?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeId ?? undefined}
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
                                            value={selectedCar?.otherCreditorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue ?? undefined}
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
                                            value={selectedCar?.otherCreditorIndividual?.identificationDocument?.value ?? undefined}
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
                                            value={selectedCar?.otherCreditorIndividual?.identificationDocument?.expiredDate ?? ""}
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
                                            value={selectedCar?.otherCreditorIndividual?.prefixThId ?? undefined}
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
                                            value={selectedCar?.otherCreditorIndividual?.firstNameTh ?? undefined}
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
                                            value={selectedCar?.otherCreditorIndividual?.lastNameTh ?? undefined}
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
                                            value={selectedCar?.otherCreditorAddress?.addressNumber ?? undefined}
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
                                            value={selectedCar?.otherCreditorAddress?.moo ?? undefined}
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
                                            value={selectedCar?.otherCreditorAddress?.building ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "building"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="เลขที่ห้อง">
                                        <InputText
                                            placeholder="เลขที่ห้อง"
                                            value={selectedCar?.otherCreditorAddress?.roomNumber ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "roomNumber"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="ชั้นที่">
                                        <InputText
                                            placeholder="ชั้นที่"
                                            value={selectedCar?.otherCreditorAddress?.floor ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "floor"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="หมู่บ้าน">
                                        <InputText
                                            placeholder="หมู่บ้าน"
                                            value={selectedCar?.otherCreditorAddress?.village ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "village"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="ตรอก/ซอย">
                                        <InputText
                                            placeholder="ตรอก/ซอย"
                                            value={selectedCar?.otherCreditorAddress?.alley ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "alley"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="ถนน">
                                        <InputText
                                            placeholder="ถนน"
                                            value={selectedCar?.otherCreditorAddress?.road ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "road"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="จังหวัด">
                                        <Dropdown
                                            data={provinceDropDown}
                                            value={
                                                selectedCar?.otherCreditorAddress?.provinceId ??
                                                undefined
                                            }
                                            onChange={(val, data) => {
                                                const prevProvinceId = selectedCar?.otherCreditorAddress?.provinceId;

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
                                                selectedCar?.otherCreditorAddress?.districtId ??
                                                undefined
                                            }
                                            onChange={(val) => {
                                                const prevDistrictId = selectedCar?.otherCreditorAddress?.districtId;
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
                                                    !selectedCar?.otherCreditorAddress?.provinceId
                                                ) {
                                                    setDistrictTypeDropDown([]);
                                                    setSubDistrictDropDown([]);
                                                } else {
                                                    RequestFormService.getRegistrationCreate(undefined,
                                                        selectedCar?.otherCreditorAddress?.provinceId, undefined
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
                                                selectedCar?.otherCreditorAddress?.subDistrictId ??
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
                                                    !selectedCar?.otherCreditorAddress?.districtId
                                                ) {
                                                    setSubDistrictDropDown([]);
                                                } else {
                                                    RequestFormService.getRegistrationCreate(undefined, undefined,
                                                        selectedCar?.otherCreditorAddress?.districtId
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
                                            value={selectedCar?.otherCreditorAddress?.postalCode ?? undefined}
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
                                            value={selectedCar?.otherCreditorIndividual?.phoneNumber ?? undefined}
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
                                                selectedCar?.otherCreditorJuristic?.juristicTypeId ??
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
                                                selectedCar?.otherCreditorJuristic?.juristicTypeOtherValue ??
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

                                                selectedCar?.otherCreditorJuristic?.registeredCountryId ??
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
                                                selectedCar?.otherCreditorJuristic?.registrationNumber ??
                                                undefined
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                            onChange={(val) => handleChange(["otherCreditorJuristic", "registrationNumber"], val)} />
                                    </BaseForm>



                                    <BaseForm label="ชื่อนิติบุคคล" >
                                        <InputText
                                            placeholder="ชื่อนิติบุคคล"
                                            value={
                                                selectedCar?.otherCreditorJuristic?.juristicNameTh ??
                                                undefined
                                            }
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                            onChange={(val) => handleChange(["otherCreditorJuristic", "juristicNameTh"], val)} />
                                    </BaseForm>



                                    <BaseForm label="เลขที่">
                                        <InputText
                                            placeholder="เลขที่"
                                            value={selectedCar?.otherCreditorAddress?.addressNumber ?? undefined}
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
                                            value={selectedCar?.otherCreditorAddress?.moo ?? undefined}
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
                                            value={selectedCar?.otherCreditorAddress?.building ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "building"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="เลขที่ห้อง">
                                        <InputText
                                            placeholder="เลขที่ห้อง"
                                            value={selectedCar?.otherCreditorAddress?.roomNumber ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "roomNumber"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="ชั้นที่">
                                        <InputText
                                            placeholder="ชั้นที่"
                                            value={selectedCar?.otherCreditorAddress?.floor ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "floor"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="หมู่บ้าน">
                                        <InputText
                                            placeholder="หมู่บ้าน"
                                            value={selectedCar?.otherCreditorAddress?.village ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "village"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>
                                    <BaseForm label="ตรอก/ซอย">
                                        <InputText
                                            placeholder="ตรอก/ซอย"
                                            value={selectedCar?.otherCreditorAddress?.alley ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "alley"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="ถนน">
                                        <InputText
                                            placeholder="ถนน"
                                            value={selectedCar?.otherCreditorAddress?.road ?? undefined}
                                            maxLength={51}
                                            onChange={(e) => handleChange(["otherCreditorAddress", "road"], e)}
                                            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                        />
                                    </BaseForm>

                                    <BaseForm label="จังหวัด">
                                        <Dropdown
                                            data={provinceDropDown}
                                            value={
                                                selectedCar?.otherCreditorAddress?.provinceId ??
                                                undefined
                                            }
                                            onChange={(val, data) => {
                                                const prevProvinceId = selectedCar?.otherCreditorAddress?.provinceId;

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
                                                selectedCar?.otherCreditorAddress?.districtId ??
                                                undefined
                                            }
                                            onChange={(val) => {
                                                const prevDistrictId = selectedCar?.otherCreditorAddress?.districtId;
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
                                                    !selectedCar?.otherCreditorAddress?.provinceId
                                                ) {
                                                    setDistrictTypeDropDown([]);
                                                    setSubDistrictDropDown([]);
                                                } else {
                                                    RequestFormService.getRegistrationCreate(undefined,
                                                        selectedCar?.otherCreditorAddress?.provinceId, undefined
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
                                                selectedCar?.otherCreditorAddress?.subDistrictId ??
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
                                                    !selectedCar?.otherCreditorAddress?.districtId
                                                ) {
                                                    setSubDistrictDropDown([]);
                                                } else {
                                                    RequestFormService.getRegistrationCreate(undefined, undefined,
                                                        selectedCar?.otherCreditorAddress?.districtId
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
                                            value={selectedCar?.otherCreditorAddress?.postalCode ?? undefined}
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
                                            value={selectedCar?.otherCreditorIndividual?.phoneNumber ?? undefined}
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
                                value={selectedCar?.changeDetail}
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