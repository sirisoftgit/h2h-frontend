import { useRef, useState } from "react";
import { IAssetItemOtherAsset, IAssetItemTotal } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import { useLoading } from "../../../../component/ui/loading.component";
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
import { Dayjs } from "dayjs";
import InputTextArea from "../../../../component/ui/inputtextarea.component";

interface ITotalProps {
    value?: IAssetItemTotal[];
    id?: number[]
    onChange?: (data: IAssetItemTotal[]) => void;
    isEdit: boolean
    status?: number
    submitedlist?: boolean
    modeChange?: boolean
}

export const Total: React.FC<ITotalProps> = ({
    value,
    onChange,
    id,
    isEdit,
    submitedlist,
    status = 0,
    modeChange = undefined
}) => {
    const popupRef = useRef<IPopupRef>(null);

    const { success, error } = useToast();

    const [submited, setSubmited] = useState<boolean>(false);

    const { showLoading, hideLoading } = useLoading();

    const [showForm, setShowForm] = useState(false);

    const [selectedTotal, setSelectedTotal] =
        useState<IAssetItemTotal | null>(null);

    const handleEdit = (row: any, index: number) => {
        setSelectedTotal(row);
        setEditIndex(index);
        popupRef.current?.openPopup();
    };

    const [editIndex, setEditIndex] = useState<number | null>(null);

    const handleChange = (path: string | string[], value: any) => {

        setSelectedTotal((prev) => {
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

        if (!selectedTotal?.guaranteeBahtAmount || !selectedTotal?.assetBahtAmount
        ) {
            return
        }

        if (modeChange && (!selectedTotal?.changeDetail || selectedTotal?.changeDetail.trim() === "")) {
            return;
        }

        if (!selectedTotal || editIndex === null || !value) return;
        const newTotal = [...value];
        newTotal[editIndex] = selectedTotal;

        onChange?.(newTotal);
        setSubmited(false)
        popupRef.current?.closePopup();
    };
    return (
        <>
            <div className="w-full mt-4 px-[25px]">
                <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-[1px_1px_6px_rgba(0,0,0,0.15)] px-[25px]">
                    <DataTable
                        header="หลักประกันประเภททรัพย์สินอื่น"
                        data={value ?? []}
                        columns={[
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

            <PopupDialog ref={popupRef} header="ทรัพย์สินรวม">
                <div className="w-full">
                    <div className="flex gap-4 mx-8 flex-wrap">

                        <div className="w-[calc(50%-8px)]">
                            <BaseForm required label="Collateral Number">
                                <InputText
                                    placeholder="Collateral Number"
                                    value={selectedTotal?.cbsCollateralNumber?.toString() ?? undefined}
                                    disabled
                                />
                            </BaseForm>
                        </div>

                        <div className="w-[calc(50%-8px)]"></div>

                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="มูลค่าหลักประกัน (บาท)" required={true}>
                                <InputNumberFormat
                                    placeholder="มูลค่าหลักประกัน"
                                    value={selectedTotal?.assetBahtAmount || 0}
                                    onChange={(val) =>
                                        handleChange("assetBahtAmount", Number(val) || 0)
                                    }
                                    required
                                    submited={submited || submitedlist}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)" required>
                                <InputText
                                    placeholder="มูลค่าหลักประกัน (ตัวอักษร)"
                                    value={CurrencyTextService.numberToThaiText(selectedTotal?.assetBahtAmount || 0)}
                                    disabled
                                />
                            </BaseForm>
                        </div>

                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required={true}>
                                <InputNumberFormat
                                    placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                                    value={selectedTotal?.guaranteeBahtAmount || 0}
                                    onChange={(val) =>
                                        handleChange("guaranteeBahtAmount", Number(val) || 0)
                                    }
                                    required
                                    submited={submited || submitedlist}
                                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-[calc(50%-8px)]">
                            <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
                                <InputText
                                    placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                                    value={CurrencyTextService.numberToThaiText(selectedTotal?.guaranteeBahtAmount || 0)}
                                    disabled
                                />
                            </BaseForm>
                        </div>

                        <div className="w-full mt-4">
                            <DataTable
                                header="ข้อมูลผู้ให้หลักประกัน"
                                data={selectedTotal?.collacteralOwnerInfos || []}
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
                        {modeChange && (
                            <div className="w-[calc(100%-8px)] ">
                                <BaseForm label="รายละเอียดรายการแก้ไขสัญญาหลักประกันทางธุรกิจ" required={true}>
                                    <InputTextArea
                                        value={selectedTotal?.changeDetail}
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
        </>
    )
}