import { useEffect, useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { LeaseholdForm } from "../dataform/leaseholdform";
import { IAssetItemRentalRight } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import { IDistrictMaster, IProvinceMaster, IRentalAssetTypeMaster, ISubDistrictMaster } from "../../../../model/master/masterdata.model";
import { useToast } from "../../../../component/ui/toastnotify.component";
import { useLoading } from "../../../../component/ui/loading.component";
import RequestFormService from "../../../../service/requestform.service";
import BaseForm from "../../../../component/ui/baseform.component";
import InputText from "../../../../component/ui/inputtext.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import MasterService from "../../../../service/master.service";
import DatePicker from "../../../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";
import AddressService from "../../../../service/address.service";
import { ConsentForm } from "../dataform/consentform";

interface ILeaseholdProps {
  value?: IAssetItemRentalRight[];
  onChange?: (data: IAssetItemRentalRight[]) => void;
}

const mockData = [
  {
    id: 1,
    inventoryName: "สิทธิการเช่า1",
    inventoryNo: "6692885225",
    policyValue: "1,000,000.00",
    usedAsCollateral: "1,000,000.00",
  },
];

export const Leasehold: React.FC<ILeaseholdProps> = ({ value, onChange }) => {

  const [showForm, setShowForm] = useState(false);

  const popupRef = useRef<IPopupRef>(null);

  const [selectedLeasehold, setSelectedLeasehold] =
    useState<IAssetItemRentalRight | null>(null);

  const [editIndex, setEditIndex] = useState<number | null>(null);


  const { success, error } = useToast();

  const { showLoading, hideLoading } = useLoading();

  const columns = [
    { header: "ชื่อสิทธิการเช่า", key: "inventoryName" },
    { header: "เลขทะเบียนสิทธิการเช่า", key: "inventoryNo" },
    { header: "มูลค่าหลักประกัน (บาท)", key: "policyValue" },
    { header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)", key: "usedAsCollateral" },
    {
      header: "สถานะการกรอกข้อมูล",
      key: "status",
      render: () => <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>,
    },
  ];
  const handleEdit = (row: any, index: number) => {
    setSelectedLeasehold(value?.[index] ?? null);
    setEditIndex(index);
    popupRef.current?.openPopup();
  };

  const handleGetData = () => {
    showLoading();
    RequestFormService.getRegistrationCreate()
      .then((res) => {
        setProvinceDropDown(res.provinces);
        setDistrictTypeDropDown(res.districts);
        setSubDistrictDropDown(res.subDistricts);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error });
        hideLoading();
      });
    MasterService.getRentalAssetTypeMaster().then((res) => {
      setRentalAssetTypeMasterDropDown(res);
    });
  };

  useEffect(() => {
    handleGetData();

  }, []);
  const handleChange = (path: string | string[], value: any) => {
    setSelectedLeasehold((prev) => {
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
    if (!selectedLeasehold || editIndex === null || !value) return;
    const newLeasehold = [...value];
    newLeasehold[editIndex] = selectedLeasehold;

    onChange?.(newLeasehold);

    console.log("test: ", newLeasehold);
    popupRef.current?.closePopup();
  };

  const [provinceDropDown, setProvinceDropDown] = useState<IProvinceMaster[]>(
    []
  );

  const [districtDropDown, setDistrictTypeDropDown] = useState<
    IDistrictMaster[]
  >([]);

  const [subDistrictDropDown, setSubDistrictDropDown] = useState<
    ISubDistrictMaster[]
  >([]);

  const [rentalAssetTypeMasterDropDown, setRentalAssetTypeMasterDropDown] = useState<
    IRentalAssetTypeMaster[]
  >([]
  );

  const isDepositOther = selectedLeasehold?.rentalAssetTypeId === 6;


  const thNum = ["ศูนย์", "หนึ่ง", "สอง", "สาม", "สี่", "ห้า", "หก", "เจ็ด", "แปด", "เก้า"];
  const thUnit = ["", "สิบ", "ร้อย", "พัน", "หมื่น", "แสน"];

  function convertUnderMillion(num: number): string {
    let str = "";
    const digits = num.toString().split("").reverse();
    for (let i = 0; i < digits.length; i++) {
      const n = parseInt(digits[i]);
      if (n !== 0) {
        if (i === 1 && n === 1) str = "สิบ" + str;
        else if (i === 1 && n === 2) str = "ยี่สิบ" + str;
        else if (i === 0 && n === 1 && digits.length > 1) str = "เอ็ด" + str;
        else str = thNum[n] + thUnit[i] + str;
      }
    }
    return str;
  }

  function numberToThaiText(num: number): string {
    if (!num) return "ศูนย์บาท";

    let result = "";
    let unitCount = 0;

    while (num > 0) {
      const block = num % 1000000; // แบ่งเป็น block ละล้าน
      if (block > 0) {
        const text = convertUnderMillion(block);
        if (unitCount === 0) result = text + result;
        else result = text + "ล้าน".repeat(unitCount) + result;
      }
      num = Math.floor(num / 1000000);
      unitCount++;
    }

    return result + "บาท";
  }
  return (
    <>
      <div className="w-full mt-4">
        <DataTable
          header="หลักทรัพย์ประเภทสิทธิการเช่า"
          data={value ?? []}
          columns={columns}
          showNo
          showAction
          showEdit
          editFunction={handleEdit}
          showPagging={false}
        />
      </div>

      <PopupDialog ref={popupRef} header="สิทธิการเช่า">

        <div className="w-full">
          <div className="flex gap-4 mx-8 flex-wrap">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ขนิด/ประเภทสิทธิการเช่า" required>
                <InputText
                  placeholder="ขนิด/ประเภทสิทธิการเช่า"
                  value={selectedLeasehold?.rentalType?.dbdRentalTypeName ?? undefined}
                  maxLength={51}
                  onChange={(e) =>
                    handleChange(["rentalType", "dbdRentalTypeName"], e)
                  }
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]"></div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ขนิด/ประเภททรัพย์การเช่า" required>
                {/* <Dropdown
                  data={rentalAssetTypeMasterDropDown}
                  value={selectedLeasehold?.rentalAssetTypeId ?? undefined}
                  onChange={(e) => handleChange("rentalAssetTypeId", e)}
                  labelKey="dbdRentalAssetTypeName"
                  valueKey="rentalAssetTypeId"
                  placeholder="ขนิด/ประเภททรัพย์การเช่า"
                /> */}
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="กรณีอื่นๆให้ระบุประเภททรัพย์" required>
                <InputText
                  placeholder="กรณีอื่นๆให้ระบุประเภททรัพย์"
                  value={selectedLeasehold?.rentalAssetTypeOtherDetail ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("rentalAssetTypeOtherDetail", e)}
                  disabled={!isDepositOther}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ประเภทเลขที่สัญญาเช่า" required>
                {/* <Dropdown
                  data={jointNameDropDown}
                  value={formData.rentalContractNumberType ?? undefined}
                  onChange={(val) => handleChange("rentalContractNumberType", val)}
                  labelKey="label"
                  valueKey="value"
                  placeholder="ประเภทเลขที่สัญญาเช่า"
                /> */}
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="เลขที่สัญญาเช่า" required>
                <InputText
                  placeholder="เลขที่สัญญาเช่า"
                  value={selectedLeasehold?.contractNumber ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("contractNumber", e)}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="วันที่ทำสัญญาเช่า" required>
                <DatePicker
                  pickerType="date"
                  value={selectedLeasehold?.contractDate}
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
                  {/* <Dropdown
                    data={jointNameDropDown}
                    value={formData.isRegisteredWithLandOffice ?? undefined}
                    onChange={(val) => handleChange("isRegisteredWithLandOffice", val)}
                    labelKey="label"
                    valueKey="value"
                    placeholder="การจดทะเบียนและสำนักงานที่ดิน"
                  /> */}
                </BaseForm>
              </div>
            ) : (
              <div className="w-[calc(50%-8px)]"></div>
            )}

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ปริมาณ" required>
                <InputText
                  placeholder="ปริมาณ"
                  value={selectedLeasehold?.rentalUnitQuantity?.toString() ?? ""}
                  maxLength={51}
                  onChange={(e) => handleChange("rentalUnitQuantity", e)}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ขนาดพื้นที่ (ไร่)" required>
                <InputText
                  placeholder="ขนาดพื้นที่ (ไร่)"
                  value={selectedLeasehold?.rentalAssetSize ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("rentalAssetSize", e)}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="อายุสัญญาเช่า" required>
                <InputText
                  placeholder="อายุสัญญาเช่า"
                  value={selectedLeasehold?.contractPeriod?.toString() ?? ""}
                  maxLength={51}
                  onChange={(e) => handleChange("contractPeriod", e)}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]"></div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่า (บาท)" required>
                <InputText
                  placeholder="มูลค่า (บาท)"
                  value={selectedLeasehold?.assetBahtAmount?.toString() ?? ""}
                  onChange={(val) => handleChange("assetBahtAmount", val)}
                  maxLength={51}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่า (ตัวอักษร)" required>
                <InputText
                  placeholder="มูลค่า (ตัวอักษร)"
                  value={numberToThaiText(selectedLeasehold?.assetBahtAmount ?? 0)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (บาท)" required>
                <InputText
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
                  value={selectedLeasehold?.guaranteeBahtAmount?.toString() ?? ""}
                  maxLength={51}
                  onChange={(e) => handleChange("guaranteeBahtAmount", e)}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (ตัวอักษร)" required>
                <InputText
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
                  value={
                    numberToThaiText(selectedLeasehold?.guaranteeBahtAmount ?? 0)
                  }
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="วันที่ตำแหน่ง" required>
                {/* <DatePicker
                  pickerType="date"
                  value={selectedLeasehold?.le.documentDate}
                  onChange={(val: Dayjs | null) =>
                    handleChange("documentDate", val?.format("YYYY-MM-DD") ?? "")
                  }
                  placeholder="วันที่ตำแหน่ง"
                  onClear={() => {
                    handleChange("documentDate", undefined);
                  }}
                /> */}
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่อธนาคาร" required>
                {/* <InputText
                  placeholder="ชื่อธนาคาร"
                  value={selectedLeasehold?.organizationName ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("organizationName", e)}
                /> */}
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="เลขที่">
                <InputText
                  placeholder="เลขที่"
                  value={selectedLeasehold?.address?.addressNumber ?? undefined}
                  maxLength={51}
                  onChange={(val) =>
                    handleChange(["address", "addressNumber"], val)
                  }
                />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="หมู่ที่">
                <InputText
                  placeholder="หมู่ที่"
                  value={selectedLeasehold?.address?.moo ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange(["address", "moo"], e)}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm required label="จังหวัด">
                <Dropdown
                  data={provinceDropDown}
                  value={
                    selectedLeasehold?.address?.provinceId ??
                    undefined
                  }
                  onChange={(val, data) => {
                    if (data) {
                      handleChange(
                        ["address", "provinceId"],
                        data.provinceId
                      );
                      if (
                        data.provinceId !==
                        selectedLeasehold?.address?.provinceId
                      ) {
                        handleChange(
                          ["address", "districtId"],
                          undefined
                        );
                        setDistrictTypeDropDown([]);
                      }
                    } else {
                      handleChange(
                        ["address", "provinceId"],
                        undefined
                      );
                      handleChange(
                        ["address", "districtId"],
                        undefined
                      );
                      setDistrictTypeDropDown([]);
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
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm required label="อำเภอ/เขต">
                <Dropdown
                  data={districtDropDown}
                  value={
                    selectedLeasehold?.address?.districtId ??
                    undefined
                  }
                  onChange={(val) =>
                    handleChange(
                      ["address", "districtId"],
                      val
                    )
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
                      !selectedLeasehold?.address?.provinceId
                    ) {
                      setDistrictTypeDropDown([]);
                      setSubDistrictDropDown([]);
                    } else {
                      AddressService.getDistrictMasterByProvinceId(
                        selectedLeasehold?.address?.provinceId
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
                  value={
                    selectedLeasehold?.address?.subDistrictId ??
                    undefined
                  }
                  onChange={(val) =>
                    handleChange(
                      ["address", "subDistrictId"],
                      val
                    )
                  }
                  labelKey="dbdSubDistrictName"
                  valueKey="subDistrictId"
                  placeholder="เลือกตำบล/แขวง"
                  onClear={() =>
                    handleChange(
                      ["address", "subDistrictId"],
                      undefined
                    )
                  }
                  onOpen={() => {
                    if (
                      !selectedLeasehold?.address?.districtId
                    ) {
                      setSubDistrictDropDown([]);
                    } else {
                      AddressService.getSubDistrictByDistrictId(
                        selectedLeasehold?.address?.districtId
                      )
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
