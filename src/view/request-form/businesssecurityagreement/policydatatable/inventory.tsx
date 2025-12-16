import { useEffect, useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { InventoryForm } from "../dataform/inventoryform";
import { IAssetItemInventoryGoods } from "../../../../model/request-form/insuranceregistration/assetitem.model";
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
}


interface IInventoryProps {
  value?: IAssetItemInventoryGoods[];
  onChange?: (data: IAssetItemInventoryGoods[]) => void;
}

export const Inventory: React.FC<IInventoryProps> = ({ value, onChange }) => {
  const popupRef = useRef<IPopupRef>(null);

  const [selectedInventory, setSelectedInventory] =
    useState<IAssetItemInventoryGoods | null>(null);

  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleEdit = (row: any, index: number) => {
    console.log("Inventory Row: ", row);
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
    MasterService.getInventoryGoodsTypeMaster().then((res) => {
      setInventoryGoodsTypeDropDown(res);
    });
    MasterService.getInventoryGoodsUnitMaster().then((res) => {
      setInventoryGoodsUnitDropDown(res);
    });
  };

  useEffect(() => {
    handleGetData();

  }, []);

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
    if (!selectedInventory || editIndex === null || !value) return;
    const newInventory = [...value];
    newInventory[editIndex] = selectedInventory;

    onChange?.(newInventory);

    console.log("test: ", newInventory);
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
  >([]
  );

  const [inventoryGoodsUnitDropDown, setInventoryGoodsUnitDropDown] = useState<
    IInventoryGoodsUnitMaster[]
  >([]
  );


  const { success, error } = useToast();

  const { showLoading, hideLoading } = useLoading();



  const columns = [
    { header: "รายละเอียดชนิด/ประเภท", key: "typeDetails" },
    { header: "ชนิด/ประเภท", key: "inventoryGoodsTypeId" 
       ,render: (row: IAssetItemInventoryGoods) => {
        const type = inventoryGoodsTypeDropDown.find(
          (type) => type.inventoryGoodsTypeId === row.inventoryGoodsTypeId
        );
        return type ? type.dbdInventoryGoodsTypeName : "-";
      }
    },
    { header: "ชั้น/เกรด", key: "inventoryGoodsQuality" },
    { header: "จำนวน/ปริมาณ", key: "inventoryGoodsQuantity" },
    { header: "หน่วยนับ", key: "inventoryGoodsUnitId" 
      ,render: (row: IAssetItemInventoryGoods) => {
        const unit = inventoryGoodsUnitDropDown.find(
          (unit) => unit.inventoryGoodsUnitId === row.inventoryGoodsUnitId
        );
        return unit ? unit.dbdInventoryGoodsUnitName : "-";
      }
    },
    { header: "มูลค่าวัตถุดิบ/สินค้าคงคลัง (บาท)", key: "assetBahtAmount" },
    { header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)", key: "guaranteeBahtAmount" },
    {
      header: "สถานะการกรอกข้อมูล",
      key: "status",
      render: () => <span className="text-red-500">กรอกข้อมูลเพิ่มเติม</span>,
    },
  ];


//ฟังชั่นคิดเงินเป็นตัวอักษร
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
  //จบฟังชั่นคิดเงินเป็นตัวอักษร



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

  return (
    <>
      <div className="w-full mt-4">
        <DataTable
          header="หลักทรัพย์ประเภทสินค้าคงคลัง"
          data={value?? []}
          columns={columns}
          showNo
          showAction
          showEdit
          editFunction={handleEdit}
          showPagging={false}
        />
      </div>

      <PopupDialog ref={popupRef} header="สินค้าคงคลัง">
        <div className="w-full">
          <div className="flex gap-4 mx-8 flex-wrap">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รายละเอียดชนิด/ประเภท" required>
                <InputText
                  placeholder="รายละเอียดชนิด/ประเภท"
                  value={selectedInventory?.assetCurrencyCode ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("assetCurrencyCode", e)}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]"></div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชนิด/ประเภท" required>
                <Dropdown
                  data={inventoryGoodsTypeDropDown}
                  value={selectedInventory?.inventoryGoodsTypeId ?? undefined}
                  onChange={(val) => handleChange("inventoryGoodsTypeId", val)}
                  labelKey="dbdInventoryGoodsTypeName"
                  valueKey="inventoryGoodsTypeId"
                  placeholder="ชนิด/ประเภท"
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชนิดประเภทอื่นๆ" required>
                <InputText
                  placeholder="ชนิดประเภทอื่นๆ"
                  value={selectedInventory?.inventoryGoodsTypeOtherDetail ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("inventoryGoodsTypeOtherDetail", e)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชั้น/เกรด" required>
                <InputText
                  placeholder="ชั้น/เกรด"
                  value={selectedInventory?.inventoryGoodsQuality ?? undefined}
                  maxLength={51}
                  onChange={(val) => handleChange("inventoryGoodsQuality", val)}

                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวน/ปริมาณ" required>
                <InputText
                  placeholder="จำนวน/ปริมาณ"
                  value={selectedInventory?.inventoryGoodsQuantity?.toString() ?? ""}
                  maxLength={51}
                  onChange={(e) => handleChange("inventoryGoodsQuantity", Number(e) || 0)}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="หน่วยนับ" required>
                <Dropdown
                  data={inventoryGoodsUnitDropDown}
                  value={selectedInventory?.inventoryGoodsUnitId ?? undefined}
                  onChange={(val) => handleChange("inventoryGoodsUnitId", val)}
                  labelKey="dbdInventoryGoodsUnitName"
                  valueKey="inventoryGoodsUnitId"
                  placeholder="หน่วยนับ"
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าวัตถุดิบ/สินค้าคงคลัง (บาท)" required>
                <InputText
                  placeholder="มูลค่าวัตถุดิบ/สินค้าคงคลัง (บาท)"
                  value={selectedInventory?.assetBahtAmount?.toString() ?? ""}
                  maxLength={51}
                  onChange={(e) => handleChange("assetBahtAmount", Number(e) || 0)}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (บาท)" required>
                <InputText
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
                  value={selectedInventory?.guaranteeBahtAmount?.toString() ?? ""}
                  maxLength={51}
                  onChange={(e) => handleChange("guaranteeBahtAmount", Number(e) || 0)}
                />
              </BaseForm>
            </div>

            {/* <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (ตัวอักษร)" required>
                <InputText
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
                  value={selectedInventory?.dbdAssetNumber ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("dbdAssetNumber", e)}
                />
              </BaseForm>
            </div> */}

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่เป็นหลักประกัน (ตัวอักษร)" required>
                <InputText
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
                  value={
                    numberToThaiText(selectedInventory?.guaranteeBahtAmount ?? 0)
                  }
                />
              </BaseForm>
            </div>


            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าวัตถุดิบ/สินค้าคงคลังรวมทั้งหมด" required>
                <InputText
                  placeholder="มูลค่าวัตถุดิบ/สินค้าคงคลังรวมทั้งหมด"
                  value={selectedInventory?.assetBahtAmount?.toString() ?? ""}
                  maxLength={51}
                  onChange={(e) => handleChange("assetBahtAmount", Number(e) || 0)}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]"></div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="เลขที่">
                <InputText
                  placeholder="เลขที่"
                  value={selectedInventory?.address?.addressNumber ?? undefined}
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
                  value={selectedInventory?.address?.moo ?? undefined}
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
                    selectedInventory?.address?.provinceId ??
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
                        selectedInventory?.address?.provinceId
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
                    selectedInventory?.address?.districtId ??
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
                      !selectedInventory?.address?.provinceId
                    ) {
                      setDistrictTypeDropDown([]);
                      setSubDistrictDropDown([]);
                    } else {
                      AddressService.getDistrictMasterByProvinceId(
                        selectedInventory?.address?.provinceId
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
                    selectedInventory?.address?.subDistrictId ??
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
                      !selectedInventory?.address?.districtId
                    ) {
                      setSubDistrictDropDown([]);
                    } else {
                      AddressService.getSubDistrictByDistrictId(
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
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm required label="รหัสไปรษณีย์">
                <InputText
                  placeholder="รหัสไปรษณีย์"
                  value={selectedInventory?.address?.postalCode ?? undefined}
                  onChange={(e) =>
                    handleChange(["address", "postalCode"], e)
                  }
                />
              </BaseForm>
            </div>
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
