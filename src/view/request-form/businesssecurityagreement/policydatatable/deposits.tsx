import { useEffect, useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { IAssetItemDepositAccount } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import BaseForm from "../../../../component/ui/baseform.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import InputText from "../../../../component/ui/inputtext.component";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";
import { INPUT_CONTROL } from "../../../../const/requestform.const";
import { IDepositAccountType } from "../../../../model/master/masterdata.model";
import RequestFormService from "../../../../service/requestform.service";
import { useLoading } from "../../../../component/ui/loading.component";
import { useToast } from "../../../../component/ui/toastnotify.component";
import InputTextArea from "../../../../component/ui/inputtextarea.component";


interface IDepositProps {
  value?: IAssetItemDepositAccount[];
  onChange?: (data: IAssetItemDepositAccount[]) => void;
  modeChange?: boolean
  id?: number[]
  isEdit: boolean
  status?: number
  submitedlist?: boolean
  lpssubmit?: boolean
}

export const Deposits: React.FC<IDepositProps> = ({ value, onChange, isEdit, id, submitedlist, status = 0, modeChange = undefined, lpssubmit = false }) => {
  const popupRef = useRef<IPopupRef>(null);
  const [selectedDeposit, setselectedDeposits] =
    useState<IAssetItemDepositAccount | null>(null);

  const [submited, setSubmited] = useState<boolean>(false);

  const [editIndex, setEditIndex] = useState<number | null>(null);

  const { success, error } = useToast();

  const { showLoading, hideLoading } = useLoading();

  const [depositAccountDropDown, setDepositAccountDropDown] = useState<
    IDepositAccountType[]
  >([]);

  const handleGetData = () => {
    showLoading();
    if (id && id.length > 0) {
      id.forEach((itemId) => {
        RequestFormService.getRegistrationCreate(itemId, undefined, undefined, 'provinces')
          .then((res) => {
            setDepositAccountDropDown(res.depositAccountTypes)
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

  const handleEdit = (row: any, index: number) => {
    setselectedDeposits(row);
    setEditIndex(index);
    popupRef.current?.openPopup();
  };



  const handleChange = <K extends keyof IAssetItemDepositAccount>(
    key: K,
    value: IAssetItemDepositAccount[K]
  ) => {
    setselectedDeposits((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const handleSave = () => {
    setSubmited(true)

    if (!selectedDeposit?.guaranteeBahtAmount || !selectedDeposit?.assetBahtAmount || !selectedDeposit?.depositAccountTypeId
    ) {
      return
    }

    if (modeChange && (!selectedDeposit?.changeDetail || selectedDeposit?.changeDetail.trim() === "")) {
      return;
    }

    if (!selectedDeposit || editIndex === null || !value) return;

    const newDeposits = [...value];
    newDeposits[editIndex] = selectedDeposit;

    onChange?.(newDeposits);
    setSubmited(false)
    popupRef.current?.closePopup();
  };

  const depositAccountOptions = (depositAccountDropDown ?? []).map(
    (item: IDepositAccountType) => ({
      ...item,
      dbdAccountTypeName:
        item.dbdAccountTypeMaster?.dbdAccountTypeName ?? "",
    })
  );






  return (
    <>
      <div className="w-full mt-4 px-[25px]">
        <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-[1px_1px_6px_rgba(0,0,0,0.15)] px-[25px]">
          <DataTable
            header="หลักประกันประเภทเงินฝาก"
            data={value ?? []}
            columns={[
              {
                header: "ประเภทของบัญชีเงินฝาก",
                key: "dbdAccountTypeName",
                render: (row) => depositAccountOptions.filter((item) => { return item.depositAccountTypeId == row.depositAccountTypeId })[0]?.dbdAccountTypeName ?? "-"
              },
              { header: "เลขที่บัญชีเงินฝาก", key: "accountNumber" },
              { header: "ชื่อบัญชีเงินฝาก", key: "accountName" },
              {
                header: "มูลค่าหลักประกัน (บาท)", key: "assetBahtAmount", render: (data) =>
                  data.assetBahtAmount != null
                    ? Number(data.assetBahtAmount).toLocaleString("th-TH", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })
                    : "-",
              },

              {
                header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)",
                key: "guaranteeBahtAmount",
                render: (data) =>
                  data.guaranteeBahtAmount != null
                    ? Number(data.guaranteeBahtAmount).toLocaleString("th-TH", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })
                    : "-",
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

      <PopupDialog ref={popupRef} header="บัญชีเงินฝาก">
        <div className="w-full">
          <div className="flex gap-4 mx-8 flex-wrap">

            <div className="w-[calc(50%-8px)]">
              <BaseForm required label="Collateral Number">
                <InputText
                  placeholder="Collateral Number"
                  required
                  lpssubmited={lpssubmit}
                  value={selectedDeposit?.cbsCollateralNumber?.toString() ?? undefined}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]"></div>


            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ประเภทของบัญชีเงินฝาก" required>
                <Dropdown
                  data={depositAccountOptions}
                  placeholder="ประเภทของบัญชีเงินฝาก"
                  value={selectedDeposit?.depositAccountTypeId ?? ""}
                  onChange={() => { }}
                  required
                  lpssubmited={lpssubmit}
                  labelKey="dbdAccountTypeName"
                  valueKey="depositAccountTypeId"
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="เลขที่บัญชีเงินฝาก" required>
                <InputText
                  placeholder="เลขที่บัญชีเงินฝาก"
                  value={selectedDeposit?.accountNumber ?? undefined}
                  maxLength={51}
                  required
                  lpssubmited={lpssubmit}
                  onChange={(e) => handleChange("accountNumber", e)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่อบัญชีเงินฝาก" required>
                <InputText
                  placeholder="ชื่อบัญชีเงินฝาก"
                  value={selectedDeposit?.accountName ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("accountName", e)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="สาขาที่เป็นเจ้าของบัญชีเงินฝาก" required>
                <InputText
                  placeholder="สาขาที่เป็นเจ้าของบัญชีเงินฝาก"
                  value={selectedDeposit?.branchName ?? undefined}
                  maxLength={51}
                  required
                  lpssubmited={lpssubmit}
                  onChange={(e) => handleChange("branchName", e)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าหลักประกัน (บาท)" required={true}>
                <InputNumberFormat
                  placeholder="มูลค่าหลักประกัน"
                  value={selectedDeposit?.assetBahtAmount}
                  onChange={(val) =>
                    handleChange("assetBahtAmount", Number(val) || 0)
                  }
                  required
                  submited={submited || submitedlist}
                  lpssubmited={lpssubmit}
                  disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)" required>
                <InputText
                  placeholder="มูลค่าหลักประกัน (ตัวอักษร)"
                  value={CurrencyTextService.numberToThaiText(selectedDeposit?.assetBahtAmount ?? 0)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required={true}>
                <InputNumberFormat
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                  value={selectedDeposit?.guaranteeBahtAmount}
                  onChange={(val) =>
                    handleChange("guaranteeBahtAmount", Number(val) || 0)
                  }
                  required
                  submited={submited || submitedlist}
                  lpssubmited={lpssubmit}
                  disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
                <InputText
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                  value={CurrencyTextService.numberToThaiText(selectedDeposit?.guaranteeBahtAmount ?? 0)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-full mt-4">
              <DataTable
                header="ข้อมูลผู้ให้หลักประกัน"
                data={selectedDeposit?.collacteralOwnerInfos ?? []}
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
                    value={selectedDeposit?.changeDetail}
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
  );
};
