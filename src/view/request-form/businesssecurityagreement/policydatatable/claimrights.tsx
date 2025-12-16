import { useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { ClaimRightsForm } from "../dataform/allclaimrightsform/claimrightsform";
import { IAssetItemClaimRight } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import { IClaimSpecificDebtorMaster } from "../../../../model/master/masterdata.model";
import BaseForm from "../../../../component/ui/baseform.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import InputText from "../../../../component/ui/inputtext.component";
import DatePicker from "../../../../component/ui/datepicker.component";
import { ClaimRightsRadio } from "../dataform/allclaimrightsform/claimrightradio";
import { Dayjs } from "dayjs";
import { ConsentForm } from "../dataform/consentform";
import InputTextArea from "../../../../component/ui/inputtextarea.component";
interface IClaimRightsProps {
  value?: IAssetItemClaimRight[];
  onChange?: (data: IAssetItemClaimRight[]) => void;
}

export const ClaimRights: React.FC<IClaimRightsProps> = ({
  value,
  onChange,
}) => {
  const popupRef = useRef<IPopupRef>(null);
  const [selectedClaimRight, setSelectedClaimRight] =
    useState<IAssetItemClaimRight | null>(null);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const handleEdit = (row: any, index: number) => {
    setSelectedClaimRight(row);
    setEditIndex(index);
    popupRef.current?.openPopup();
  };
  const [showForm, setShowForm] = useState(false);

  const handleChange = <K extends keyof IAssetItemClaimRight>(
    key: K,
    value: IAssetItemClaimRight[K]
  ) => {
    setSelectedClaimRight((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const handleSave = () => {
    if (!selectedClaimRight || editIndex === null || !value) return;

    const newClaimRight = [...value];
    newClaimRight[editIndex] = selectedClaimRight;

    onChange?.(newClaimRight);

    console.log("test: ", newClaimRight);
    popupRef.current?.closePopup();
  };

  return (
    <>
      <div className="w-full mt-4">
        <DataTable
          header="หลักทรัพย์ประเภทสิทธิเรียกร้อง"
          data={value ?? []}
          columns={[
            { header: "ชนิด/ประเภทเอกสารสิทธิเรียกร้อง", key: "contractName" },
            {
              header: "ชนิด/ประเภทสิทธิเรียกร้อง แบบเจาะจง/ไม่เจาะจง",
              key: "snapDbdClaimSpecificDebtorCode",
            },
            { header: "เลขที่สัญญา/เอกสารสิทธิ", key: "contractNumber" },
            {
              header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)",
              key: "guaranteeBahtAmount",
            },
            {
              header: "สถานะการกรอกข้อมูล",
              key: "status",
              render: () => (
                <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>
              ),
            },
          ]}
          showNo
          showAction
          showEdit
          editFunction={handleEdit}
          showPagging={false}
        />
      </div>

      <PopupDialog ref={popupRef} header="สิทธิเรียกร้อง">
        <div className="w-full">
          <div className="grid grid-cols-2 gap-4 px-6">
            <BaseForm label="Collateral Number (สินค้าคงคลัง)" required>
              <InputText
                placeholder="Collateral Number (สินค้าคงคลัง)"
                value={
                  selectedClaimRight?.collateralOwnerId?.toString() ?? undefined
                }
                maxLength={51}
                onChange={(e) =>
                  handleChange("collateralOwnerId", Number(e) || 0)
                }
                disabled
              />
            </BaseForm>

            <div></div>
            <BaseForm label="ขนิด/ประเภทเอกสารสิทธิเรียกร้อง" required>
              <Dropdown
                data={[]}
                value={""}
                onChange={(val) => {}}
                labelKey="label"
                valueKey="value"
                placeholder="ขนิด/ประเภทสิทธิเรียกร้อง"
              />
            </BaseForm>

            <BaseForm
              label="ระบุขนิด/ประเภทเอกสารสิทธิเรียกร้อง กรณีอื่นๆ"
              required
            >
              <InputText
                placeholder="ระบุขนิด/ประเภทเอกสารสิทธิเรียกร้อง กรณีอื่นๆ"
                value={selectedClaimRight?.contractTypeOtherDetail ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("contractTypeOtherDetail", e)}
                disabled
              />
            </BaseForm>

            <BaseForm label="ขนิด/ประเภทเรียกร้อง แบบเจาะจง/ไม่เจาะจง" required>
              <Dropdown
                data={[]}
                value={""}
                onChange={(val) => {}}
                labelKey="label"
                valueKey="value"
                placeholder="ขนิด/ประเภทเรียกร้อง แบบเจาะจง/ไม่เจาะจง"
              />
            </BaseForm>

            <div></div>

            <BaseForm label="เลขที่สัญญา/เอกสารสิทธิ" required>
              <InputText
                placeholder="เลขที่สัญญา/เอกสารสิทธิ"
                value={selectedClaimRight?.contractNumber ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("contractNumber", e)}
              />
            </BaseForm>

            <BaseForm label="ชื่่อลูกหนี้แห่งสิทธิ" required>
              <InputText
                placeholder="ชื่่อลูกหนี้แห่งสิทธิ"
                value={""}
                maxLength={51}
                onChange={(e) => {}}
              />
            </BaseForm>

            <BaseForm label="วันที่ทำสัญญา/เอกสารสิทธิ" required>
              <DatePicker
                pickerType="date"
                value={selectedClaimRight?.contractDate}
                onChange={(val: Dayjs | null) =>
                  handleChange("contractDate", val?.format("YYYY-MM-DD") ?? "")
                }
                placeholder="วันที่ทำสัญญา/เอกสารสิทธิ"
                onClear={() => {
                  handleChange("contractDate", undefined);
                }}
              />
            </BaseForm>

            <BaseForm label="ชื่่อสัญญา/เอกสารสิทธิ" required>
              <InputText
                placeholder="ชื่่อสัญญา/เอกสารสิทธิ"
                value={""}
                maxLength={51}
                onChange={(e) => {}}
              />
            </BaseForm>

            <BaseForm label="จำนวน/ ปริมาณ" required>
              <InputText
                placeholder="ปริมาณ"
                value={selectedClaimRight?.clainRightAssetQuantity ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("clainRightAssetQuantity", e)}
              />
            </BaseForm>

            <div></div>

            <BaseForm label="มูลค่าทรัพย์สิน (บาท)" required>
              <InputText
                placeholder="มูลค่าทรัพย์สิน (บาท)"
                value={
                  selectedClaimRight?.assetBahtAmount?.toString() ?? undefined
                }
                maxLength={51}
                onChange={(e) =>
                  handleChange("assetBahtAmount", Number(e) || 0)
                }
              />
            </BaseForm>

            <BaseForm label="มูลค่าทรัพย์สิน (ตัวอักษร)" required>
              <InputText placeholder="มูลค่าทรัพย์สิน (ตัวอักษร)" disabled />
            </BaseForm>

            <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (บาท)" required>
              <InputText
                placeholder="จำนวนเงินที่เป็นหลักประกัน (บาท)"
                value={
                  selectedClaimRight?.guaranteeBahtAmount?.toString() ??
                  undefined
                }
                maxLength={51}
                onChange={(e) =>
                  handleChange("guaranteeBahtAmount", Number(e) || 0)
                }
              />
            </BaseForm>

            <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (ตัวอักษร)" required>
              <InputText placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน" disabled />
            </BaseForm>

            <ClaimRightsRadio check={false} />
          </div>
        </div>
            <div className="flex gap-4">
              <div className="mt-2.5 ml-6">
                <label>หนังสือยินยอมของผู้อนุญาติให้ใช้สิทธิ</label>
              </div>

              {!showForm && (
                <div className="w-[120px] h-[40px]">
                  <Button
                    text="หนังสือยินยอม"
                    outline
                    onClick={() => setShowForm(true)}
                  />
                </div>
              )}
              {showForm && (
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

            {showForm && (
              <>
                <div className="grid grid-cols-2 gap-4 px-6">
                  <BaseForm label="ชื่อหน่วยงาน">
                    <InputText placeholder="ชื่อหน่วยงาน" />
                  </BaseForm>

                  <BaseForm label="ชื่อหนังสือ">
                    <InputText placeholder="ชื่อหนังสือ" />
                  </BaseForm>

                  <BaseForm label="เลขที่หนังสือ">
                    <InputText placeholder="เลขที่หนังสือ" />
                  </BaseForm>

                  <BaseForm label="วันที่หนังสือ">
                    <DatePicker pickerType="date" />
                  </BaseForm>
                </div>
                <div className="px-6">
                  <BaseForm label="รายละเอียดอื่น">
                    <InputTextArea placeholder="รายละเอียดอื่น" />
                  </BaseForm>
                </div>
              </>
            )}

        {/* ปุ่มด้านล่าง */}
        <div className="flex mt-6 space-x-4 mx-8 mb-4">
          <div className="ml-auto flex space-x-4">
            <Button
              text="ยกเลิก"
              bgColor={`${COLORS.BLACK[500]}`}
              textColor="white"
              className="p-[12px] text-[16px]"
              onClick={() => {
                popupRef.current?.closePopup();
              }}
            />
            <Button
              text="บันทึก"
              className="p-[12px] text-[16px]  min-w-[100px]"
              onClick={handleSave}
            />
          </div>
        </div>
      </PopupDialog>
    </>
  );
};
