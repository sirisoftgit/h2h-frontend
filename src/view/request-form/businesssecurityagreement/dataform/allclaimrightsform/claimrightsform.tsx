import { useEffect, useState } from "react";
import BaseForm from "../../../../../component/ui/baseform.component";
import InputText from "../../../../../component/ui/inputtext.component";
import Dropdown from "../../../../../component/ui/dropdown.component";
import {
  IDistrictMaster,
  IProvinceMaster,
  ISubDistrictMaster,
} from "../../../../../model/master/masterdata.model";
import RequestFormService from "../../../../../service/requestform.service";
import AddressService from "../../../../../service/address.service";
import { useToast } from "../../../../../component/ui/toastnotify.component";
import DatePicker from "../../../../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";
import { Button } from "../../../../../component/ui/button.component";
import { ConsentForm } from "../consentform";
import SingleRadio from "../../../../../component/ui/radiobutton.component";
import { IndividualForm } from "./individualform";
import { JuristicForm } from "./juristicform";

interface IFormData {
  dbdContractTypeName: string;
  contractTypeOtherDetail: string;
  dbdClaimSpecificDebtorCode: string;
  dbdDebtorrName: string;
  contractNumber: string;
  contractDate: string;
  dbdDocumentRights: string;
  claimRightAssetQuatity: string;
  assetBahtAmount: string;
  guaranteeBahtAmount: string;
  guaranteeBahtAmountletter: string;

  houseNumber: string;
  village: string;
  provinceId: number;
  districtId: number;
  subDistrictId: number;
  postalCode: string;
}
interface IErrorMessage {
  dbdContractTypeName?: string;
  contractTypeOtherDetail?: string;
  dbdClaimSpecificDebtorCode?: string;
  dbdDebtorrName?: string;
  contractNumber?: string;
  contractDate?: string;
  dbdDocumentRights?: string;
  claimRightAssetQuatity?: string;
  assetBahtAmount?: string;
  guaranteeBahtAmount?: string;
  guaranteeBahtAmountletter?: string;

  houseNumber?: string;
  village?: string;
  provinceId?: string;
  districtId?: string;
  subDistrictId?: string;
  postalCode?: string;
}
interface IMockType {
  value: string;
  label: string;
}
interface Props {
  onChange?: (data: any) => void;
}
export const ClaimRightsForm: React.FC<Props> = ({ onChange }) => {
  const [depositTypeDropDown, setDepositTypeDropDown] = useState<IMockType[]>([
    { value: "001", label: "บัญชีออมทรัพย์" },
    { value: "002", label: "บัญชีเงินฝากประจำ" },
    { value: "003", label: "อื่นๆ" },
  ]);
  const [jointNameDropDown, setJointNameDropDown] = useState<IMockType[]>([
    { value: "001", label: "ชิ้น" },
    { value: "002", label: "อัน" },
    { value: "003", label: "ชุด" },
  ]);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState<IFormData>({
    dbdContractTypeName: "",
    contractTypeOtherDetail: "",
    dbdClaimSpecificDebtorCode: "",
    dbdDebtorrName: "",
    contractNumber: "",
    contractDate: "",
    dbdDocumentRights: "",
    claimRightAssetQuatity: "",
    assetBahtAmount: "",
    guaranteeBahtAmount: "",
    guaranteeBahtAmountletter: "",

    houseNumber: "",
    village: "",
    provinceId: 0,
    districtId: 0,
    subDistrictId: 0,
    postalCode: "",
  });
  const [selectedType, setSelectedType] = useState("บุคคลธรรมดา");
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  useEffect(() => {
    onChange?.(formData);
  }, [formData]);

  return (
    <div className="w-full">
      <div className="flex gap-4 mx-8 flex-wrap">
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ขนิด/ประเภทสิทธิเรียกร้อง" required>
            <Dropdown
              data={depositTypeDropDown}
              value={formData.dbdContractTypeName ?? undefined}
              onChange={(val) => handleChange("dbdContractTypeName", val)}
              labelKey="label"
              valueKey="value"
              placeholder="ขนิด/ประเภทสิทธิเรียกร้อง"
            />
          </BaseForm>
        </div>
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ขนิด/ประเภทเอกสารสิทธิเรียกร้อง กรณีอื่นๆ" required>
            <InputText
              placeholder="ขนิด/ประเภทเอกสารสิทธิเรียกร้อง กรณีอื่นๆ"
              value={formData.contractTypeOtherDetail ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("contractTypeOtherDetail", e)}
              disabled
            />
          </BaseForm>
        </div>
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ขนิด/ประเภทเรียกร้อง แบบเจาะจง/ไม่เจาะจง" required>
            <Dropdown
              data={depositTypeDropDown}
              value={formData.dbdClaimSpecificDebtorCode ?? undefined}
              onChange={(val) =>
                handleChange("dbdClaimSpecificDebtorCode", val)
              }
              labelKey="label"
              valueKey="value"
              placeholder="ขนิด/ประเภทเรียกร้อง แบบเจาะจง/ไม่เจาะจง"
            />
          </BaseForm>
        </div>
        <div className="w-[calc(50%-8px)]"></div>
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="เลขที่สัญญา/เอกสารสิทธิ" required>
            <InputText
              placeholder="เลขที่สัญญา/เอกสารสิทธิ"
              value={formData.contractNumber ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("contractNumber", e)}
            />
          </BaseForm>
        </div>
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ชื่่อลูกหนี้แห่งสิทธิ" required>
            <InputText
              placeholder="ชื่่อลูกหนี้แห่งสิทธิ"
              value={formData.dbdDebtorrName ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("dbdDebtorrName", e)}
            />
          </BaseForm>
        </div>
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="วันที่ทำสัญญาเช่า" required>
            <DatePicker
              pickerType="date"
              value={formData.contractDate}
              onChange={(val: Dayjs | null) =>
                handleChange("contractDate", val?.format("YYYY-MM-DD") ?? "")
              }
              placeholder="วันที่ทำสัญญาเช่า"
              onClear={() => {
                handleChange("contractDate", undefined);
              }}
            />
          </BaseForm>
        </div>
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ชื่่อสัญญา/เอกสารสิทธิ" required>
            <Dropdown
              data={jointNameDropDown}
              value={formData.dbdDocumentRights ?? undefined}
              onChange={(val) => handleChange("dbdDocumentRights", val)}
              labelKey="label"
              valueKey="value"
              placeholder="ชื่่อสัญญา/เอกสารสิทธิ"
            />
          </BaseForm>
        </div>
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="จำนวน/ ปริมาณ" required>
            <InputText
              placeholder="ปริมาณ"
              value={formData.claimRightAssetQuatity ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("claimRightAssetQuatity", e)}
            />
          </BaseForm>
        </div>
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="มูลค่าทรัพย์สิน (บาท)" required>
            <InputText
              placeholder="มูลค่าทรัพย์สิน (บาท)"
              value={formData.assetBahtAmount ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("assetBahtAmount", e)}
              disabled
            />
          </BaseForm>
        </div>
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (บาท)" required>
            <InputText
              placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
              value={formData.guaranteeBahtAmount ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("guaranteeBahtAmount", e)}
              disabled
            />
          </BaseForm>
        </div>
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (ตัวอักษร)" required>
            <InputText
              placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
              value={formData.guaranteeBahtAmountletter ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("guaranteeBahtAmountletter", e)}
              disabled
            />
          </BaseForm>
        </div>
        <div className="w-[calc(100%-8px)]">
          <BaseForm label="ประเภทลูกหนี้แห่งสิทธิ/ลูกหนี้การค้า">
            <div className="flex">
              <SingleRadio
                label="บุคคลธรรมดา"
                value="บุคคลธรรมดา"
                selectedValue={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              />

              <SingleRadio
                label="นิติบุคคล"
                value="นิติบุคคล"
                selectedValue={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              />
            </div>
          </BaseForm>
        </div>
        {selectedType === "บุคคลธรรมดา" && (
          <>
            <IndividualForm />
          </>
        )}

        {selectedType === "นิติบุคคล" && (
          <>
            <JuristicForm />
          </>
        )}
        <div className="w-[calc(50%-8px)] flex items-center gap-2">
          <label>หนังสือยินยอมของผู้อนุญาติให้ใช้สิทธิ</label>
          <div>
            <div>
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
          </div>
        </div>
        <div className="w-[calc(50%-8px)]"></div>
        {showForm && <ConsentForm />}
      </div>
    </div>
  );
};
