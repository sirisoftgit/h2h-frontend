import { useEffect, useState } from "react";
import BaseForm from "../../../../component/ui/baseform.component";
import InputText from "../../../../component/ui/inputtext.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import {
  IDistrictMaster,
  IProvinceMaster,
  ISubDistrictMaster,
} from "../../../../model/master/masterdata.model";
import RequestFormService from "../../../../service/requestform.service";
import AddressService from "../../../../service/address.service";
import { useToast } from "../../../../component/ui/toastnotify.component";
import DatePicker from "../../../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";
import { Button } from "../../../../component/ui/button.component";
import { ConsentForm } from "./consentform";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";

interface IFormData {
  dbdRentalTypeName: string;
  dbdRentalAssetTypeName: string;
  rentalAssetTypeOtherDetail: string;
  rentalContractNumberType: string;
  contractNumber: string;
  contractDate: string;
  isRegisteredWithLandOffice: string;
  rentalUnitQuatity: string;
  rentalAssetSize: string;
  contractPeriod: string;
  assetBahtAmount: string;
  guaranteeBahtAmount: number;
  amount: string,
  documentDate: string;
  organizationName: string;

  houseNumber: string;
  village: string;
  provinceId: number;
  districtId: number;
  subDistrictId: number;
  postalCode: string;
}
interface IErrorMessage {
  dbdRentalTypeName?: string;
  dbdRentalAssetTypeName?: string;
  rentalAssetTypeOtherDetail?: string;
  rentalContractNumberType?: string;
  contractNumber?: string;
  contractDate?: string;
  isRegisteredWithLandOffice?: string;
  rentalUnitQuatity?: string;
  rentalAssetSize?: string;
  contractPeriod?: string;
  assetBahtAmount?: string;
  guaranteeBahtAmount?: string;
  amount?: string,
  documentDate?: string;
  organizationName?: string;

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
export const LeaseholdForm: React.FC<Props> = ({ onChange }) => {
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

  const { success, error } = useToast();
  const [provinceDropDown, setProvinceDropDown] = useState<IProvinceMaster[]>(
    []
  );

  const [districtDropDown, setDistrictTypeDropDown] = useState<
    IDistrictMaster[]
  >([]);

  const [subDistrictDropDown, setSubDistrictDropDown] = useState<
    ISubDistrictMaster[]
  >([]);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState<IFormData>({
    dbdRentalTypeName: "",
    dbdRentalAssetTypeName: "",
    rentalAssetTypeOtherDetail: "",
    rentalContractNumberType: "",
    contractNumber: "",
    contractDate: "",
    isRegisteredWithLandOffice: "",
    rentalUnitQuatity: "",
    rentalAssetSize: "",
    contractPeriod: "",
    assetBahtAmount: "",
    guaranteeBahtAmount: 0,
    amount: "",
    documentDate: "",
    organizationName: "",

    houseNumber: "",
    village: "",
    provinceId: 0,
    districtId: 0,
    subDistrictId: 0,
    postalCode: "",
  });

  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  useEffect(() => {
    handleGetData();
    onChange?.(formData);
  }, [formData]);

  const handleGetData = () => {
    // RequestFormService.getRegistrationCreate()
    //   .then((res) => {
    //     console.log("Branch: ", res);
    //     setProvinceDropDown(res.provinces);
    //     setDistrictTypeDropDown(res.districts);
    //     setSubDistrictDropDown(res.subDistricts);
    //   })
    //   .catch(() => {});
  };

  const isDepositOther = formData.dbdRentalAssetTypeName === "003";
  
  return (
    <div className="w-full">
      <div className="flex gap-4 mx-8 flex-wrap">
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ขนิด/ประเภทสิทธิการเช่า" required>
            <InputText
              placeholder="ขนิด/ประเภทสิทธิการเช่า"
              value={formData.dbdRentalTypeName ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("dbdRentalTypeName", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]"></div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ขนิด/ประเภททรัพย์การเช่า" required>
            <Dropdown
              data={depositTypeDropDown}
              value={formData.dbdRentalAssetTypeName ?? undefined}
              onChange={(val) => handleChange("dbdRentalAssetTypeName", val)}
              labelKey="label"
              valueKey="value"
              placeholder="ขนิด/ประเภททรัพย์การเช่า"
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="กรณีอื่นๆให้ระบุประเภททรัพย์" required>
            <InputText
              placeholder="กรณีอื่นๆให้ระบุประเภททรัพย์"
              value={formData.rentalAssetTypeOtherDetail ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("rentalAssetTypeOtherDetail", e)}
              disabled={!isDepositOther}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ประเภทเลขที่สัญญาเช่า" required>
            <Dropdown
              data={jointNameDropDown}
              value={formData.rentalContractNumberType ?? undefined}
              onChange={(val) => handleChange("rentalContractNumberType", val)}
              labelKey="label"
              valueKey="value"
              placeholder="ประเภทเลขที่สัญญาเช่า"
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="เลขที่สัญญาเช่า" required>
            <InputText
              placeholder="เลขที่สัญญาเช่า"
              value={formData.contractNumber ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("contractNumber", e)}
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

        {!isDepositOther ? (
          <div className="w-[calc(50%-8px)]">
            <BaseForm label="การจดทะเบียนและสำนักงานที่ดิน" required>
              <Dropdown
                data={jointNameDropDown}
                value={formData.isRegisteredWithLandOffice ?? undefined}
                onChange={(val) => handleChange("isRegisteredWithLandOffice", val)}
                labelKey="label"
                valueKey="value"
                placeholder="การจดทะเบียนและสำนักงานที่ดิน"
              />
            </BaseForm>
          </div>
        ) : (
          <div className="w-[calc(50%-8px)]"></div>
        )}

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ปริมาณ" required>
            <InputText
              placeholder="ปริมาณ"
              value={formData.rentalUnitQuatity ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("rentalUnitQuatity", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ขนาดพื้นที่ (ไร่)" required>
            <InputText
              placeholder="ขนาดพื้นที่ (ไร่)"
              value={formData.rentalAssetSize ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("rentalAssetSize", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="อายุสัญญาเช่า" required>
            <InputText
              placeholder="อายุสัญญาเช่า"
              value={formData.contractPeriod ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("contractPeriod", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="มูลค่า (บาท)" required>
            <Dropdown
              data={jointNameDropDown}
              value={formData.assetBahtAmount ?? undefined}
              onChange={(val) => handleChange("assetBahtAmount", val)}
              labelKey="label"
              valueKey="value"
              placeholder="มูลค่า (บาท)"
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required>
                <InputNumberFormat
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                  value={formData?.guaranteeBahtAmount}
                  onChange={(val) =>
                    handleChange("guaranteeBahtAmount", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
                <InputText
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(formData?.guaranteeBahtAmount ?? 0)}
                disabled
                />
              </BaseForm>
            </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="วันที่ตำแหน่ง" required>
            <DatePicker
              pickerType="date"
              value={formData.documentDate}
              onChange={(val: Dayjs | null) =>
                handleChange("documentDate", val?.format("YYYY-MM-DD") ?? "")
              }
              placeholder="วันที่ตำแหน่ง"
              onClear={() => {
                handleChange("documentDate", undefined);
              }}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ชื่อธนาคาร" required>
            <InputText
              placeholder="ชื่อธนาคาร"
              value={formData.organizationName ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("organizationName", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="เลขที่">
            <InputText
              placeholder="เลขที่"
              value={formData.houseNumber ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("houseNumber", e)}
            />
          </BaseForm>
        </div>
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="หมู่ที่">
            <InputText
              placeholder="หมู่ที่"
              value={formData.village ?? undefined}
              maxLength={3}
              onChange={(e) => handleChange("village", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm required label="จังหวัด">
            <Dropdown
              data={provinceDropDown}
              value={formData.provinceId ?? undefined}
              onChange={(val, data) => {
                if (data) {
                  handleChange("provinceId", data.provinceId);
                  if (data.provinceId !== formData.provinceId) {
                    handleChange("districtId", undefined);
                    setDistrictTypeDropDown([]);
                  }
                } else {
                  handleChange("provinceId", undefined);
                  handleChange("districtId", undefined);
                  setDistrictTypeDropDown([]);
                }
              }}
              labelKey="dbdProvinceName"
              valueKey="provinceId"
              placeholder="เลือกจังหวัด"
              onClear={() => {
                handleChange("provinceId", undefined);
                handleChange("districtId", undefined);
                handleChange("subDistrictId", undefined);
              }}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm required label="อำเภอ/เขต">
            <Dropdown
              data={districtDropDown}
              value={formData.districtId ?? undefined}
              onChange={(val) => handleChange("districtId", val)}
              labelKey="dbdDistrictName"
              valueKey="districtId"
              placeholder="เลือกอำเภอ/เขต"
              onClear={() => {
                handleChange("districtId", undefined);
                handleChange("subDistrictId", undefined);
              }}
              onOpen={() => {
                if (!formData.provinceId) {
                  setDistrictTypeDropDown([]);
                  setSubDistrictDropDown([]);
                } else {
                  AddressService.getDistrictMasterByProvinceId(
                    formData.provinceId
                  )
                    .then((res) => {
                      setDistrictTypeDropDown(res.district);
                    })
                    .catch((err) => {
                      error({ title: err.error });
                    });
                }
              }}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm required label="ตำบล/แขวง">
            <Dropdown
              data={subDistrictDropDown}
              value={formData.subDistrictId ?? undefined}
              onChange={(val, data) => {
                if (data) {
                  handleChange("subDistrictId", data.subDistrictId);
                } else {
                  handleChange("subDistrictId", undefined);
                }
              }}
              labelKey="dbdSubDistrictName"
              valueKey="subDistrictId"
              placeholder="เลือกตำบล/แขวง"
              onClear={() => handleChange("subDistrictId", undefined)}
              onOpen={() => {
                if (!formData.districtId) {
                  setSubDistrictDropDown([]);
                } else {
                  AddressService.getSubDistrictByDistrictId(formData.districtId)
                    .then((res) => {
                      setSubDistrictDropDown(res.subDistricts);
                    })
                    .catch((err) => {
                      error({ title: err.error });
                    });
                }
              }}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]"></div>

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
