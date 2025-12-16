import { useEffect, useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import {
  IAssetItemMachine,
  IAssetItemTree,
} from "../../../../model/request-form/insuranceregistration/assetitem.model";
import BaseForm from "../../../../component/ui/baseform.component";
import SingleRadio from "../../../../component/ui/radiobutton.component";
import { MachineNoRegister } from "../dataform/allmachineform/machinenoregister";
import React from "react";
import InputText from "../../../../component/ui/inputtext.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import AddressService from "../../../../service/address.service";
import {
  IDistrictMaster,
  IProvinceMaster,
  ISubDistrictMaster,
} from "../../../../model/master/masterdata.model";
import { useToast } from "../../../../component/ui/toastnotify.component";
import { useLoading } from "../../../../component/ui/loading.component";
import RequestFormService from "../../../../service/requestform.service";

interface ITreeProps {
  value?: IAssetItemTree[];
  onChange?: (data: IAssetItemTree[]) => void;
}

export const TreeData: React.FC<ITreeProps> = ({ value, onChange }) => {
  const popupRef = useRef<IPopupRef>(null);
  const [selectedTree, setSelectedTree] = useState<IAssetItemTree | null>(null);

  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleEdit = (row: any, index: number) => {
    setSelectedTree(row ?? null);
    setEditIndex(index);
    popupRef.current?.openPopup();
  };

  console.log("Tree: ", value);

  useEffect(() => {
    handleGetData();
  }, []);

  const [provinceDropDown, setProvinceDropDown] = useState<IProvinceMaster[]>(
    []
  );

  const [districtDropDown, setDistrictTypeDropDown] = useState<
    IDistrictMaster[]
  >([]);

  const [subDistrictDropDown, setSubDistrictDropDown] = useState<
    ISubDistrictMaster[]
  >([]);

  const { success, error } = useToast();
  const { showLoading, hideLoading } = useLoading();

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
  };

  const handleChange = <K extends keyof IAssetItemTree>(
    key: K,
    value: IAssetItemTree[K]
  ) => {
    setSelectedTree((prev) => (prev ? { ...prev, [key]: value } : prev));
  };
  const handleSave = () => {
    if (!selectedTree || editIndex === null || !value) return;

    const newTrees = [...value];
    newTrees[editIndex] = selectedTree;

    onChange?.(newTrees);

    console.log("test: ", newTrees);
    popupRef.current?.closePopup();
  };

  return (
    <>
      <div className="w-full mt-4">
        <DataTable
          header="หลักทรัพย์ประเภทไม้ยืนต้น"
          data={value ?? []}
          columns={[
            { header: "ประเภทเอกสารสิทธิ", key: "snapDbdTitleDeedTypeName" },
            { header: "เลขที่เอกสารสิทธิ", key: "snapDbdTitleDeedTypeCode" },
            { header: "ไร่", key: "raiQuantity" },
            { header: "งาน", key: "nganQuantity" },
            { header: "ตารางวา", key: "squareWaQuantity" },
            { header: "ชนิดพันธุ์ไม้", key: "snapDbdTreeTypeName" },
            { header: "มูลค่าหลักประกัน", key: "assetBahtAmount" },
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
          <div className="flex gap-4 mx-8 flex-wrap">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ประเภทเอกสารสิทธิ" required>
                <Dropdown
                  data={[]}
                  labelKey="label"
                  valueKey="value"
                  onChange={() => {}}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ประเภทเอกสารสิทธิอื่นๆ">
                <InputText
                  placeholder="ประเภทเอกสารสิทธิอื่นๆ"
                  value={selectedTree?.titleDeedTypeOtherDetail ?? ""}
                  onChange={(val) =>
                    handleChange("titleDeedTypeOtherDetail", val)
                  }
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="เลขที่เอกสารสิทธิ" required>
                <InputText
                  placeholder="เลขที่เอกสารสิทธิ"
                  value={selectedTree?.titleDeedNumber ?? ""}
                  onChange={(val) => handleChange("titleDeedNumber", val)}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]"></div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ไร่" required>
                <InputText
                  placeholder="ไร่"
                  value={selectedTree?.raiQuantity?.toString() ?? ""}
                  onChange={(val) =>
                    handleChange("raiQuantity", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="งาน" required>
                <InputText
                  placeholder="งาน"
                  value={selectedTree?.nganQuantity?.toString() ?? ""}
                  onChange={(val) =>
                    handleChange("nganQuantity", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ตารางวา" required>
                <InputText
                  placeholder="ตารางวา"
                  value={selectedTree?.squareWaQuantity?.toString() ?? ""}
                  onChange={(val) =>
                    handleChange("squareWaQuantity", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]"></div>

            {/* ================= ที่ตั้งไม้ยืนต้น ================= */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่อหมู่บ้าน">
                <InputText />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="หมู่ที่">
                <InputText />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm required label="จังหวัด">
                <Dropdown
                  data={provinceDropDown}
                  value={selectedTree?.provinceId ?? undefined}
                  onChange={(val, data) => {
                    if (data) {
                      handleChange("provinceId", data.provinceId);
                      if (data.provinceId !== selectedTree?.provinceId) {
                        handleChange("districtId", 0);
                        setDistrictTypeDropDown([]);
                      }
                    } else {
                      handleChange("provinceId", 0);
                      handleChange("districtId", 0);
                      setDistrictTypeDropDown([]);
                    }
                  }}
                  labelKey="dbdProvinceName"
                  valueKey="provinceId"
                  placeholder="เลือกจังหวัด"
                  onClear={() => {
                    handleChange("provinceId", 0);
                    handleChange("districtId", 0);
                    handleChange("subDistrictId", 0);
                  }}
                />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm required label="อำเภอ/เขต">
                <Dropdown
                  data={districtDropDown}
                  value={selectedTree?.districtId ?? undefined}
                  onChange={(val, data) =>
                    handleChange("districtId", data ? data.districtId : 0)
                  }
                  labelKey="dbdDistrictName"
                  valueKey="districtId"
                  placeholder="เลือกอำเภอ/เขต"
                  onClear={() => {
                    handleChange("districtId", 0);
                    handleChange("subDistrictId", 0);
                  }}
                  onOpen={() => {
                    if (!selectedTree?.provinceId) {
                      setDistrictTypeDropDown([]);
                      setSubDistrictDropDown([]);
                    } else {
                      AddressService.getDistrictMasterByProvinceId(
                        selectedTree?.provinceId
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
                  value={selectedTree?.subDistrictId ?? undefined}
                  onChange={(val, data) =>
                    handleChange("subDistrictId", data?.subDistrictId ?? 0)
                  }
                  labelKey="dbdSubDistrictName"
                  valueKey="subDistrictId"
                  placeholder="เลือกตำบล/แขวง"
                  onClear={() => handleChange("subDistrictId", 0)}
                  onOpen={() => {
                    if (!selectedTree?.districtId) {
                      setSubDistrictDropDown([]);
                    } else {
                      AddressService.getSubDistrictByDistrictId(
                        selectedTree?.districtId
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
            {/* ================= ข้อมูลไม้ ================= */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชนิดพันธุ์ไม้" required>
                <Dropdown
                  data={[]}
                  labelKey="label"
                  valueKey="value"
                  onChange={() => {}}
                />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รายละเอียดชนิดพันธุ์ไม้">
                <InputText
                  placeholder="รายละเอียดชนิดพันธุ์ไม้"
                  value={selectedTree?.treeTypeOtherDetail ?? ""}
                  onChange={(val) => handleChange("treeTypeOtherDetail", val)}
                  disabled
                />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวน (ต้น)" required>
                <InputText
                  placeholder="จำนวน (ต้น)"
                  value={selectedTree?.treeQuantity?.toString() ?? ""}
                  onChange={(val) =>
                    handleChange("treeQuantity", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าไม้ยืนต้นรวม (บาท)">
                <InputText disabled />
              </BaseForm>
            </div>

            {/* ================= มูลค่าหลักประกัน ================= */}
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าหลักประกัน (บาท)" required>
                <InputText
                  placeholder="มูลค่าหลักประกัน (บาท)"
                  value={selectedTree?.assetBahtAmount?.toString() ?? ""}
                  onChange={(val) =>
                    handleChange("assetBahtAmount", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)" required>
                <InputText disabled />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required>
                <InputText
                  placeholder="จำนวนเงินได้รับเป็นหลักประกัน (บาท)"
                  value={selectedTree?.guaranteeBahtAmount?.toString() ?? ""}
                  onChange={(val) =>
                    handleChange("guaranteeBahtAmount", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>
            <div className="w-[calc(50%-8px)]">
              <BaseForm
                label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                required
              >
                <InputText disabled />
              </BaseForm>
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
        </div>
      </PopupDialog>
    </>
  );
};
