import { useEffect, useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { ClaimRightsForm } from "../dataform/allclaimrightsform/claimrightsform";
import { IAssetItemClaimRight } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import { IClaimSpecificDebtorMaster, IContractTypeMaster, ICountryMaster, IIdentificationDocumentType, IJuristicType, IPrefixMaster } from "../../../../model/master/masterdata.model";
import BaseForm from "../../../../component/ui/baseform.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import InputText from "../../../../component/ui/inputtext.component";
import DatePicker from "../../../../component/ui/datepicker.component";
import { ClaimRightsRadio } from "../dataform/allclaimrightsform/claimrightradio";
import dayjs, { Dayjs } from "dayjs";
import { ConsentForm } from "../dataform/consentform";
import InputTextArea from "../../../../component/ui/inputtextarea.component";
import CurrencyTextService from "../../../../service/currencytext.service";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import { useLoading } from "../../../../component/ui/loading.component";
import ClaimRightsService from "../../../../service/claimrights.service";
import SingleRadio from "../../../../component/ui/radiobutton.component";
import RequestFormService from "../../../../service/requestform.service";
import React from "react";
import { IJuristicInfo } from "../../../../model/request-form/insuranceregistration/insuranceregistration";
import { INPUT_CONTROL } from "../../../../const/requestform.const";
interface IClaimRightsProps {
  value?: IAssetItemClaimRight[];
  id?: number[]
  onChange?: (data: IAssetItemClaimRight[]) => void;
  isEdit: boolean
  status?: number
  submitedlist?: boolean
  modeChange?: boolean
  lpssubmit?: boolean
}

export const ClaimRights: React.FC<IClaimRightsProps> = ({
  value,
  onChange,
  id,
  isEdit,
  submitedlist,
  status = 0,
  modeChange = undefined,
  lpssubmit = false
}) => {
  const [submited, setSubmited] = useState<boolean>(false);
  const popupRef = useRef<IPopupRef>(null);
  const [selectedClaimRight, setSelectedClaimRight] =
    useState<IAssetItemClaimRight | null>(null);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const handleEdit = (row: any, index: number) => {


    const type = row?.rightDebtorPersonTypeId ?? 1;
    const Thh = row?.rightDebtorIndividual?.nationalityId ?? 220;

    const nextRow = {
      ...row,
      contractTypeId: IsDuo ? 2 : row?.contractTypeId,
      rightDebtorPersonTypeId: type,
      rightDebtorIndividual: {
        ...row?.rightDebtorIndividual,
        nationalityId: Thh
      }
    };


    setSelectedClaimRight(nextRow);
    setEditIndex(index);

    const typeId = row?.rightDebtorPersonTypeId;
    setSelectedType(typeId === 2 ? "นิติบุคคล" : "บุคคลธรรมดา");
    popupRef.current?.openPopup();
  };
  const [showForm, setShowForm] = useState(false);
  const { showLoading, hideLoading } = useLoading();
  const handleGetData = () => {
    showLoading("claim");
    if (id && id.length > 0) {
      id.forEach((itemId) => {
        RequestFormService.getRegistrationCreate(5)
          .then((res) => {
            setNationalityDropDown(res.countryClass);
            setjuristicDropDown(res.juristic);
            setContractTypeDropDown(res.contracts);
            setClaimSpecificDebtorropDown(res.claimspecificDebtor);
            setPrefixDropDown(res.prefixs);
            setIdentificationDocumentTypeMasterDropDown(res.identificationDocumentType)
            hideLoading("claim");
          })
          .catch(() => { });
        hideLoading("claim");
      });
    }

    // ClaimRightsService.getDropDownContractType().then((res) => {
    //   setContractTypeDropDown(res);
    // });

    // ClaimRightsService.getDropDownClaimSpecificDebtor().then((res) => {
    //   setClaimSpecificDebtorropDown(res);
    // });

  };

  useEffect(() => {
    handleGetData();

  }, []);

  useEffect(() => {
    setShowForm(!!selectedClaimRight?.letterOfConsent);
  }, [selectedClaimRight?.letterOfConsent]);

  useEffect(() => {
    if (IsDuo) {
      handleChange("contractTypeId", 2); // 2 = ไม่เจาะจง
    }
  }, [id?.includes(4)]);

  // useEffect(() => {
  //   if (!IsOther) {
  //     handleChange("claimSpecificDebtorOtherValue", "");
  //   }
  // }, [selectedClaimRight?.claimSpecificDebtorId === 9]);

  // useEffect(() => {
  //   if (!Isju) {
  //     handleChange(["rightDebtorJuristic", "juristicTypeOtherValue"], "");
  //   }
  // }, [selectedClaimRight?.rightDebtorJuristic?.juristicTypeId === 10]);

  // useEffect(() => {
  //   if (!Is) {
  //     handleChange(["rightDebtorIndividual", "identificationDocument", "identificationDocumentTypeOtherValue"], "");
  //   }
  // }, [selectedClaimRight?.rightDebtorIndividual?.identificationDocument?.identificationDocumentTypeId === 2]);


  const handleChange = (path: string | string[], value: any) => {

    setSelectedClaimRight((prev) => {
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

  const [contractTypeDropDown, setContractTypeDropDown] = useState<
    IContractTypeMaster[]
  >([]);

  const [nationalityDropDown, setNationalityDropDown] = useState<
    ICountryMaster[]
  >([]);

  const [claimSpecificDebtorDropDown, setClaimSpecificDebtorropDown] = useState<
    IClaimSpecificDebtorMaster[]
  >([]);

  const [IdentificationDocumentTypeMasterDropDown, setIdentificationDocumentTypeMasterDropDown] = useState<
    IIdentificationDocumentType[]
  >([]);

  const [juristicDropDown, setjuristicDropDown] = useState<
    IJuristicType[]
  >([]);

  const [prefixDropDown, setPrefixDropDown] = useState<
    IPrefixMaster[]
  >([]);

  const [selectedType, setSelectedType] = useState<string>("บุคคลธรรมดา");

  const handleSave = () => {
    setSubmited(true)

    if (
      !selectedClaimRight?.guaranteeBahtAmount ||
      !selectedClaimRight?.contractDate ||
      !selectedClaimRight?.claimRightAssetQuantity ||
      !selectedClaimRight?.assetBahtAmount ||
      !selectedClaimRight?.contractTypeId ||
      (
        selectedClaimRight?.contractTypeId === 2 &&
        !selectedClaimRight?.nonSpecificDebtorDetail
      ) ||
      (
        selectedClaimRight?.claimSpecificDebtorId === 9 &&
        !selectedClaimRight?.claimSpecificDebtorOtherValue
      )
    ) {
      return
    }

    if (selectedClaimRight?.contractTypeId !== 2) {

      if (
        selectedClaimRight?.rightDebtorPersonTypeId === 1 &&
        (
          !selectedClaimRight?.rightDebtorIndividual?.nationalityId ||
          !selectedClaimRight?.rightDebtorIndividual?.firstNameEn ||
          !selectedClaimRight?.rightDebtorIndividual?.lastNameEn ||
          !selectedClaimRight?.rightDebtorIndividual?.firstNameTh ||
          !selectedClaimRight?.rightDebtorIndividual?.lastNameTh ||
          (
            selectedClaimRight?.rightDebtorIndividual?.nationalityId !== 220 &&
            !selectedClaimRight?.rightDebtorIndividual?.identificationDocument?.identificationDocumentTypeId
          ) ||
          (
            selectedClaimRight?.rightDebtorIndividual?.nationalityId !== 220 &&
            !selectedClaimRight?.rightDebtorIndividual?.identificationDocument?.value
          ) ||
          (
            selectedClaimRight?.rightDebtorIndividual?.identificationDocument?.identificationDocumentTypeId === 2 &&
            !selectedClaimRight?.rightDebtorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue
          ) ||
          (
            selectedClaimRight?.rightDebtorIndividual?.nationalityId !== 220 &&
            !selectedClaimRight?.rightDebtorIndividual?.identificationDocument?.expiredDate
          ) ||
          !selectedClaimRight?.rightDebtorIndividual?.prefixThId ||
          !selectedClaimRight?.rightDebtorIndividual?.prefixEnId
        )
      ) {
        return;
      }

      else if (
        selectedClaimRight?.rightDebtorPersonTypeId === 2 &&
        (
          !selectedClaimRight?.rightDebtorJuristic?.juristicTypeId ||
          (
            selectedClaimRight?.rightDebtorJuristic?.juristicTypeId === 10 &&
            !selectedClaimRight?.rightDebtorJuristic?.juristicTypeOtherValue
          ) ||
          (
            selectedClaimRight?.rightDebtorJuristic?.juristicTypeId !== 10 &&
            !selectedClaimRight?.rightDebtorJuristic?.registrationNumber
          ) ||
          !selectedClaimRight?.rightDebtorJuristic?.juristicNameTh ||
          !selectedClaimRight?.rightDebtorJuristic?.juristicNameEn
        )
      ) {
        return;
      }

    }



    if (modeChange && (!selectedClaimRight?.changeDetail || selectedClaimRight?.changeDetail.trim() === "")) {
      return;
    }

    if (!selectedClaimRight || editIndex === null || !value) return;

    const newClaimRight = [...value];
    newClaimRight[editIndex] = selectedClaimRight;
    onChange?.(newClaimRight);
    setSubmited(false)
    popupRef.current?.closePopup();
  };

  const iscontractType = selectedClaimRight?.contractTypeId === 2;

  const Is = selectedClaimRight?.rightDebtorIndividual?.identificationDocument?.identificationDocumentTypeId === 2

  const Isju = selectedClaimRight?.rightDebtorJuristic?.juristicTypeId === 10

  const IsDuo = id?.includes(4)

  const IsOther = selectedClaimRight?.claimSpecificDebtorId === 9


  const Th = selectedClaimRight?.rightDebtorIndividual?.nationalityId === 220


  return (
    <>
      <div className="w-full mt-4 px-[25px] ">
        <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-lg p-[25px]">
          <DataTable
            header="หลักทรัพย์ประเภทสิทธิเรียกร้อง"
            data={value ?? []}
            columns={[
              {
                header: "ชนิด/ประเภทเอกสารสิทธิเรียกร้อง", key: "claimSpecificDebtorId"
                , render: (row: IAssetItemClaimRight) => {
                  const type = claimSpecificDebtorDropDown.find(
                    (type) => type.claimSpecificDebtorId === row.claimSpecificDebtorId
                  );
                  return type ? type.dbdClaimSpecificDebtorName : "-";
                }
              },
              {
                header: "ชนิด/ประเภทสิทธิเรียกร้อง แบบเจาะจง/ไม่เจาะจง", key: "contractTypeId"
                , render: (row: IAssetItemClaimRight) => {
                  const type = contractTypeDropDown.find(
                    (type) => type.contractTypeId === row.contractTypeId
                  );
                  return type ? type.dbdContractTypeName : "-";
                }
              },
              { header: "เลขที่สัญญา/เอกสารสิทธิ", key: "contractNumber" },
              {
                header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)",
                key: "guaranteeBahtAmount",
                render: (data) => data.guaranteeBahtAmount != null ? Number(data.guaranteeBahtAmount).toLocaleString("th-TH", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) : "-"
              },
              {
                header: "สถานะการกรอกข้อมูล",
                key: "status",
                render: (data) => {
                  if ((data.guaranteeBahtAmount || 0) == 0 || (data.claimRightAssetQuantity || 0) == 0
                    || (data.contractDate || 0) == 0 || (data.assetBahtAmount || 0) == 0
                    || (data.contractTypeId || 0) == 0) {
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


      <PopupDialog ref={popupRef} header="สิทธิเรียกร้อง">
        <div className="w-full">
          <div className="grid grid-cols-2 gap-4 px-6">
            {IsDuo && (<>
              <BaseForm required label="Collateral Number (สินค้าคงคลัง)" >
                <InputText
                  placeholder="Collateral Number (สินค้าคงคลัง)"
                  value={
                    selectedClaimRight?.cbsCollateralNumber?.toString() ?? undefined
                  }
                  maxLength={51}
                  onChange={(e) =>
                    handleChange("cbsCollateralNumber", Number(e) || 0)
                  }
                  required
                  lpssubmited={lpssubmit}
                  disabled
                />
              </BaseForm>

              <div></div>
            </>
            )}

            {!IsDuo && (<>
              <BaseForm required label="Collateral Number" >
                <InputText
                  placeholder="Collateral Number"
                  value={
                    selectedClaimRight?.cbsCollateralNumber?.toString() ?? undefined
                  }
                  maxLength={51}
                  onChange={(e) =>
                    handleChange("cbsCollateralNumber", Number(e) || 0)
                  }
                  required 
                  lpssubmited={lpssubmit}
                  disabled
                />
              </BaseForm>

              <div></div>
            </>
            )}

            <BaseForm label="ชนิด/ประเภทเอกสารสิทธิเรียกร้อง" required={true}>
              <Dropdown
                data={claimSpecificDebtorDropDown}
                value={selectedClaimRight?.claimSpecificDebtorId ?? undefined}
                // onChange={(val) =>
                //    handleChange("claimSpecificDebtorId", val)
                //   }
                onChange={(val, data) => {
                  const claimSpecific = selectedClaimRight?.claimSpecificDebtorId;

                  const NewClaimSpecific = data ? data.claimSpecificDebtorId : undefined;

                  handleChange("claimSpecificDebtorId", NewClaimSpecific)

                  if (NewClaimSpecific !== claimSpecific) {
                    handleChange("claimSpecificDebtorOtherValue", undefined);
                  }
                }}
                labelKey="dbdClaimSpecificDebtorName"
                valueKey="claimSpecificDebtorId"
                placeholder="ชนิด/ประเภทสิทธิเรียกร้อง"
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <BaseForm
              label="ระบุชนิด/ประเภทเอกสาร สิทธิเรียกร้อง กรณีอื่นๆ" required={IsOther}
            >
              <InputText
                placeholder="ระบุชนิด/ประเภทเอกสาร สิทธิเรียกร้อง กรณีอื่นๆ"
                value={selectedClaimRight?.claimSpecificDebtorOtherValue ?? undefined}
                maxLength={51}
                required={IsOther}
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                onChange={(e) => handleChange("claimSpecificDebtorOtherValue", e)}
                disabled={(!IsOther) || (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <BaseForm label="ชนิด/ประเภทเรียกร้อง แบบเจาะจง/ไม่เจาะจง" required={true}>
              <Dropdown
                data={contractTypeDropDown}
                value={selectedClaimRight?.contractTypeId}
                onChange={(val) => handleChange("contractTypeId", val)}
                labelKey="dbdContractTypeName"
                valueKey="contractTypeId"
                placeholder="ชนิด/ประเภทเรียกร้อง แบบเจาะจง/ไม่เจาะจง"
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(IsDuo) || (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            {iscontractType && (
              <BaseForm label="หมายเหตุชนิด/ประเภทเรียกร้อง แบบไม่เจาะจง" required={true}>
                <InputText
                  value={selectedClaimRight?.nonSpecificDebtorDetail}
                  onChange={(val) => handleChange("nonSpecificDebtorDetail", val)}
                  placeholder="หมายเหตุชนิด/ประเภทเรียกร้อง แบบไม่เจาะจง"
                  required
                  submited={submited || submitedlist}
                  lpssubmited={lpssubmit}
                  disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                />
              </BaseForm>
            )}
            {!iscontractType && (
              <div></div>
            )}

            <BaseForm label="เลขที่สัญญา/เอกสารสิทธิ" >
              <InputText
                placeholder="เลขที่สัญญา/เอกสารสิทธิ"
                value={selectedClaimRight?.contractNumber ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("contractNumber", e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <BaseForm label="ชื่อลูกหนี้แห่งสิทธิ" required={true}>
              <InputText
                placeholder="ชื่อลูกหนี้แห่งสิทธิ"
                value={selectedClaimRight?.debtorOfRightName ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("debtorOfRightName", e)}
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <BaseForm label="วันที่ทำสัญญา/เอกสารสิทธิ" required={true}>
              <DatePicker
                pickerType="date"
                value={selectedClaimRight?.contractDate}
                onChange={(val: Dayjs | null) =>
                  handleChange("contractDate", val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                }
                placeholder="วันที่ทำสัญญา/เอกสารสิทธิ"
                onClear={() => {
                  handleChange("contractDate", undefined);
                }}
                maxDate={dayjs()}
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}

              />
            </BaseForm>

            <BaseForm label="ชื่อสัญญา/เอกสารสิทธิ" required={true}>
              <InputText

                placeholder="ชื่อสัญญา/เอกสารสิทธิ"
                value={selectedClaimRight?.contractName ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("contractName", e)}
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <BaseForm label="จำนวน/ ปริมาณ" required={true}>
              <InputNumberFormat
                placeholder="จำนวน/ ปริมาณ"
                value={selectedClaimRight?.claimRightAssetQuantity ?? 0}
                onChange={(e) => handleChange("claimRightAssetQuantity", Number(e) || 0)}
                required
                maxDecimal={0}
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <div></div>



            {/* <ClaimRightsRadio check={false} /> */}

            {!iscontractType && (<>

              <BaseForm label="ประเภทลูกหนี้แห่งสิทธิ/ลูกหนี้การค้า">
                <div className="flex">
                  <SingleRadio
                    label="บุคคลธรรมดา"
                    value="บุคคลธรรมดา"
                    selectedValue={selectedType}
                    onChange={(e) => {
                      setSelectedType(e.target.value)
                      setSelectedClaimRight((prev) =>
                        prev ? { ...prev, rightDebtorPersonTypeId: 1 } : prev
                      );
                    }}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />

                  <SingleRadio
                    label="นิติบุคคล"
                    value="นิติบุคคล"
                    selectedValue={selectedType}
                    onChange={(e) => {
                      setSelectedType(e.target.value)
                      setSelectedClaimRight((prev) =>
                        prev ? { ...prev, rightDebtorPersonTypeId: 2 } : prev
                      );
                    }}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </div>
              </BaseForm>

              {selectedType === "บุคคลธรรมดา" && <>
                <div></div>
                <BaseForm label="สัญชาติ" required={true}>
                  <Dropdown
                    data={nationalityDropDown}
                    value={selectedClaimRight?.rightDebtorIndividual?.nationalityId ?? undefined}
                    onChange={(val) => handleChange(["rightDebtorIndividual", "nationalityId"], val)}
                    labelKey="nationalityTh"
                    valueKey="countryId"
                    placeholder="เลือกสัญชาติ"
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <div></div>

                <BaseForm label="หลักฐานแสดงตัวตน" required={!Th}>
                  <Dropdown
                    data={IdentificationDocumentTypeMasterDropDown}
                    value={selectedClaimRight?.rightDebtorIndividual?.identificationDocument?.identificationDocumentTypeId ?? undefined}
                    onChange={(val, data) => {
                      const identificationDocumentTypeId = selectedClaimRight?.rightDebtorIndividual?.identificationDocument?.identificationDocumentTypeId;

                      const newIdentificationDocumentTypeId = data ? data.identificationDocumentTypeId : undefined;


                      handleChange(["rightDebtorIndividual", "identificationDocument", "identificationDocumentTypeId"], newIdentificationDocumentTypeId)

                      if (identificationDocumentTypeId !== newIdentificationDocumentTypeId) {
                        handleChange(["rightDebtorIndividual", "identificationDocument", "identificationDocumentTypeOtherValue"], "")
                      }
                    }}
                    labelKey="identificationDocumentTypeTh"
                    valueKey="identificationDocumentTypeId"
                    placeholder="หลักฐานแสดงตัวตน"
                    required={!Th}
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>


                <BaseForm label="หลักฐานแสดงตัวตน กรณีอื่น" required={Is}>
                  <InputText
                    placeholder="หลักฐานแสดงตัวตน กรณีอื่น"
                    value={selectedClaimRight?.rightDebtorIndividual?.identificationDocument?.identificationDocumentTypeOtherValue ?? undefined}
                    maxLength={51}
                    required={Is}
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    onChange={(e) => handleChange(["rightDebtorIndividual", "identificationDocument", "identificationDocumentTypeOtherValue"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)) || !Is}
                  />
                </BaseForm>


                <BaseForm label="เลขที่หลักฐานแสดงตัวตน" required={!Th}>
                  <InputText
                    placeholder="เลขที่หลักฐานแสดงตัวตน"
                    value={selectedClaimRight?.rightDebtorIndividual?.identificationDocument?.value ?? undefined}
                    maxLength={51}
                    required={!Th}
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    onChange={(e) => handleChange(["rightDebtorIndividual", "identificationDocument", "value"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="วันที่หมดอายุหลักฐานแสดงตัวตน" required={!Th}>
                  <DatePicker
                    pickerType="date"
                    value={selectedClaimRight?.rightDebtorIndividual?.identificationDocument?.expiredDate ?? ""}
                    onChange={(val: Dayjs | null) =>
                      handleChange(["rightDebtorIndividual", "identificationDocument", "expiredDate"], val?.format("YYYY-MM-DDTHH:mm:ssZ") ?? "")
                    }
                    onClear={() => {
                      handleChange(["rightDebtorIndividual", "identificationDocument", "expiredDate"], undefined);
                    }}
                    required={!Th}
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    placeholder="วันที่หมดอายุหลักฐานแสดงตัวตน"
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="คำนำหน้าชื่อ" required={true}>
                  <Dropdown
                    data={prefixDropDown}
                    value={selectedClaimRight?.rightDebtorIndividual?.prefixThId ?? undefined}
                    onChange={(val) => handleChange(["rightDebtorIndividual", "prefixThId"], val)}
                    labelKey="dbdPrefixNameTh"
                    valueKey="prefixId"
                    placeholder="คำนำหน้าชื่อ"
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <div></div>

                <BaseForm label="ชื่อ" required={true}>
                  <InputText
                    placeholder="ชื่อ"
                    value={selectedClaimRight?.rightDebtorIndividual?.firstNameTh ?? undefined}
                    maxLength={51}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    onChange={(e) => handleChange(["rightDebtorIndividual", "firstNameTh"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="นามสกุล" required={true}>
                  <InputText
                    placeholder="นามสกุล"
                    value={selectedClaimRight?.rightDebtorIndividual?.lastNameTh ?? undefined}
                    maxLength={51}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    onChange={(e) => handleChange(["rightDebtorIndividual", "lastNameTh"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="คำนำหน้าชื่อ (ภาษาอังกฤษ)" required={true}>
                  <Dropdown
                    data={prefixDropDown}
                    value={selectedClaimRight?.rightDebtorIndividual?.prefixEnId ?? undefined}
                    onChange={(val) => handleChange(["rightDebtorIndividual", "prefixEnId"], val)}
                    labelKey="dbdPrefixNameEn"
                    valueKey="prefixId"
                    placeholder="คำนำหน้าชื่อ (ภาษาอังกฤษ)"
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <div></div>

                <BaseForm label="ชื่อ (ภาษาอังกฤษ)" required={true}>
                  <InputText
                    placeholder="ชื่อ (ภาษาอังกฤษ)"
                    value={selectedClaimRight?.rightDebtorIndividual?.firstNameEn ?? undefined}
                    maxLength={51}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    onChange={(e) => handleChange(["rightDebtorIndividual", "firstNameEn"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="นามสกุล (ภาษาอังกฤษ)" required={true}>
                  <InputText
                    placeholder="นามสกุล (ภาษาอังกฤษ)"
                    value={selectedClaimRight?.rightDebtorIndividual?.lastNameEn ?? undefined}
                    maxLength={51}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    onChange={(e) => handleChange(["rightDebtorIndividual", "lastNameEn"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ประเภทบัญชีเงินฝาก" >
                  <InputText
                    placeholder="ประเภทบัญชีเงินฝาก"
                    value={selectedClaimRight?.claimAccountType ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange("claimAccountType", e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="เลขที่บัญชีเงินฝาก" >
                  <InputText
                    placeholder="เลขที่บัญชีเงินฝาก"
                    value={selectedClaimRight?.claimAccountNumber ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange("claimAccountNumber", e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>
              </>}

              {selectedType === "นิติบุคคล" && <>
                <div></div>
                <BaseForm label="ประเภทนิติบุคคล" required={true}>
                  <Dropdown
                    data={juristicDropDown}
                    value={selectedClaimRight?.rightDebtorJuristic?.juristicTypeId ?? undefined}
                    onChange={(val, data) => {
                      const juristicTypeId = selectedClaimRight?.rightDebtorJuristic?.juristicTypeId;

                      const newJuristicTypeId = data ? data.juristicTypeId : undefined;

                      handleChange(["rightDebtorJuristic", "juristicTypeId"], newJuristicTypeId)

                      if (juristicTypeId !== newJuristicTypeId) {

                        handleChange(["rightDebtorJuristic", "juristicTypeOtherValue"], "")
                      }
                    }}
                    labelKey="dbdJuristicTypeName"
                    valueKey="juristicTypeId"
                    placeholder="ประเภทนิติบุคคล"
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ประเภทนิติบุคคล กรณีอื่นๆ" required={Isju}>
                  <InputText
                    placeholder="ประเภทนิติบุคคล กรณีอื่นๆ"
                    value={selectedClaimRight?.rightDebtorJuristic?.juristicTypeOtherValue ?? undefined}
                    maxLength={51}
                    required={Isju}
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    onChange={(e) => handleChange(["rightDebtorJuristic", "juristicTypeOtherValue"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)) || !Isju}
                  />
                </BaseForm>

                <BaseForm label="เลขทะเบียนนิติบุคคล" required={!Isju}>
                  <InputText
                    placeholder="เลขทะเบียนนิติบุคคล"
                    value={selectedClaimRight?.rightDebtorJuristic?.registrationNumber ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange(["rightDebtorJuristic", "registrationNumber"], e)}
                    required={!Isju}
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ชื่อนิติบุคคล" required={true}>
                  <InputText
                    placeholder="ชื่อนิติบุคคล"
                    value={selectedClaimRight?.rightDebtorJuristic?.juristicNameTh ?? undefined}
                    maxLength={51}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    onChange={(e) => handleChange(["rightDebtorJuristic", "juristicNameTh"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="ชื่อนิติบุคคล (ภาษาอังกฤษ)" required={true}>
                  <InputText
                    placeholder="ชื่อนิติบุคคล (ภาษาอังกฤษ)"
                    value={selectedClaimRight?.rightDebtorJuristic?.juristicNameEn ?? undefined}
                    maxLength={51}
                    required
                    submited={submited || submitedlist}
                    lpssubmited={lpssubmit}
                    onChange={(e) => handleChange(["rightDebtorJuristic", "juristicNameEn"], e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <div></div>

                <BaseForm label="ประเภทบัญชีเงินฝาก" >
                  <InputText
                    placeholder="ประเภทบัญชีเงินฝาก"
                    value={selectedClaimRight?.claimAccountType ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange("claimAccountType", e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>

                <BaseForm label="เลขที่บัญชีเงินฝาก" >
                  <InputText
                    placeholder="เลขที่บัญชีเงินฝาก"
                    value={selectedClaimRight?.claimAccountNumber ?? undefined}
                    maxLength={51}
                    onChange={(e) => handleChange("claimAccountNumber", e)}
                    disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                  />
                </BaseForm>
              </>}

            </>)}

            <BaseForm label="มูลค่าทรัพย์สิน (บาท)" required={true}>
              <InputNumberFormat
                placeholder="มูลค่าทรัพย์สิน (บาท)"
                value={
                  selectedClaimRight?.assetBahtAmount
                }
                onChange={(e) =>
                  handleChange("assetBahtAmount", Number(e) || 0)
                }
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)) || id?.includes(4)}
              />
            </BaseForm>

            <BaseForm label="มูลค่าทรัพย์สิน (ตัวอักษร)" required={true}>
              <InputText placeholder="มูลค่าทรัพย์สิน (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(selectedClaimRight?.assetBahtAmount ?? 0)}
                disabled />
            </BaseForm>

            <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (บาท)" required={true}>
              <InputNumberFormat
                placeholder="จำนวนเงินที่เป็นหลักประกัน (บาท)"
                value={
                  selectedClaimRight?.guaranteeBahtAmount ??
                  undefined
                }
                onChange={(e) =>
                  handleChange("guaranteeBahtAmount", Number(e) || 0)
                }
                required
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)) || id?.includes(4)}
              />
            </BaseForm>

            <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (ตัวอักษร)" required={true}>
              <InputText placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
                value={CurrencyTextService.numberToThaiText(selectedClaimRight?.guaranteeBahtAmount ?? 0)}
                disabled />
            </BaseForm>

          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 px-6">
          <div className="col-span-2">
            <DataTable
              header="ข้อมูลผู้ให้หลักประกัน"
              data={selectedClaimRight?.collacteralOwnerInfos ?? []}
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

        <div className="flex gap-4">
          <div className="mt-5 ml-6">
            <label>หนังสือยินยอมของผู้อนุญาติให้ใช้สิทธิ</label>
          </div>

          {!showForm && !((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))) && (
            <div className="w-[120px] h-[40px] mt-3">
              <Button
                text="หนังสือยินยอม"
                outline
                onClick={() => setShowForm(true)}
              />
            </div>
          )}
          {showForm && !((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))) && (
            <>
              <div className="w-[43px] h-[34px] mt-3">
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

        {showForm && (
          <>
            <div className="grid grid-cols-2 gap-4 px-6">
              <BaseForm label="ชื่อหน่วยงาน">
                <InputText
                  placeholder="ชื่อหน่วยงาน"
                  value={selectedClaimRight?.letterOfConsent?.organizationName ?? undefined}
                  onChange={(e) => handleChange(["letterOfConsent", "organizationName"], e)}
                  disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                />
              </BaseForm>



              <BaseForm label="ชื่อหนังสือ">
                <InputText
                  placeholder="ชื่อหนังสือ"
                  value={selectedClaimRight?.letterOfConsent?.documentName ?? undefined}
                  onChange={(e) => handleChange(["letterOfConsent", "documentName"], e)}
                  disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                />
              </BaseForm>



              <BaseForm label="เลขที่หนังสือ">
                <InputText
                  placeholder="เลขที่หนังสือ"
                  value={selectedClaimRight?.letterOfConsent?.documentNumber ?? undefined}
                  onChange={(e) => handleChange(["letterOfConsent", "documentNumber"], e)}
                  disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                />
              </BaseForm>



              <BaseForm label="วันที่หนังสือ">
                <DatePicker
                  pickerType="date"
                  placeholder="วันที่หนังสือ"
                  value={selectedClaimRight?.letterOfConsent?.documentDate ?? undefined}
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
                  value={selectedClaimRight?.letterOfConsent?.remark ?? undefined}
                  onChange={(e) => handleChange(["letterOfConsent", "remark"], e)}
                  disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                />
              </BaseForm>
            </div>
          </>)}


        {modeChange && (
          <div className="grid gap-4 px-6 mt-4">
            <div className="w-[calc(100%-8px)] ">
              <BaseForm label="รายละเอียดรายการแก้ไขสัญญาหลักประกันทางธุรกิจ" required={true}>
                <InputTextArea
                  value={selectedClaimRight?.changeDetail}
                  onChange={(e) => handleChange("changeDetail", e)}
                  placeholder="รายละเอียดรายการแก้ไขรายละเอียดหลักประกัน"
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>
          </div>
        )}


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
  );
};
