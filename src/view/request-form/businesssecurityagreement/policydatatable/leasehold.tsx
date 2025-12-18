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
import InputTextArea from "../../../../component/ui/inputtextarea.component";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";

interface ILeaseholdProps {
  value?: IAssetItemRentalRight[];
  onChange?: (data: IAssetItemRentalRight[]) => void;
}

// const mockData = [
//   {
//     id: 1,
//     inventoryName: "สิทธิการเช่า1",
//     inventoryNo: "6692885225",
//     policyValue: "1,000,000.00",
//     usedAsCollateral: "1,000,000.00",
//   },
// ];

export const Leasehold: React.FC<ILeaseholdProps> = ({ value, onChange }) => {

  const [submited, setSubmited] = useState<boolean>(false);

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
    // MasterService.getRentalAssetTypeMaster().then((res) => {
    //   setRentalAssetTypeMasterDropDown(res);
    // });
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
    setSubmited(true)

    if (!selectedLeasehold?.guaranteeBahtAmount || !selectedLeasehold?.rentalType?.dbdRentalTypeName
      || !selectedLeasehold?.contractNumber || !selectedLeasehold?.contractDate
      || !selectedLeasehold?.rentalUnitQuantity || !selectedLeasehold?.contractPeriod
      || !selectedLeasehold?.assetBahtAmount || !selectedLeasehold?.address?.addressNumber
      || !selectedLeasehold?.address?.provinceId || !selectedLeasehold?.address?.districtId
      || !selectedLeasehold?.address?.subDistrictId) {
      return
    }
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
      const n = Number(digits[i]);
      if (n === 0) continue;

      if (i === 1 && n === 1) str = "สิบ" + str;
      else if (i === 1 && n === 2) str = "ยี่สิบ" + str;
      else if (i === 0 && n === 1 && digits.length > 1) str = "เอ็ด" + str;
      else str = thNum[n] + thUnit[i] + str;
    }
    return str;
  }

  function numberToThaiText(num: number): string {
    if (!num) return "ศูนย์บาทถ้วน";

    let n = Math.floor(Math.abs(num));
    let result = "";
    let unitCount = 0;

    while (n > 0) {
      const block = n % 1_000_000;
      if (block > 0) {
        const text = convertUnderMillion(block);
        if (unitCount === 0) result = text + result;
        else result = text + "ล้าน".repeat(unitCount) + result;
      }
      n = Math.floor(n / 1_000_000);
      unitCount++;
    }

    // ✅ เงื่อนไขที่คุณต้องการ: ถ้าลงท้ายด้วย 1 ให้เป็น "เอ็ด" ตลอด
    if (Math.floor(Math.abs(num)) % 10 === 1 && result.endsWith("หนึ่ง")) {
      result = result.slice(0, -"หนึ่ง".length) + "เอ็ด";
    }

    return result + "บาทถ้วน";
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


      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3">
      <BaseForm required label="มูลค่าหลักประกันรวม (บาท)">
          <div className="w-full">
            <InputNumberFormat
             value={(value?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0)}
              disabled
            />
          </div>
        </BaseForm>
        <BaseForm required label="มูลค่าหลักประกันรวม (ตัวอักษร)">
          <div className="w-full">
            <InputText
                value={CurrencyTextService.numberToThaiText((value?.reduce((acc, cur) => acc + (cur.assetBahtAmount ?? 0), 0) ?? 0))}
              disabled
            />
          </div>
        </BaseForm>
        </div>
      <PopupDialog ref={popupRef} header="สิทธิการเช่า">

        <div className="w-full">
          <div className="grid grid-cols-2 gap-4 px-6">

            <BaseForm label="ขนิด/ประเภทสิทธิการเช่า" required={true}>
              <InputText
                placeholder="ขนิด/ประเภทสิทธิการเช่า"
                value={selectedLeasehold?.rentalType?.dbdRentalTypeName ?? undefined}
                maxLength={51}
                onChange={(e) =>
                  handleChange(["rentalType", "dbdRentalTypeName"], e)
                }
                required
                submited={submited}
              />
            </BaseForm>


            <div ></div>


            <BaseForm label="ขนิด/ประเภททรัพย์การเช่า" required={true}>
              <Dropdown
                data={[]}
                // value={selectedLeasehold?.rentalAssetTypeId ?? undefined}
                onChange={(e) => handleChange("rentalAssetTypeId", e)}
                labelKey="dbdRentalAssetTypeName"
                valueKey="rentalAssetTypeId"
                placeholder="ขนิด/ประเภททรัพย์การเช่า"
                required
                submited={submited}
              />
            </BaseForm>



            <BaseForm label="ชนิด/ประเภททรัพย์การเช่าอื่นๆ" required>
              <InputText
                placeholder="ประเภททรัพย์การเช่าอื่นๆ"
                value={selectedLeasehold?.rentalAssetTypeOtherDetail ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("rentalAssetTypeOtherDetail", e)}
                disabled={!isDepositOther}

              />
            </BaseForm>



            <BaseForm label="ประเภทเลขที่สัญญาเช่า" required={true}>
              <Dropdown
                data={[]}
                // value={formData.rentalContractNumberType ?? undefined}
                onChange={(val) => handleChange("rentalContractNumberType", val)}
                labelKey="label"
                valueKey="value"
                placeholder="ประเภทเลขที่สัญญาเช่า"
                required
                submited={submited}
              />
            </BaseForm>



            <BaseForm label="เลขที่สัญญาเช่า" required={true}>
              <InputText
                placeholder="เลขที่สัญญาเช่า"
                value={selectedLeasehold?.contractNumber ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("contractNumber", e)}
                required
                submited={submited}
              />
            </BaseForm>



            <BaseForm label="วันที่ทำสัญญาเช่า" required={true}>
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
                required
                submited={submited}
              />
            </BaseForm>


            {!isDepositOther ? (

              <BaseForm label="การจดทะเบียนและสำนักงานที่ดิน" required={true}>
                <Dropdown
                  data={[]}
                  // value={formData.isRegisteredWithLandOffice ?? undefined}
                  onChange={(val) => handleChange("isRegisteredWithLandOffice", val)}
                  labelKey="label"
                  valueKey="value"
                  // placeholder="การจดทะเบียนและสำนักงานที่ดิน"
                  required
                  submited={submited}
                />
              </BaseForm>

            ) : (
              <div ></div>
            )}


            <BaseForm label="ปริมาณ (แปลง)" required={true}>
              <InputText
                placeholder="ปริมาณ (แปลง)"
                value={selectedLeasehold?.rentalUnitQuantity?.toString() ?? ""}
                maxLength={51}
                onChange={(e) => handleChange("rentalUnitQuantity", e)}
                required
                submited={submited}
              />
            </BaseForm>


            <BaseForm label="ขนาดพื้นที่ (ไร่)" >
              <InputText
                placeholder="ขนาดพื้นที่ (ไร่)"
                value={selectedLeasehold?.rentalAssetSize ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("rentalAssetSize", e)}
                required
                submited={submited}
              />
            </BaseForm>



            <BaseForm label="อายุสัญญาเช่า" required={true}>
              <InputText
                placeholder="อายุสัญญาเช่า"
                value={selectedLeasehold?.contractPeriod?.toString() ?? ""}
                maxLength={51}
                onChange={(e) => handleChange("contractPeriod", e)}
                required
                submited={submited}
              />
            </BaseForm>


            <div ></div>


            <BaseForm label="มูลค่า (บาท)" required={true}>
              <InputText
                placeholder="มูลค่า (บาท)"
                value={selectedLeasehold?.assetBahtAmount?.toString() ?? ""}
                onChange={(val) => handleChange("assetBahtAmount", val)}
                maxLength={51}
                required
                submited={submited}
              />
            </BaseForm>



            <BaseForm label="มูลค่า (ตัวอักษร)" required>
              <InputText
                placeholder="มูลค่า (ตัวอักษร)"
                value={numberToThaiText(selectedLeasehold?.assetBahtAmount ?? 0)}
                disabled
              />
            </BaseForm>



            <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required={true}>
              <InputText
                placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
                value={selectedLeasehold?.guaranteeBahtAmount?.toString() ?? ""}
                maxLength={51}
                onChange={(e) => handleChange("guaranteeBahtAmount", e)}
                required
                submited={submited}
              />
            </BaseForm>



            <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
              <InputText
                placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
                value={
                  numberToThaiText(selectedLeasehold?.guaranteeBahtAmount ?? 0)
                }
                disabled
              />
            </BaseForm>



            <BaseForm label="วันที่ทำหนังสือยินยอมให้ผู้เช่าที่ราชพัสดุนำสิทธิการเช่าไปผูกพันเงินกู้">
              <DatePicker
                pickerType="date"
              // value={selectedLeasehold?.le.documentDate}
              // onChange={(val: Dayjs | null) =>
              //   handleChange("documentDate", val?.format("YYYY-MM-DD") ?? "")
              // }
              // placeholder="วันที่ตำแหน่ง"
              // onClear={() => {
              //   handleChange("documentDate", undefined);
              // }}

              />
            </BaseForm>



            <BaseForm label="ชื่อธนาคาร" required={true}>
              <InputText
                placeholder="ชื่อธนาคาร"
                // value={selectedLeasehold?.organizationName ?? undefined}
                // maxLength={51}
                // onChange={(e) => handleChange("organizationName", e)}
                required
                submited={submited}
              />
            </BaseForm>



            <BaseForm label="เลขที่" required={true}>
              <InputText
                placeholder="เลขที่"
                value={selectedLeasehold?.address?.addressNumber ?? undefined}
                maxLength={51}
                onChange={(val) =>
                  handleChange(["address", "addressNumber"], val)
                }
                required
                submited={submited}
              />
            </BaseForm>

            <BaseForm label="หมู่ที่">
              <InputText
                placeholder="หมู่ที่"
                value={selectedLeasehold?.address?.moo ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange(["address", "moo"], e)}
              />
            </BaseForm>



            <BaseForm required={true} label="จังหวัด">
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
                required
                submited={submited}
              />
            </BaseForm>

            <BaseForm required={true} label="อำเภอ/เขต">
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
                required
                submited={submited}
              />
            </BaseForm>

            <BaseForm required={true} label="ตำบล/แขวง">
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
                required
                submited={submited}
              />
            </BaseForm>


            <div ></div>


            <div className="col-span-2">
              <DataTable
                header="ข้อมูลผู้ให้หลักประกัน"
                data={selectedLeasehold?.collacteralOwnerInfos ?? []}
         columns={[
                { header: "ประเภทผู้ให้หลักประกัน", key: "", render: (data) => {
                return data.personType?.personTypeTh
              },},
                { header: "ชื่อผู้ให้หลักประกัน", key: "", render: (data) => {
                return data.individualInfo?.firstNameTh + ' ' +data.individualInfo?.lastNameTh
              }, },
                { header: "หมายเลขบัตรประจำตัวประชาชน/เลขขทะเบียนนิติบุคคล", key: "" , render: (data) => {
                return data.individualInfo?.identificationDocumentValue
              },},
                { header: "CIF", key: "" , render: (data) => {
                return data.cifNumber
              },},
              ]}
                showNo
                showAction={false}
                showEdit={false}
                showPagging={false}
              />
            </div>



          </div>
        </div>
        <div className="flex gap-4">
          <div className="mt-5 ml-6">
            <label>หนังสือยินยอมของผู้อนุญาติให้ใช้สิทธิ</label>
          </div>



          {!showForm && (
            <div className="w-[120px] h-[40px] mt-3">
              <Button
                text="หนังสือยินยอม"
                outline
                onClick={() => setShowForm(true)}
              />
            </div>
          )}
          {showForm && (
            <>
              <div className="w-[43px] h-[34px]  mt-3">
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

        {showForm && (<>
          <div className="grid grid-cols-2 gap-4 px-6">
            <BaseForm label="ชื่อหน่วยงาน">
              <InputText
                placeholder="ชื่อหน่วยงาน"
              />
            </BaseForm>



            <BaseForm label="ชื่อหนังสือ">
              <InputText
                placeholder="ชื่อหนังสือ"

              />
            </BaseForm>



            <BaseForm label="เลขที่หนังสือ">
              <InputText
                placeholder="เลขที่หนังสือ"

              />
            </BaseForm>



            <BaseForm label="วันที่หนังสือ">
              <DatePicker
                pickerType="date"

              />
            </BaseForm>


          </div>
          <div className="px-6">
            <BaseForm label="รายละเอียดอื่น">
              <InputTextArea
                placeholder="รายละเอียดอื่น"

              />
            </BaseForm>
          </div>

        </>)}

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
