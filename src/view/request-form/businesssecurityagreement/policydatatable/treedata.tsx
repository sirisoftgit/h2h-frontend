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
  IAssetItemTreeType,
  ITreeType,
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
  ITitleDeedTypeMaster,
  ITreeTypeMaster,
} from "../../../../model/master/masterdata.model";
import { useToast } from "../../../../component/ui/toastnotify.component";
import { useLoading } from "../../../../component/ui/loading.component";
import RequestFormService from "../../../../service/requestform.service";
import CurrencyTextService from "../../../../service/currencytext.service";
import InputNumberFormat from "../../../../component/ui/inputnumber.component";
import TreeTypeService from "../../../../service/treedata.service";
import ITitleDeedTypeMasterService from "../../../../service/treedata.service";
import DataTableEdit from "../../../../component/ui/datatableedit.component";
import { INPUT_CONTROL } from "../../../../const/requestform.const";
import InputTextArea from "../../../../component/ui/inputtextarea.component";


interface ITreeProps {
  value?: IAssetItemTree[];
  onChange?: (data: IAssetItemTree[]) => void;
  id?: number[],
  isEdit: boolean
  status?: number
  submitedlist?: boolean
  modeChange?: boolean
  lpssubmit?: boolean
}
// interface IFormDataArray extends IAssetItemTreeType {
//   assetItemTreeId: number
//   treeTypeId: number | null
//   treeTypeOtherDetail: string | null
//   treeQuantity: number | null
//   isDisable: boolean
// }
export const TreeData: React.FC<ITreeProps> = ({ value, onChange, id, submitedlist, isEdit, status = 0, modeChange = undefined , lpssubmit = false}) => {
  const popupRef = useRef<IPopupRef>(null);
  const [selectedTree, setSelectedTree] = useState<IAssetItemTree | null>(null);

  // const [formDataArray, setFormDataArray] = useState<IFormDataArray[]>([]);

  const [submited, setSubmited] = useState<boolean>(false);

  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleEdit = (row: any, index: number) => {
    setSelectedTree(row);
    setEditIndex(index);
    popupRef.current?.openPopup();
  };



  useEffect(() => {
    handleGetData();
  }, []);

  useEffect(() => {
    const provinceId = selectedTree?.provinceId;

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
  }, [selectedTree?.provinceId]);

  useEffect(() => {
    const districtId = selectedTree?.districtId;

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
  }, [selectedTree?.districtId]);

  // useEffect(() => {
  //   if (!isTitleDeedOther) {
  //     handleChange("titleDeedTypeOtherDetail", "");
  //   }
  // }, [selectedTree?.titleDeedTypeId === 7]);

  const [provinceDropDown, setProvinceDropDown] = useState<IProvinceMaster[]>(
    []
  );

  const [districtDropDown, setDistrictTypeDropDown] = useState<
    IDistrictMaster[]
  >([]);

  const [subDistrictDropDown, setSubDistrictDropDown] = useState<
    ISubDistrictMaster[]
  >([]);

  const [titleDeed, setTitleDeedDropDown] = useState<
    ITitleDeedTypeMaster[]
  >([]);

  const [treeType, setTreeTypeDropDown] = useState<
    ITreeTypeMaster[]
  >([]);

  const { success, error } = useToast();
  const { showLoading, hideLoading } = useLoading();


  const handleGetData = () => {
    showLoading("tree");
    if (id && id.length > 0) {
      id.forEach((itemId) => {
        RequestFormService.getRegistrationCreate(itemId, undefined, undefined, 'provinces')
          .then((res) => {
            setProvinceDropDown(res.provinces);
            setDistrictTypeDropDown(res.districts);
            setSubDistrictDropDown(res.subDistricts);
            setTitleDeedDropDown(res.titleDeeds)
            setTreeTypeDropDown(res.treeTypeOption)
            hideLoading("tree");
          })
          .catch((err) => {
            error({ title: err.error });
            hideLoading("tree");
          });
      })
    };
  }
  const handleChange = (path: string | string[], value: any) => {
    setSelectedTree((prev) => {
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
      console.log("s", updated)
      return updated;
    });
  };

  
  const handleSave = () => {
    setSubmited(true)

    if (!selectedTree?.guaranteeBahtAmount || !selectedTree?.raiQuantity
      || !selectedTree?.squareWaQuantity || !selectedTree?.assetBahtAmount
      || !selectedTree?.nganQuantity || !selectedTree?.provinceId
      || !selectedTree?.districtId || !selectedTree?.subDistrictId ||
      !selectedTree?.titleDeedTypeId ||
      (
        selectedTree?.titleDeedTypeId === 7 &&
        !selectedTree?.titleDeedTypeOtherDetail
      )
    ) {
      return
    }

    if (modeChange && (!selectedTree?.changeDetail || selectedTree?.changeDetail.trim() === "")) {
      return;
    }

    const treeTypes = selectedTree?.treeTypes ?? [];
    const hasInvalidTreeType = treeTypes.some((r) => !r?.treeTypeId);
    const hasInvalidQty = treeTypes.some(
      (r) => r?.treeQuantity === null || r?.treeQuantity === undefined || Number(r.treeQuantity) <= 0
    );

    if (treeTypes.length === 0 || hasInvalidTreeType || hasInvalidQty) {
      return;
    }


    if (!selectedTree || editIndex === null || !value) return;

    const newTrees = [...value];
    newTrees[editIndex] = selectedTree;

    onChange?.(newTrees);
    setSubmited(false)
    popupRef.current?.closePopup();
  };


  const isTitleDeedOther = selectedTree?.titleDeedTypeId === 7;

  return (
    <>
      <div className="w-full mt-4 px-[25px] ">
        <div className="w-full shadow-[1px_1px_6px_rgba(0,0,0,0.15)] rounded-lg p-[25px]">
          <DataTable
            header="หลักทรัพย์ประเภทไม้ยืนต้น"
            data={value ?? []}
            columns={[
              {
                header: "ประเภทเอกสารสิทธิ", key: "titleDeedTypeId"
                , render: (row: IAssetItemTree) => {
                  const type = titleDeed.find(
                    (type) => type.titleDeedTypeId === row.titleDeedTypeId
                  );
                  return type ? type.dbdTitleDeedTypeName : "-";
                }
              },
              { header: "เลขที่เอกสารสิทธิ", key: "titleDeedNumber" },
              { header: "ไร่", key: "raiQuantity" },
              { header: "งาน", key: "nganQuantity" },
              { header: "ตารางวา", key: "squareWaQuantity" },
              {
                header: "มูลค่าหลักประกัน (บาท)", key: "assetBahtAmount", render: (data) => data.assetBahtAmount != null ? Number(data.assetBahtAmount).toLocaleString("th-TH", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) : "-"
              },
              {
                header: "จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)",
                key: "guaranteeBahtAmount",
                render: (data) => data.guaranteeBahtAmount != null ? Number(data.guaranteeBahtAmount).toLocaleString("th-TH", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) : "-",
              },
              {
                header: "สถานะการกรอกข้อมูล",
                key: "status",
                render: (data) => {
                  if (
                    (data.guaranteeBahtAmount || 0) == 0 ||
                    (data.raiQuantity || 0) == 0 ||
                    (data.squareWaQuantity || 0) == 0 ||
                    (data.assetBahtAmount || 0) == 0 ||
                    (data.nganQuantity || 0) == 0 ||
                    (data.provinceId || 0) == 0 ||
                    (data.districtId || 0) == 0 ||
                    (data.subDistrictId || 0) == 0
                  ) {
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

      <PopupDialog ref={popupRef} header="ไม้ยืนต้น">
        <div className="w-full">
          <div className="grid grid-cols-2 gap-4 px-6">

            <BaseForm required label="Collateral Number">
              <InputText
                placeholder="Collateral Number"
                value={selectedTree?.cbsCollateralNumber?.toString() ?? undefined}
                required
                lpssubmited={lpssubmit}
                disabled
              />
            </BaseForm>

            <BaseForm></BaseForm>

            <BaseForm label="ประเภทเอกสารสิทธิ" required={true}>
              <Dropdown
                data={titleDeed}
                value={selectedTree?.titleDeedTypeId ?? undefined}
                onChange={(val, data) => {
                  const titleDeedType = selectedTree?.titleDeedTypeId;

                  const newtitleDeedType = data ? data.titleDeedTypeId : undefined;

                  handleChange("titleDeedTypeId", newtitleDeedType)

                  if (titleDeedType !== newtitleDeedType) {
                    handleChange("titleDeedTypeOtherDetail", "")
                  }
                }}
                labelKey="dbdTitleDeedTypeName"
                valueKey="titleDeedTypeId"
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>



            <BaseForm label="ประเภทเอกสารสิทธิอื่นๆ" required={isTitleDeedOther}>
              <InputText
                placeholder="ประเภทเอกสารสิทธิอื่นๆ"
                value={selectedTree?.titleDeedTypeOtherDetail ?? ""}
                onChange={(val) =>
                  handleChange("titleDeedTypeOtherDetail", val)
                }
                required={isTitleDeedOther}
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={!isTitleDeedOther || ((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)))}
              />
            </BaseForm>



            <BaseForm label="เลขที่เอกสารสิทธิ" required={true}>
              <InputText
                placeholder="เลขที่เอกสารสิทธิ"
                value={selectedTree?.titleDeedNumber ?? ""}
                onChange={(val) => handleChange("titleDeedNumber", val)}
                required
                maxLength={50}
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <div></div>

            <BaseForm label="ไร่" required={true}>
              <InputNumberFormat
                placeholder="ไร่"
                value={selectedTree?.raiQuantity ?? 0}
                onChange={(val) =>
                  handleChange("raiQuantity", val)
                }
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <BaseForm label="งาน" required={true}>
              <InputNumberFormat
                placeholder="งาน"
                value={selectedTree?.nganQuantity ?? 0}
                onChange={(val) =>
                  handleChange("nganQuantity", val)
                }
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <BaseForm label="ตารางวา" required={true}>
              <InputNumberFormat
                placeholder="ตารางวา"
                value={selectedTree?.squareWaQuantity ?? 0}
                onChange={(val) =>
                  handleChange("squareWaQuantity", val)
                }
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <div></div>

            {/* ================= ที่ตั้งไม้ยืนต้น ================= */}

            <BaseForm label="ชื่อหมู่บ้าน">
              <InputText
                placeholder="ชื่อหมู่บ้าน"
                value={selectedTree?.village ?? undefined}
                maxLength={51}
                onChange={(val) =>
                  handleChange("village", val)
                }
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>

            <BaseForm label="หมู่ที่">
              <InputText
                placeholder="หมู่ที่"
                value={selectedTree?.moo ?? undefined}
                maxLength={3}
                onChange={(val) =>
                  handleChange("moo", val)
                }
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <BaseForm required={true} label="จังหวัด">
              <Dropdown
                data={provinceDropDown}
                value={selectedTree?.provinceId ?? undefined}
                onChange={(val, data) => {
                  const prevProvinceId = selectedTree?.provinceId;

                  // ถ้าเลือกค่าใหม่ (หรือเลือกจาก list)
                  const nextProvinceId = data ? data.provinceId : undefined;

                  // set จังหวัด
                  handleChange("provinceId", nextProvinceId);

                  // ✅ ถ้าเปลี่ยนจังหวัดจริง ๆ ให้ล้าง chain ลงไปทั้งหมด
                  if (nextProvinceId !== prevProvinceId) {
                    handleChange("districtId", undefined);
                    handleChange("subDistrictId", undefined);
                    handleChange("postalCode", undefined);

                    setDistrictTypeDropDown([]);
                    setSubDistrictDropDown([]);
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
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <BaseForm required={true} label="อำเภอ/เขต">
              <Dropdown
                data={districtDropDown}
                value={selectedTree?.districtId ?? undefined}
                onChange={(val, data) => {
                  const prevDistrictId = selectedTree?.districtId;
                  const nextDistrictId = val ?? undefined;

                  handleChange("districtId", data ? data.districtId : 0)

                  // ✅ ถ้าเปลี่ยนอำเภอจริง ๆ → ล้างตำบล/รหัสไปรษณีย์
                  if (nextDistrictId !== prevDistrictId) {
                    handleChange("subDistrictId", undefined);
                    handleChange("postalCode", undefined);
                    setSubDistrictDropDown([]);
                  }
                }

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
                    RequestFormService.getRegistrationCreate(undefined,
                      selectedTree?.provinceId, undefined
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
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <BaseForm required={true} label="ตำบล/แขวง">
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
                    RequestFormService.getRegistrationCreate(undefined, undefined,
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
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <div></div>
            {/* ================= ข้อมูลไม้ ================= */}

            {/* //ชนิดพันธุ์ไม้ */}
            {/* <BaseForm label="ชนิดพันธุ์ไม้" required={true}>
              <Dropdown
                data={[]}
                value={
                  selectedTree?.treeTypeId ??
                  undefined
                }
                labelKey="dbdTreeTypeName"
                valueKey="treeTypeId"
                onChange={() => { }}
                required
                 submited={submited || submitedlist}
              />
            </BaseForm>


            <BaseForm label="รายละเอียดชนิดพันธุ์ไม้">
              <InputText
                placeholder="รายละเอียดชนิดพันธุ์ไม้"
                value={selectedTree?.treeTypeOtherDetail ?? ""}
                onChange={(val) => handleChange("treeTypeOtherDetail", val)}
              />
            </BaseForm>


            <BaseForm label="จำนวน (ต้น)" required={true}>
              <InputText
                placeholder="จำนวน (ต้น)"
                value={selectedTree?.treeQuantity?.toString() ?? ""}
                onChange={(val) =>
                  handleChange("treeQuantity", Number(val) || 0)
                }
                required
                 submited={submited || submitedlist}
              />
            </BaseForm> */}


            <div className="w-full col-span-2">
              <DataTableEdit
                header="รายการประเภทผลิตภัณฑ์"
                addButtonText="เพิ่ม"
                showAdd={!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)))}
                showAction={!((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)))}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                addFunction={() => {
                  const prev = selectedTree?.treeTypes ?? [];
                  handleChange(
                    ["treeTypes"],
                    [
                      ...prev,
                      {
                        assetItemTreeId: 0,
                        treeTypeId: null,
                        treeTypeOtherDetail: null,
                        treeQuantity: null,
                        isDisable: (!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)),
                      },
                    ]
                  );
                }}
                showDelete
                disableRowKey="isDisable"
                deleteFunction={(_, index) => {
                  const prev = selectedTree?.treeTypes ?? [];
                  const next = prev.slice();
                  next.splice(index, 1);
                  handleChange(["treeTypes"], next);
                }}
                onChange={(newRow, index) => {
                  const prev = selectedTree?.treeTypes ?? [];
                  const next = [...prev];
                  next[index] = newRow;
                  handleChange(["treeTypes"], next);
                }}


                data={selectedTree?.treeTypes ?? []}
                columns={[
                  {
                    header: "ชนิดพันธุ์ไม้",
                    key: "treeTypeId",
                    required: true,
                    class: "font-medium whitespace-nowrap min-w-[200px]",
                    placeHolder: "ชนิดพันธุ์ไม้",
                    maxLength: 51,
                    type: "custom",
                    render: (row, index) => {
                      return (
                        <Dropdown
                          data={treeType}
                          value={row?.treeTypeId ?? undefined}
                          labelKey="dbdTreeTypeName"
                          valueKey="treeTypeId"
                          onChange={(val) => {
                            const treeTypeId =
                              typeof val === "number"
                                ? val
                                : typeof val === "string" && val !== ""
                                  ? Number(val)
                                  : null;

                            const newRow = {
                              ...row,
                              treeTypeId,
                            };

                            const prev = selectedTree?.treeTypes ?? [];
                            const next = [...prev];
                            next[index] = newRow;
                            handleChange(["treeTypes"], next);
                          }}
                          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                          required
                          submited={submited || submitedlist}
                          lpssubmited={lpssubmit}
                        />
                      );
                    }
                  },
                  {
                    header: "รายละเอียดชนิดพันธ์ุไม้",
                    key: "treeTypeOtherDetail",
                    class: "font-medium whitespace-nowrap min-w-[200px]",
                    placeHolder: "รายละเอียดชนิดพันธ์ุไม้",
                    maxLength: 100,
                    disabled: (row) => (row.treeTypeId !== 77 || ((!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status)))),
                  },
                  {
                    header: "จำนวน (ต้น)",
                    key: "treeQuantity",
                    type: "custom",
                    required: true,
                    class: "font-medium whitespace-nowrap min-w-[200px]",
                    placeHolder: "จำนวน (ต้น)",
                    render: (row, index) => {
                      return (
                        <InputNumberFormat
                          placeholder="จำนวน (ต้น)"
                          value={row?.treeQuantity ?? 0}
                          onChange={(val) => {
                            const intVal = val === null || val === undefined ? null : Math.trunc(Number(val));

                            const newRow = { ...row, treeQuantity: intVal };

                            const prev = selectedTree?.treeTypes ?? [];
                            const next = [...prev];
                            next[index] = newRow;

                            handleChange(["treeTypes"], next);
                          }}
                          required
                          submited={submited || submitedlist}
                          lpssubmited={lpssubmit}
                          disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
                          maxDecimal={0}      
                        />
                      );
                    },
                  },
                ]}
                submited={submited || submitedlist}
              />
            </div>

            <BaseForm label="จำนวนรวม (ต้น)">
              <InputNumberFormat
                value={
                  selectedTree?.treeTypes?.reduce(
                    (acc, cur) => acc + (cur.treeQuantity ?? 0),
                    0
                  ) ?? 0
                }
                disabled
                maxDecimal={0}
              />
            </BaseForm>


            <BaseForm></BaseForm>


            {/* ================= มูลค่าหลักประกัน ================= */}




            <BaseForm label="มูลค่าไม้ยืนต้นรวม (บาท)" required={true}>
              <InputNumberFormat
                placeholder="มูลค่าไม้ยืนต้นรวม (บาท) "
                value={selectedTree?.assetBahtAmount ?? undefined}
                onChange={(val) =>
                  handleChange("assetBahtAmount", val)
                }
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <BaseForm
              label="มูลค่าไม้ยืนต้นรวม (ตัวอักษร)"
              required
            >
              <InputText placeholder="มูลค่าไม้ยืนต้นรวม (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(selectedTree?.assetBahtAmount ?? 0)} disabled />
            </BaseForm>

            <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)" required={true}>
              <InputNumberFormat
                placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (บาท)"
                value={selectedTree?.guaranteeBahtAmount ?? undefined}
                onChange={(val) =>
                  handleChange("guaranteeBahtAmount", val)
                }
                required
                submited={submited || submitedlist}
                lpssubmited={lpssubmit}
                disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1_MAKER.includes(status))}
              />
            </BaseForm>


            <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)" required>
              <InputText
                placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน (ตัวอักษร)"
                value={CurrencyTextService.numberToThaiText(selectedTree?.guaranteeBahtAmount ?? 0)} disabled />
            </BaseForm>

            <div className="col-span-2">
              <DataTable
                header="ข้อมูลผู้ให้หลักประกัน"
                data={selectedTree?.collacteralOwnerInfos ?? []}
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
              <BaseForm label="รายละเอียดรายการแก้ไขสัญญาหลักประกันทางธุรกิจ" required={true} >
                <InputTextArea
                  value={selectedTree?.changeDetail}
                  onChange={(e) => handleChange("changeDetail", e)}
                  placeholder="รายละเอียดรายการแก้ไขรายละเอียดหลักประกัน"
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>
          </div>
        )}


        {/* <div className="gap-4 px-6">
          <DataTable
            header="ข้อมูลผู้ให้หลักประกัน"
            data={value ?? []}
            columns={[
              { header: "ประเภทผู้ให้หลักประกัน", key: "a" },
              { header: "ชื่อผู้ให้หลักประกัน", key: "b" },
              { header: "หมายเลขบัตรประจำตัวประชาชน/เลขทะเบียนนิติบุคคล", key: "c" },
              { header: "CIF", key: "d" },

            ]}
            showNo
            showAction={false}
            showEdit={false}
            showPagging={false}
          />
        </div> */}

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
