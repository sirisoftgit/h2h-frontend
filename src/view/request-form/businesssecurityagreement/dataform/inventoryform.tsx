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
import CurrencyTextService from "../../../../service/currencytext.service";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";

interface IFormData {
  depositType: string;
  depositNumber: string;
  jointName: string;
  depositBranch: string;
  collateralValue: number;
  collateralAmount: number;

  houseNumber: string;
  village: string;
  provinceId: number;
  districtId: number;
  subDistrictId: number;
  postalCode: string;
}
interface IErrorMessage {
  depositType?: string;
  depositNumber?: string;
  jointName?: string;
  depositBranch?: string;
  collateralValue?: string;
  collateralAmount?: string;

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
export const InventoryForm: React.FC<Props> = ({ onChange }) => {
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

  const [formData, setFormData] = useState<IFormData>({
    depositType: "",
    depositNumber: "",
    jointName: "",
    depositBranch: "",
    collateralValue: 0,
    collateralAmount: 0,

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

  return (
    <div className="w-full">
      <div className="flex gap-4 mx-8 flex-wrap">
        <div className="w-[calc(50%-8px)]">
          <BaseForm label="รายละเอียดชนิด/ประเภท" required>
            <InputText
              placeholder="รายละเอียดชนิด/ประเภท"
              value={formData.depositNumber ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("depositNumber", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]"></div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ชนิด/ประเภท" required>
            <Dropdown
              data={depositTypeDropDown}
              value={formData.depositType ?? undefined}
              onChange={(val) => handleChange("depositType", val)}
              labelKey="label"
              valueKey="value"
              placeholder="ชนิด/ประเภท"
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="จำนวน/ปริมาณ" required>
            <InputText
              placeholder="จำนวน/ปริมาณ"
              value={formData.depositNumber ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("depositNumber", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="ขั้น/เกรด" required>
            <Dropdown
              data={jointNameDropDown}
              value={formData.jointName ?? undefined}
              onChange={(val) => handleChange("jointName", val)}
              labelKey="label"
              valueKey="value"
              placeholder="ขั้น/เกรด"
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="จำนวน/ปริมาณ" required>
            <InputText
              placeholder="จำนวน/ปริมาณ"
              value={formData.depositBranch ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("depositBranch", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="หน่วยนับ" required>
            <Dropdown
              data={jointNameDropDown}
              value={formData.jointName ?? undefined}
              onChange={(val) => handleChange("jointName", val)}
              labelKey="label"
              valueKey="value"
              placeholder="หน่วยนับ"
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="มูลค่าวัตถุดิบ/สินค้าคงคลัง (บาท)" required>
            <InputNumberFormat
              placeholder="มูลค่าวัตถุดิบ/สินค้าคงคลัง (บาท)"
              value={formData?.collateralValue}
              onChange={(e) => handleChange("collateralValue", e)}
            />
          </BaseForm>
        </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าวัตถุดิบ/สินค้าคงคลัง (ตัวอักษร)" required>
                <InputText
                  placeholder="มูลค่าวัตถุดิบ/สินค้าคงคลัง (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(formData?.collateralValue ?? 0)}
                disabled
                />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าหลักประกัน (บาท)" required>
                <InputNumberFormat
                  placeholder="มูลค่าหลักประกัน"
                  value={formData?.collateralValue}
                  onChange={(val) =>
                    handleChange("collateralValue", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)" required>
                <InputText
                  placeholder="มูลค่าหลักประกัน (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(formData?.collateralValue ?? 0)}
                disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required>
                <InputNumberFormat
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                  value={formData?.collateralAmount}
                  onChange={(val) =>
                    handleChange("collateralAmount", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
                <InputText
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(formData?.collateralAmount ?? 0)}
                disabled
                />
              </BaseForm>
            </div>

        <div className="w-[calc(50%-8px)]">
          <BaseForm label="มูลค่าวัตถุดิบ/สินค้าคงคลังรวมทั้งหมด" required>
            <InputText
              placeholder="มูลค่าวัตถุดิบ/สินค้าคงคลังรวมทั้งหมด"
              value={formData.depositBranch ?? undefined}
              maxLength={51}
              onChange={(e) => handleChange("depositBranch", e)}
            />
          </BaseForm>
        </div>

        <div className="w-[calc(50%-8px)]"></div>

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

        <div className="w-[calc(50%-8px)]">
          <BaseForm required label="รหัสไปรษณีย์">
            <InputText
              placeholder="รหัสไปรษณีย์"
              value={formData.postalCode ?? undefined}
              onChange={(e) => handleChange("postalCode", e)}
            />
          </BaseForm>
        </div>
      </div>
    </div>
  );
};
