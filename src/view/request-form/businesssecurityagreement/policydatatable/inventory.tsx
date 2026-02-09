import { useEffect, useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { InventoryForm } from "../dataform/inventoryform";

import { IAssetItemDepositAccount, IAssetItemInventoryGoods } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import BaseForm from "../../../../component/ui/baseform.component";
import InputText from "../../../../component/ui/inputtext.component";
import { IDistrictMaster, IInventoryGoodsTypeMaster, IInventoryGoodsUnitMaster, IProvinceMaster, ISubDistrictMaster } from "../../../../model/master/masterdata.model";
import AddressService from "../../../../service/address.service";
import { useToast } from "../../../../component/ui/toastnotify.component";
import { useLoading } from "../../../../component/ui/loading.component";
import RequestFormService from "../../../../service/requestform.service";
import MasterService from "../../../../service/master.service";
import { render } from "@testing-library/react";
//import { IRegistrationCreate } from "../../../../model/request-form/approvalrequest.model";
import InventoryService from "../../../../service/inventory.service";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import CurrencyTextService from "../../../../service/currencytext.service";
import { INPUT_CONTROL } from "../../../../const/requestform.const";
import InputTextArea from "../../../../component/ui/inputtextarea.component";

// const mockData = [
//   {
//     id: 1,
//     typeDetails: "รายละเอียดหลักประกัน",
//     dbdInventoryGoodsTypeName: "วัตถุดิบ",
//     inventoryGoodsQuality: "เกรดดี",
//     inventoryGoodsQuantity: "1,000,000.00",
//     assetBahtAmount: "1,000,000.00",
//     dbdInventoryGoodsUnitName: "กิโลกรัม",
//     guaranteeBahtAmount: "1,000,000.00",
//   },
// ];

// interface IMockType {
//   value: string;
//   label: string;
// }


interface IInventoryProps {
  value?: IAssetItemInventoryGoods[];
  onChange?: (data: IAssetItemInventoryGoods[]) => void;
  id?: number[]
  isEdit: Boolean
  status?: number
  submitedlist?: boolean
  modeChange?: boolean
}




export const Inventory: React.FC<IInventoryProps> = ({ value, onChange, id, submitedlist, isEdit, status = 0, modeChange }) => {
  const popupRef = useRef<IPopupRef>(null);

  const [submited, setSubmited] = useState<boolean>(false);

  const [selectedInventory, setSelectedInventory] =
    useState<IAssetItemInventoryGoods | null>(null);

  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleEdit = (row: any, index: number) => {
    setSelectedInventory(row);
    setEditIndex(index);
    popupRef.current?.openPopup();
  };

  // const handleChange = <K extends keyof IAssetItemInventoryGoods>(
  //   key: K,
  //   value: IAssetItemInventoryGoods[K]
  // ) => {
  //   setSelectedInventory((prev) => (prev ? { ...prev, [key]: value } : prev));
  // };

  const handleGetData = () => {
    showLoading();
    if (id && id.length > 0) {
      id.forEach((itemId) => {
        RequestFormService.getRegistrationCreate(4, undefined, undefined, 'provinces')
          .then((res) => {
            setProvinceDropDown(res.provinces);
            setDistrictTypeDropDown(res.districts);
            setSubDistrictDropDown(res.subDistricts);
            setInventoryGoodsTypeDropDown(res.inventoryGoodTypes);
            setInventoryGoodsUnitDropDown(res.inventoryGoodUnits);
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
    const provinceId = selectedInventory?.address?.provinceId;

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
  }, [selectedInventory?.address?.provinceId]);

  useEffect(() => {
    const districtId = selectedInventory?.address?.districtId;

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
  }, [selectedInventory?.address?.districtId]);




  const handleChange = (path: string | string[], value: any) => {

    setSelectedInventory((prev) => {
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
    if (!selectedInventory?.guaranteeBahtAmount || !selectedInventory?.assetBahtAmount
      || !selectedInventory?.inventoryGoodsQuantity || !selectedInventory?.address?.addressNumber
      || !selectedInventory?.address?.provinceId || !selectedInventory?.address?.districtId
      || !selectedInventory?.address?.subDistrictId ||
      (
        selectedInventory?.inventoryGoodsTypeId === 189 &&
        !selectedInventory?.inventoryGoodsTypeOtherDetail
      )
    ) {
      return
    }

    if (modeChange && (!selectedInventory?.changeDetail || selectedInventory?.changeDetail.trim() === "")) {
      return;
    }
    if (!selectedInventory || editIndex === null || !value) return;
    const newInventory = [...value];
    newInventory[editIndex] = selectedInventory;

    onChange?.(newInventory);

    popupRef.current?.closePopup();
  };

  // const [depositTypeDropDown, setDepositTypeDropDown] = useState<IMockType[]>([
  //   { value: "001", label: "บัญชีออมทรัพย์" },
  //   { value: "002", label: "บัญชีเงินฝากประจำ" },
  //   { value: "003", label: "อื่นๆ" },
  // ]);

  // const [jointNameDropDown, setJointNameDropDown] = useState<IMockType[]>([
  //   { value: "001", label: "ชิ้น" },
  //   { value: "002", label: "อัน" },
  //   { value: "003", label: "ชุด" },
  // ]);

  const [provinceDropDown, setProvinceDropDown] = useState<IProvinceMaster[]>(
    []
  );

  const [districtDropDown, setDistrictTypeDropDown] = useState<
    IDistrictMaster[]
  >([]);

  const [subDistrictDropDown, setSubDistrictDropDown] = useState<
    ISubDistrictMaster[]
  >([]);

  const [inventoryGoodsTypeDropDown, setInventoryGoodsTypeDropDown] = useState<
    IInventoryGoodsTypeMaster[]
  >([]);

  const [inventoryGoodsUnitDropDown, setInventoryGoodsUnitDropDown] = useState<
    IInventoryGoodsUnitMaster[]
  >([]
  );


  const { success, error } = useToast();

  const { showLoading, hideLoading } = useLoading();



  // const columns = [
  //   { header: "รายละเอียดชนิด/ประเภท", key: "inventoryGoodsTypeDetail" },
  //   {
  //     header: "ชนิด/ประเภท", key: "inventoryGoodsTypeId"
  //     , render: (row: IAssetItemInventoryGoods) => {
  //       const type = inventoryGoodsTypeDropDown.find(
  //         (type) => type.inventoryGoodsTypeId === row.inventoryGoodsTypeId
  //       );
  //       return type ? type.dbdInventoryGoodsTypeName : "-";
  //     }
  //   },
  //   { header: "ชั้น/เกรด", key: "inventoryGoodsQuality" },
  //   { header: "จำนวน/ปริมาณ", key: "inventoryGoodsQuantity" },
  //   {
  //     header: "หน่วยนับ", key: "inventoryGoodsUnitId"
  //     , render: (row: IAssetItemInventoryGoods) => {
  //       const unit = inventoryGoodsUnitDropDown.find(
  //         (unit) => unit.inventoryGoodsUnitId === row.inventoryGoodsUnitId
  //       );
  //       return unit ? unit.dbdInventoryGoodsUnitName : "-";
  //     }
  //   },
  //   { header: "มูลค่าวัตถุดิบ/สินค้าคงคลัง (บาท)", key: "assetBahtAmount" },
  //   { header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)", key: "guaranteeBahtAmount" },
  //   {
  //     header: "สถานะการกรอกข้อมูล",
  //     key: "status",
  //     render: () => <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>,
  //   },
  // ];






  // const tableData =
  //   value?.map((item) => ({
  //     //ขาด รายละเอียดชนิดประเภท
  //     inventoryGoodsTypeId: item.inventoryGoodsTypeId ?? "-",
  //     inventoryGoodsQuality: item.inventoryGoodsQuality ?? "-",
  //     inventoryGoodsQuantity: item.inventoryGoodsQuantity ?? "-",
  //     inventoryGoodsUnitId: item.inventoryGoodsUnitId ?? "-",
  //     assetBahtAmount: item.assetBahtAmount ?? "-",
  //     guaranteeBahtAmount: item.guaranteeBahtAmount ?? "-",
  //   })) ?? [];

  const Is = selectedInventory?.inventoryGoodsTypeId === 189

  return (
    <>
      <div className="w-full mt-4 px-[25px] ">
        <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-lg p-[25px]">
          <DataTable
            header="หลักทรัพย์ประเภทสินค้าคงคลัง"
            data={value ?? []}
            columns={[
              { header: "รายละเอียดชนิด/ประเภท", key: "inventoryGoodsTypeDetail" },
              {
                header: "ชนิด/ประเภท", key: "inventoryGoodsTypeId"
                , render: (row: IAssetItemInventoryGoods) => {
                  const type = inventoryGoodsTypeDropDown.find(
                    (type) => type.inventoryGoodsTypeId === row.inventoryGoodsTypeId
                  );
                  return type ? type.dbdInventoryGoodsTypeName : "-";
                }
              },
              { header: "ชั้น/เกรด", key: "inventoryGoodsQuality" },
              { header: "จำนวน/ปริมาณ", key: "inventoryGoodsQuantity" },
              {
                header: "หน่วยนับ", key: "inventoryGoodsUnitId"
                , render: (row: IAssetItemInventoryGoods) => {
                  const unit = inventoryGoodsUnitDropDown.find(
                    (unit) => unit.inventoryGoodsUnitId === row.inventoryGoodsUnitId
                  );
                  return unit ? unit.dbdInventoryGoodsUnitName : "-";
                }
              },
              {
                header: "มูลค่าวัตถุดิบ/สินค้าคงคลัง (บาท)", key: "assetBahtAmount", render: (data) => data.assetBahtAmount != null ? Number(data.assetBahtAmount).toLocaleString("th-TH", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) : "-"
              },
              {
                header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)", key: "guaranteeBahtAmount", render: (data) => data.guaranteeBahtAmount != null ? Number(data.guaranteeBahtAmount).toLocaleString("th-TH", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) : "-"
              },
              {
                header: "สถานะการกรอกข้อมูล",
                key: "status",
                render: (data) => {
                  if ((data.guaranteeBahtAmount || 0) == 0 || (data.assetBahtAmount || 0) == 0
                    || (data.inventoryGoodsQuantity || 0) == 0 || (data.address?.addressNumber || 0) == 0
                    || (data.address?.provinceId || 0) == 0 || (data.address?.districtId || 0) == 0
                    || (data.address?.subDistrictId || 0) == 0) {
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


      <PopupDialog ref={popupRef} header="สินค้าคงคลัง">
        <div className="w-full">
          <div className="grid grid-cols-2 gap-4 px-6">
            <BaseForm label="Collateral Number">
              <InputText
                placeholder="Collateral Number"
                value={selectedInventory?.cbsCollateralNumber?.toString() ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("cbsCollateralNumber", e)}
                disabled
              />
            </BaseForm>

            <BaseForm label="รายละเอียดชนิด/ประเภท" required={true}>
              <InputText
                placeholder="รายละเอียดชนิด/ประเภท"
                value={selectedInventory?.inventoryGoodsTypeDetail ?? undefined}
                maxLength={51}
                onChange={(e) => handleChange("inventoryGoodsTypeDetail", e)}
                required
                submited={submited || submitedlist}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="ชนิด/ประเภท" required={true}>
              <Dropdown
                data={inventoryGoodsTypeDropDown}
                value={selectedInventory?.inventoryGoodsTypeId ?? undefined}
                onChange={(val) => handleChange("inventoryGoodsTypeId", val)}
                labelKey="dbdInventoryGoodsTypeName"
                valueKey="inventoryGoodsTypeId"
                placeholder="ชนิด/ประเภท"
                required
                submited={submited || submitedlist}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="ชนิดประเภทอื่นๆ" required={true} >
              <InputText
                placeholder="ชนิดประเภทอื่นๆ"
                value={selectedInventory?.inventoryGoodsTypeOtherDetail ?? undefined}
                maxLength={51}
                required
                submited={submited || submitedlist}
                onChange={(e) => handleChange("inventoryGoodsTypeOtherDetail", e)}
                disabled={(!Is) || (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="ชั้น/เกรด" >
              <InputText
                placeholder="ชั้น/เกรด"
                value={selectedInventory?.inventoryGoodsQuality ?? undefined}
                maxLength={51}
                onChange={(val) => handleChange("inventoryGoodsQuality", val)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="จำนวน/ปริมาณ" required={true}>
              <InputNumberFormat
                placeholder="จำนวน/ปริมาณ"
                value={selectedInventory?.inventoryGoodsQuantity ?? 0}
                // maxLength={51}
                onChange={(e) => handleChange("inventoryGoodsQuantity", e)}
                required
                maxDecimal={0}
                submited={submited || submitedlist}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="หน่วยนับ" required={true}>
              <Dropdown
                data={inventoryGoodsUnitDropDown}
                value={selectedInventory?.inventoryGoodsUnitId ?? undefined}
                onChange={(val) => handleChange("inventoryGoodsUnitId", val)}
                labelKey="dbdInventoryGoodsUnitName"
                valueKey="inventoryGoodsUnitId"
                placeholder="หน่วยนับ"
                required
                submited={submited || submitedlist}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <div></div>

            <BaseForm label="มูลค่าวัตถุดิบ/สินค้าคงคลัง (บาท)" required={true}>
              <InputNumberFormat
                placeholder="มูลค่าวัตถุดิบ/สินค้าคงคลัง (บาท)"
                value={selectedInventory?.assetBahtAmount ?? undefined}
                onChange={(e) => handleChange("assetBahtAmount", e)}
                required
                submited={submited || submitedlist}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <BaseForm label="มูลค่าวัตถุดิบ/สินค้าคงคลัง (ตัวอักษร)" required>
              <InputText
                placeholder="มูลค่าวัตถุดิบ/สินค้าคงคลัง (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(selectedInventory?.assetBahtAmount ?? 0)}
                maxLength={51}
                onChange={(e) => handleChange("assetBahtAmount", Number(e) || 0)}
                disabled

              />
            </BaseForm>



            <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (บาท)" required={true}>
              <InputNumberFormat
                placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
                value={selectedInventory?.guaranteeBahtAmount ?? undefined}
                onChange={(e) => handleChange("guaranteeBahtAmount", Number(e) || 0)}
                required
                submited={submited || submitedlist}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (ตัวอักษร)" required>
              <InputText
                placeholder="จำนวนเงินที่เป็นหลักประกัน (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(selectedInventory?.guaranteeBahtAmount ?? 0)}
                maxLength={51}
                onChange={(e) => handleChange("guaranteeBahtAmount", Number(e) || 0)}
                disabled
              />
            </BaseForm>





            {/* 

            <BaseForm label="มูลค่าวัตถุดิบ/สินค้าคงคลังรวมทั้งหมด" required={true}>
              <InputText
                placeholder="มูลค่าวัตถุดิบ/สินค้าคงคลังรวมทั้งหมด"
                value={selectedInventory?.assetBahtAmount?.toString() ?? ""}
                maxLength={51}
                onChange={(e) => handleChange("assetBahtAmount", Number(e) || 0)}
              />
            </BaseForm> */}





            <BaseForm label="เลขที่" required={true}>
              <InputText
                placeholder="เลขที่"
                value={selectedInventory?.address?.addressNumber ?? undefined}
                maxLength={51}
                onChange={(val) =>
                  handleChange(["address", "addressNumber"], val)
                }
                required
                submited={submited || submitedlist}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <BaseForm label="หมู่ที่">
              <InputText
                placeholder="หมู่ที่"
                value={selectedInventory?.address?.moo ?? undefined}
                maxLength={3}
                onChange={(e) => handleChange(["address", "moo"], e)}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <BaseForm required={true} label="จังหวัด">
              <Dropdown
                data={provinceDropDown}
                value={
                  selectedInventory?.address?.provinceId ??
                  undefined
                }
                onChange={(val, data) => {
                  const prevProvinceId = selectedInventory?.address?.provinceId;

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



            <BaseForm required={true} label="อำเภอ/เขต">
              <Dropdown
                data={districtDropDown}
                value={
                  selectedInventory?.address?.districtId ??
                  undefined
                }
                onChange={(val, data) => {
                  const prevDistrictId = selectedInventory?.address?.districtId;
                  const nextDistrictId = val ?? undefined;

                  handleChange(["address", "districtId"], data ? data.districtId : 0)

                  // ✅ ถ้าเปลี่ยนอำเภอจริง ๆ → ล้างตำบล/รหัสไปรษณีย์
                  if (nextDistrictId !== prevDistrictId) {
                    handleChange(["address", "subDistrictId"], undefined);
                    handleChange(["address", "postalCode"], undefined);
                    setSubDistrictDropDown([]);
                  }
                }}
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
                    !selectedInventory?.address?.provinceId
                  ) {
                    setDistrictTypeDropDown([]);
                    setSubDistrictDropDown([]);
                  } else {
                    RequestFormService.getRegistrationCreate(undefined,
                      selectedInventory?.address?.provinceId, undefined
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



            <BaseForm required={true} label="ตำบล/แขวง">
              <Dropdown
                data={subDistrictDropDown}
                value={selectedInventory?.address?.subDistrictId ?? undefined}
                onChange={(val, data) => {

                  handleChange(["address", "subDistrictId"], val);

                  handleChange(["address", "postalCode"], data?.postalCode);
                }}
                labelKey="dbdSubDistrictName"
                valueKey="subDistrictId"
                placeholder="เลือกตำบล/แขวง"
                onClear={() => {
                  handleChange(["address", "subDistrictId"], undefined);
                  handleChange(["address", "postalCode"], undefined);
                }}
                onOpen={() => {
                  if (!selectedInventory?.address?.districtId) {
                    setSubDistrictDropDown([]);
                  } else {
                    RequestFormService.getRegistrationCreate(
                      undefined,
                      undefined,
                      selectedInventory?.address?.districtId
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


            <BaseForm required={true} label="รหัสไปรษณีย์">
              <InputText
                placeholder="รหัสไปรษณีย์"
                value={selectedInventory?.address?.postalCode ?? undefined}
                onChange={(e) =>
                  handleChange(["address", "postalCode"], e)
                }
                required
                maxLength={5}
                submited={submited || submitedlist}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>
            <div className="col-span-2">
              <DataTable
                header="ข้อมูลผู้ให้หลักประกัน"
                data={selectedInventory?.collacteralOwnerInfos ?? []}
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
        </div>

        {modeChange && (
          <div className="grid gap-4 px-6 mt-4">
            <div className="w-[calc(100%-8px)] ">
              <BaseForm label="รายละเอียดรายการแก้ไขสัญญาหลักประกันทางธุรกิจ" required={true}>
                <InputTextArea
                  value={selectedInventory?.changeDetail}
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
            {
              !((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))) && (
                <Button
                  text="บันทึก"
                  className="p-[12px] text-[16px]  min-w-[100px]"
                  onClick={handleSave}
                />
              )
            }
          </div>
        </div>
      </PopupDialog>
    </>
  );
};
