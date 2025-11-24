import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import { Button } from "../../../component/ui/button.component";
import DataTable from "../../../component/ui/datatable.component";
import DatePickerComponent from "../../../component/ui/datepicker.component";
import InputText from "../../../component/ui/inputtext.component";
import Layout from "../../../component/ui/layout.component";
import LoadingPopup from "../../../component/ui/loading.component";
import Panel from "../../../component/ui/panel.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import MasterService from "../../../service/master.service";
import {
  IAssetTypeMaster,
  IAssetTypeMasterPayload,
  IDepositAccountType,
  IDepositAccountTypePayload,
  IInventoryGoodsTypeMaster,
  IInventoryGoodsTypeMasterPayload,
  IMachineDocumentTypeId,
  ITreeTypeMaster,
  ITreeTypeMasterPayload,
  IMachineDocumentTypeIdPayload,
  IInventoryGoodsUnitMaster,
  IInventoryGoodsUnitMasterPayload,
} from "../../../model/master/masterdata.model";

interface IFormData {
  cbsAssetCode: string;
  cbsAssetName: string;
  displayText: string;

  cbsAccountType: string;
  dbdDepositAccountTypeCode: string;
  dbdDepositAccountTypeName: string;

  dbdMachineDocumentTypeCode: string;
  dbdMachineDocumentTypeName: string;

  cbsTreeTypeCode: string;
  cbsTreeTypeName: string;
  dbdTreeTypeCode: string;
  dbdTreeTypeName: string;

  dbdInventoryGoodsTypeCode: string;
  dbdInventoryGoodsTypeName: string;

  dbdInventoryGoodsUnitCode: string;
  dbdInventoryGoodsUnitName: string;
}
const CollateralData: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const popupRefUser = useRef<IPopupRef>(null);

  const [assetData, setAssetData] = useState<IAssetTypeMaster[]>([]);
  const [depositData, setDepositData] = useState<IDepositAccountType[]>([]);
  const [machineData, setMachineData] = useState<IMachineDocumentTypeId[]>([]);
  const [treeData, setTreeData] = useState<ITreeTypeMaster[]>([]);
  const [inventoryGoodsTypeData, setInventoryGoodsTypeData] = useState<
    IInventoryGoodsTypeMaster[]
  >([]);

  const [inventoryGoodsUnitMaster, setInventoryGoodsUnitMaster] = useState<
    IInventoryGoodsUnitMaster[]
  >([]);
  const [formData, setFormData] = useState<IFormData>({
    cbsAssetCode: "",
    cbsAssetName: "",
    displayText: "",

    cbsAccountType: "",
    dbdDepositAccountTypeCode: "",
    dbdDepositAccountTypeName: "",

    dbdMachineDocumentTypeCode: "",
    dbdMachineDocumentTypeName: "",

    cbsTreeTypeCode: "",
    cbsTreeTypeName: "",
    dbdTreeTypeCode: "",
    dbdTreeTypeName: "",

    dbdInventoryGoodsTypeCode: "",
    dbdInventoryGoodsTypeName: "",

    dbdInventoryGoodsUnitCode: "",
    dbdInventoryGoodsUnitName: "",
  });

  useEffect(() => {
    MasterService.getAssetTypeMaster()
      .then((res) => {
        console.log(res);
        setAssetData(res);
      })
      .catch((err) => {})
      .finally(() => {
        setLoading(false);
      });

    MasterService.getDepositAccountType()
      .then((res) => {
        console.log(res);
        setDepositData(res);
      })
      .catch((err) => {
        alert(`Warning: ${err}`);
      })
      .finally(() => {
        setLoading(false);
      });

    MasterService.getMachine()
      .then((res) => {
        console.log(res);
        setMachineData(res);
      })
      .catch((err) => {
        alert(`Warning: ${err}`);
      })
      .finally(() => {
        setLoading(false);
      });

    MasterService.getTreeTypeMaster()
      .then((res) => {
        console.log(res);
        setTreeData(res);
      })
      .catch((err) => {
        alert(`Warning: ${err}`);
      })
      .finally(() => {
        setLoading(false);
      });

    MasterService.getInventoryGoodsTypeMaster()
      .then((res) => {
        console.log(res);
        setInventoryGoodsTypeData(res);
      })
      .catch((err) => {
        alert(`Warning: ${err}`);
      })
      .finally(() => {
        setLoading(false);
      });

    MasterService.getInventoryGoodsUnitMaster()
      .then((res) => {
        console.log(res);
        setInventoryGoodsUnitMaster(res);
      })
      .catch((err) => {
        alert(`Warning: ${err}`);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveAsset = () => {
    const { cbsAssetCode, cbsAssetName, displayText } = formData;
    if (!cbsAssetCode || !cbsAssetName || displayText) {
      alert("กรุณากรอกรหัสพนักงานและเลือกบทบาท");
      return;
    }


    const AssetTypeMasterpayload: IAssetTypeMasterPayload = {
      assetTypeId: 0,
      cbsAssetCode: formData.cbsAssetCode,
      cbsAssetName: formData.cbsAssetName,
      displayText: formData.displayText,
      isActive: false,
    };

    console.log("payload: ", AssetTypeMasterpayload);

    MasterService.postAssetTypeMaster(AssetTypeMasterpayload)
      .then((res) => {
        alert("บันทึกข้อมูลเรียบร้อย");
        popupRefUser.current?.closePopup();
        handleChange("displayText", "");
        handleChange("cbsAssetName", "");
        handleChange("cbsAssetCode", "");
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      });
  };

  const handleEditAssetData = (row: IAssetTypeMaster) => {
    MasterService.getAssetTypeMasterById(row.assetTypeId)
      .then((res) => {
        handleChange("cbsAssetCode", res.cbsAssetCode);
        handleChange("cbsAssetName", res.cbsAssetName);
        handleChange("displayText", res.displayText);
        popupRefUser.current?.openPopup();
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการดึงข้อมูลผู้ใช้งาน");
      });
  };

  const handleSaveDeposit = () => {
    const {
      cbsAccountType,
      dbdDepositAccountTypeCode,
      dbdDepositAccountTypeName,
    } = formData;
    if (
      !cbsAccountType ||
      !dbdDepositAccountTypeCode ||
      !dbdDepositAccountTypeName
    ) {
      alert("กรุณากรอกข้อมูล");
      return;
    }

    const DepositAccountTypepayload: IDepositAccountTypePayload = {
      cbsAccountType: formData.cbsAccountType,
      dbdDepositAccountTypeCode: formData.cbsAssetCode,
      dbdDepositAccountTypeName: formData.cbsAssetName,
      depositAccountTypeId: 0,
      isActive: false,
    };

    console.log("payload: ", DepositAccountTypepayload);

    MasterService.postDepositAccountType(DepositAccountTypepayload)
      .then((res) => {
        alert("บันทึกข้อมูลเรียบร้อย");
        popupRefUser.current?.closePopup();
        handleChange("cbsAccountType", "");
        handleChange("dbdDepositAccountTypeCode", "");
        handleChange("dbdDepositAccountTypeName", "");
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      });
  };

  const handleSaveMachine = () => {
    const { dbdMachineDocumentTypeCode, dbdMachineDocumentTypeName } = formData;
    if (!dbdMachineDocumentTypeCode || !dbdMachineDocumentTypeName) {
      alert("กรุณากรอกข้อมูล");
      return;
    }

    const MachineDocumentTypeIdPayload: IMachineDocumentTypeIdPayload = {
      dbdMachineDocumentTypeCode: formData.dbdMachineDocumentTypeCode,
      dbdMachineDocumentTypeName: formData.dbdMachineDocumentTypeName,
      machineDocumentTypeId: 0,
      isActive: false,
    };

    console.log("payload: ", MachineDocumentTypeIdPayload);

    MasterService.postMachine(MachineDocumentTypeIdPayload)
      .then((res) => {
        alert("บันทึกข้อมูลเรียบร้อย");
        popupRefUser.current?.closePopup();
        handleChange("dbdMachineDocumentTypeCode", "");
        handleChange("dbdMachineDocumentTypeName", "");
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      });
  };

  const handleSaveTree = () => {
    const {
      cbsTreeTypeCode,
      cbsTreeTypeName,
      dbdTreeTypeCode,
      dbdTreeTypeName,
    } = formData;
    if (
      !cbsTreeTypeCode ||
      !cbsTreeTypeName ||
      !dbdTreeTypeCode ||
      !dbdTreeTypeName
    ) {
      alert("กรุณากรอกข้อมูล");
      return;
    }

    const TreeTypeMasterPayload: ITreeTypeMasterPayload = {
      cbsTreeTypeCode: formData.cbsTreeTypeCode,
      cbsTreeTypeName: formData.cbsTreeTypeName,
      dbdTreeTypeCode: formData.dbdTreeTypeCode,
      dbdTreeTypeName: formData.dbdTreeTypeName,
      isActive: false,
      treeTypeId: 0,
    };

    console.log("payload: ", TreeTypeMasterPayload);

    MasterService.postTreeTypeMaster(TreeTypeMasterPayload)
      .then((res) => {
        alert("บันทึกข้อมูลเรียบร้อย");
        popupRefUser.current?.closePopup();
        handleChange("cbsTreeTypeCode", "");
        handleChange("cbsTreeTypeName", "");
        handleChange("dbdTreeTypeCode", "");
        handleChange("dbdTreeTypeName", "");
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      });
  };

  const handleSaveInventoryGoods = () => {
    const { dbdInventoryGoodsTypeCode, dbdInventoryGoodsTypeName } = formData;
    if (!dbdInventoryGoodsTypeCode || !dbdInventoryGoodsTypeName) {
      alert("กรุณากรอกข้อมูล");
      return;
    }

    const InventoryGoodsTypeMasterPayload: IInventoryGoodsTypeMasterPayload = {
      dbdInventoryGoodsTypeCode: formData.dbdInventoryGoodsTypeCode,
      dbdInventoryGoodsTypeName: formData.dbdInventoryGoodsTypeName,
      isActive: false,
      inventoryGoodsTypeId: 0,
    };

    console.log("payload: ", InventoryGoodsTypeMasterPayload);

    MasterService.postInventoryGoodsTypeMaster(InventoryGoodsTypeMasterPayload)
      .then((res) => {
        alert("บันทึกข้อมูลเรียบร้อย");
        popupRefUser.current?.closePopup();
        handleChange("dbdInventoryGoodsTypeName", "");
        handleChange("dbdInventoryGoodsTypeCode", "");
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      });
  };

  const handleSaveInventoryGoodsUnit = () => {
    const { dbdInventoryGoodsUnitCode, dbdInventoryGoodsUnitName } = formData;
    if (!dbdInventoryGoodsUnitCode || !dbdInventoryGoodsUnitName) {
      alert("กรุณากรอกข้อมูล");
      return;
    }

    const InventoryGoodsUnitMasterPayload: IInventoryGoodsUnitMasterPayload = {
      dbdInventoryGoodsUnitCode: formData.dbdInventoryGoodsUnitCode,
      dbdInventoryGoodsUnitName: formData.dbdInventoryGoodsUnitName,
      isActive: false,
      inventoryGoodsUnitId: 0,
    };

    console.log("payload: ", InventoryGoodsUnitMasterPayload);

    MasterService.postInventoryGoodsUnitMaster(InventoryGoodsUnitMasterPayload)
      .then((res) => {
        alert("บันทึกข้อมูลเรียบร้อย");
        popupRefUser.current?.closePopup();
        handleChange("dbdInventoryGoodsTypeName", "");
        handleChange("dbdInventoryGoodsTypeCode", "");
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      });
  };
  return (
    <div>
      <LoadingPopup open={loading} />
      <Layout header="การจัดการ Master Data | ข้อมูลหลักประกัน">
        {!loading && (
          <>
            <div className="space-y-8">
              <Panel header="ประเภทหลักประกัน">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทหลักประกัน">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุชื่อประเภทหลักประกัน"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทหลักประกัน"
                  ref={popupRefUser}
                  onClose={() => {
                    handleChange("displayText", "");
                    handleChange("cbsAssetName", "");
                    handleChange("cbsAssetCode", "");
                  }}
                >
                  <div className="w-[761px]">
                    <div className="flex flex-wrap gap-4 mx-8">
                      <BaseForm label="รหัสหลัประกัน">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุรหัสหลัประกัน"
                            value={formData.cbsAssetCode}
                            maxLength={50}
                            onChange={(e) => {
                              handleChange("cbsAssetCode", e);
                            }}
                          />
                        </div>
                      </BaseForm>

                      <BaseForm label="ประเภทหลักประกัน">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุประเภทหลักประกัน"
                            value={formData.cbsAssetName}
                            maxLength={50}
                            onChange={(e) => handleChange("cbsAssetName", e)}
                          />
                        </div>
                      </BaseForm>

                      <BaseForm label="ข้อความแสดงผล">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุข้อความแสดงผล"
                            value={formData.displayText}
                            maxLength={50}
                            onChange={(e) => handleChange("displayText", e)}
                          />
                        </div>
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                            handleChange("displayText", "");
                            handleChange("cbsAssetName", "");
                            handleChange("cbsAssetCode", "");
                          }}
                        />
                        <Button text="บันทึก" onClick={handleSaveAsset} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการประเภทหลักประกัน"
                  // addButtonText="เพิ่ม"
                  // showAdd
                  showAction
                  showEdit
                  // showDelete
                  // addMode="function"
                  // addFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={handleEditAssetData}
                  data={assetData}
                  columns={[
                    {
                      header: "รหัส",
                      key: "cbsAssetCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ประเภทหลักประกัน",
                      key: "cbsAssetName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ข้อความแสดงผล",
                      key: "displayText",
                      class: "whitespace-nowrap",
                    },

                    {
                      header: "สร้างโดย",
                      key: "createBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "createDate",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "updateDate",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "updateBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สถานะ",
                      key: "isActive",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              <Panel header="ประเภทบัญชีเงินฝาก">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทบัญชีเงินฝาก">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุชื่อประเภทบัญชีเงินฝาก"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทบัญชีเงินฝาก"
                  ref={popupRefUser}
                  onClose={() => {
                    handleChange("dbdDepositAccountTypeCode", "");
                    handleChange("cbsAccountType", "");
                    handleChange("dbdDepositAccountTypeName", "");
                  }}
                >
                  <div className="w-[761px]">
                    <div className="flex flex-wrap gap-4 mx-8">
                      <BaseForm label="รหัสประเภทบัญชีเงินฝาก">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุรหัสประเภทบัญชีเงินฝาก"
                            value={formData.dbdDepositAccountTypeCode}
                            maxLength={50}
                            onChange={(e) => {
                              handleChange("dbdDepositAccountTypeCode", e);
                            }}
                          />
                        </div>
                      </BaseForm>

                      <BaseForm label="ประเภทบัญชีเงินฝาก">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุประเภทบัญชีเงินฝาก"
                            value={formData.cbsAccountType}
                            maxLength={50}
                            onChange={(e) => handleChange("cbsAccountType", e)}
                          />
                        </div>
                      </BaseForm>

                      <BaseForm label="ชื่อบัญชีเงินฝาก">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุชื่อบัญชีเงินฝาก"
                            value={formData.dbdDepositAccountTypeName}
                            maxLength={50}
                            onChange={(e) =>
                              handleChange("dbdDepositAccountTypeName", e)
                            }
                          />
                        </div>
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                            handleChange("dbdDepositAccountTypeCode", "");
                            handleChange("cbsAccountType", "");
                            handleChange("dbdDepositAccountTypeName", "");
                          }}
                        />
                        <Button text="บันทึก" onClick={handleSaveDeposit} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการประเภทบัญชีเงินฝาก"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={() => {}}
                  deleteMode="function"
                  deleteFunction={() => {}}
                  data={depositData}
                  columns={[
                    {
                      header: "รหัส",
                      key: "dbdDepositAccountTypeCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ประเภทบัญชีเงินฝาก",
                      key: "cbsAccountType",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ชื่อบัญชีเงินฝาก",
                      key: "dbdDepositAccountTypeName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สร้างโดย",
                      key: "createBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "createDate",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "updateBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "updateDate",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              {/* getby Failed */}
              <Panel header="ประเภทเครื่องจักร">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทเครื่องจักร">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทเครื่องจักร"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทเครื่องจักร"
                  ref={popupRefUser}
                  onClose={() => {
                    handleChange("dbdMachineDocumentTypeCode", "");
                    handleChange("dbdMachineDocumentTypeName", "");
                  }}
                >
                  <div className="w-[761px]">
                    <div className="flex flex-wrap gap-4 mx-8">
                      <BaseForm label="รหัสเครื่องจักร">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุรหัสบัญชีสินค้าคงคลัง"
                            value={formData.dbdMachineDocumentTypeCode}
                            maxLength={6}
                            onChange={(e) =>
                              handleChange("dbdMachineDocumentTypeCode", e)
                            }
                          />
                        </div>
                      </BaseForm>

                      <BaseForm label="ประเภทเครื่องจักร">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุประเภทเครื่องจักร"
                            value={formData.dbdMachineDocumentTypeName}
                            maxLength={50}
                            onChange={(e) =>
                              handleChange("dbdMachineDocumentTypeName", e)
                            }
                          />
                        </div>
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                            handleChange("dbdMachineDocumentTypeCode", "");
                            handleChange("dbdMachineDocumentTypeName", "");
                          }}
                        />
                        <Button text="บันทึก" onClick={handleSaveMachine} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการประเภทเครื่องจักร"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={() => {}}
                  deleteMode="function"
                  deleteFunction={() => {}}
                  data={machineData}
                  columns={[
                    {
                      header: "รหัส",
                      key: "dbdMachineDocumentTypeCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ประเภทเครื่องจักร",
                      key: "dbdMachineDocumentTypeName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สร้างโดย",
                      key: "createBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "createDate",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "updateBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "updateDate",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              <Panel header="ประเภทลัญชีพันธุ์ไม้">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทลัญชีพันธุ์ไม้">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทลัญชีพันธุ์ไม้"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทบัญชีพันธุ์ไม้"
                  ref={popupRefUser}
                  onClose={() => {
                    handleChange("cbsTreeTypeCode", "");
                    handleChange("cbsTreeTypeName", "");
                    handleChange("dbdTreeTypeCode", "");
                    handleChange("dbdTreeTypeName", "");
                  }}
                >
                  <div className="w-[761px]">
                    <div className="flex flex-wrap gap-4 mx-8">
                      <BaseForm label="รหัสCBS:ประเภทบัญชีพันธุ์ไม้">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุรหัสCBS:ประเภทบัญชีพันธุ์ไม้"
                            value={formData.cbsTreeTypeCode}
                            maxLength={5}
                            onChange={(e) => {
                              handleChange("cbsTreeTypeCode", e);
                            }}
                          />
                        </div>
                      </BaseForm>

                      <BaseForm label="ชื่อCBS:บัญชีพันธุ์ไม้">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุชื่อCBS:บัญชีพันธุ์ไม้"
                            value={formData.cbsTreeTypeName}
                            maxLength={50}
                            onChange={(e) => handleChange("cbsTreeTypeName", e)}
                          />
                        </div>
                      </BaseForm>

                      <BaseForm label="รหัสDBD:ประเภทบัญชีพันธุ์ไม้">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุรหัสDBD:ประเภทบัญชีพันธุ์ไม้"
                            value={formData.dbdTreeTypeCode}
                            maxLength={5}
                            onChange={(e) => handleChange("dbdTreeTypeCode", e)}
                          />
                        </div>
                      </BaseForm>

                      <BaseForm label="ชื่อDBD:ประเภทบัญชีพันธุ์ไม้">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุชื่อDBD:ประเภทบัญชีพันธุ์ไม้"
                            value={formData.dbdTreeTypeName}
                            maxLength={50}
                            onChange={(e) => handleChange("dbdTreeTypeName", e)}
                          />
                        </div>
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                            handleChange("cbsTreeTypeCode", "");
                            handleChange("cbsTreeTypeName", "");
                            handleChange("dbdTreeTypeCode", "");
                            handleChange("dbdTreeTypeName", "");
                          }}
                        />
                        <Button text="บันทึก" onClick={handleSaveTree} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการประเภทลัญชีพันธุ์ไม้"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={() => {}}
                  deleteMode="function"
                  deleteFunction={() => {}}
                  data={treeData}
                  columns={[
                    {
                      header: "รหัสcbs",
                      key: "cbsTreeTypeCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ประเภทบัญชีพันธุ์ไม้(CBS)",
                      key: "cbsTreeTypeName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "รหัสdbd",
                      key: "dbdTreeTypeCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ประเภทบัญชีพันธุ์ไม้(DBD)",
                      key: "dbdTreeTypeName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สร้างโดย",
                      key: "createBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "createDate",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "updateBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "updateDate",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              <Panel header="ประเภทบัญชีสินค้าคงคลัง">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทบัญชีสินค้าคงคลัง">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทบัญชีสินค้าคงคลัง"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทบัญชีสินค้าคงคลัง"
                  ref={popupRefUser}
                  onClose={() => {
                    handleChange("dbdInventoryGoodsTypeCode", "");
                    handleChange("dbdInventoryGoodsTypeName", "");
                  }}
                >
                  <div className="w-[761px]">
                    <div className="flex flex-wrap gap-4 mx-8">
                      <BaseForm label="รหัสบัญชีสินค้าคงคลัง">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุรหัสบัญชีสินค้าคงคลัง"
                            value={formData.dbdInventoryGoodsTypeCode}
                            maxLength={4}
                            onChange={(e) =>
                              handleChange("dbdInventoryGoodsTypeCode", e)
                            }
                          />
                        </div>
                      </BaseForm>

                      <BaseForm label="ประเภทบัญชีสินค้าคงคลัง">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุชื่อประเภทบัญชีสินค้าคงคลัง"
                            value={formData.dbdInventoryGoodsTypeName}
                            maxLength={50}
                            onChange={(e) =>
                              handleChange("dbdInventoryGoodsTypeName", e)
                            }
                          />
                        </div>
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                          }}
                        />
                        <Button
                          text="บันทึก"
                          onClick={handleSaveInventoryGoods}
                        />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการประเภทบัญชีสินค้าคงคลัง"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={() => {}}
                  deleteMode="function"
                  deleteFunction={() => {}}
                  data={inventoryGoodsTypeData}
                  columns={[
                    {
                      header: "รหัส",
                      key: "dbdInventoryGoodsTypeCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ประเภทบัญชีสินค้าคงคลัง",
                      key: "dbdInventoryGoodsTypeName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สร้างโดย",
                      key: "createBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "createDate",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "updateBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "updateDate",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              <Panel header="หน่วยนับสินค้าคงคลัง">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="หน่วยนับสินค้าคงคลัง">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุหน่วยนับสินค้าคงคลัง"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลหน่วยนับสินค้าคงคลัง"
                  ref={popupRefUser}
                  onClose={() => {
                    handleChange("dbdInventoryGoodsUnitCode", "");
                    handleChange("dbdInventoryGoodsUnitName", "");
                  }}
                >
                  <div className="w-[761px]">
                    <div className="flex gap-4 mx-8">
                      <BaseForm label="รหัสหน่วยนับสินค้าคงคลัง">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุรหัสหน่วยนับสินค้าคงคลัง"
                            value={formData.dbdInventoryGoodsUnitCode}
                            maxLength={4}
                            onChange={(e) =>
                              handleChange("dbdInventoryGoodsUnitCode", e)
                            }
                          />
                        </div>
                      </BaseForm>

                      <BaseForm label="หน่วยนับสินค้าคงคลัง">
                        <div className="w-[330px]">
                          <InputText
                            placeholder="ระบุรหัสบัญชีสินค้าคงคลัง"
                            value={formData.dbdInventoryGoodsUnitName}
                            maxLength={50}
                            onChange={(e) =>
                              handleChange("dbdInventoryGoodsUnitName", e)
                            }
                          />
                        </div>
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                            handleChange("dbdInventoryGoodsUnitCode", "");
                            handleChange("dbdInventoryGoodsUnitName", "");
                          }}
                        />
                        <Button
                          text="บันทึก"
                          onClick={handleSaveInventoryGoodsUnit}
                        />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการหน่วยนับสินค้าคงคลัง"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={() => {}}
                  deleteMode="function"
                  deleteFunction={() => {}}
                  data={inventoryGoodsUnitMaster}
                  columns={[
                    {
                      header: "รหัส",
                      key: "dbdInventoryGoodsUnitCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "หน่วยนับสินค้าคงคลัง",
                      key: "dbdInventoryGoodsUnitName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สร้างโดย",
                      key: "createBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "createDate",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "updateBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "updateDate",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              <Panel header="ประเภทสิรค้าการเช่า">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทสิรค้าการเช่า">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทสิรค้าการเช่า"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทสิรค้าการเช่า"
                  ref={popupRefUser}
                  onClose={() => {}}
                >
                  <div className="w-[761px]">
                    <div className="flex gap-4 mx-8">
                      <BaseForm label="วันหยุด">
                        <div className="w-[266px]">
                          <DatePickerComponent />
                        </div>
                      </BaseForm>

                      <BaseForm label="ประเภทสิรค้าการเช่า">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภทสิรค้าการเช่า"
                            value={""}
                            maxLength={11}
                            onChange={(val: string) => {}}
                          />
                        </div>
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                          }}
                        />
                        <Button text="บันทึก" onClick={() => {}} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการประเภทสิรค้าการเช่า"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={() => {}}
                  deleteMode="function"
                  deleteFunction={() => {}}
                  data={[]}
                  columns={[
                    {
                      header: "วันที่",
                      key: "employeeAccountCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ประเภทสิรค้าการเช่า",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สร้างโดย",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              <Panel header="ประเภทรถ">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทรถ">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทรถ"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทรถ"
                  ref={popupRefUser}
                  onClose={() => {}}
                >
                  <div className="w-[761px]">
                    <div className="flex gap-4 mx-8">
                      <BaseForm label="วันหยุด">
                        <div className="w-[266px]">
                          <DatePickerComponent />
                        </div>
                      </BaseForm>

                      <BaseForm label="ประเภทรถ">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภทรถ"
                            value={""}
                            maxLength={11}
                            onChange={(val: string) => {}}
                          />
                        </div>
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                          }}
                        />
                        <Button text="บันทึก" onClick={() => {}} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการประเภทรถ"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={() => {}}
                  deleteMode="function"
                  deleteFunction={() => {}}
                  data={[]}
                  columns={[
                    {
                      header: "วันที่",
                      key: "employeeAccountCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ประเภทรถ",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สร้างโดย",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              <Panel header="ประเภทสิ่งปลูกสร้าง">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทสิ่งปลูกสร้าง">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทสิ่งปลูกสร้าง"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทสิ่งปลูกสร้าง"
                  ref={popupRefUser}
                  onClose={() => {}}
                >
                  <div className="w-[761px]">
                    <div className="flex gap-4 mx-8">
                      <BaseForm label="วันหยุด">
                        <div className="w-[266px]">
                          <DatePickerComponent />
                        </div>
                      </BaseForm>

                      <BaseForm label="ประเภทสิ่งปลูกสร้าง">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภทสิ่งปลูกสร้าง"
                            value={""}
                            maxLength={11}
                            onChange={(val: string) => {}}
                          />
                        </div>
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                          }}
                        />
                        <Button text="บันทึก" onClick={() => {}} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการประเภทสิ่งปลูกสร้าง"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={() => {}}
                  deleteMode="function"
                  deleteFunction={() => {}}
                  data={[]}
                  columns={[
                    {
                      header: "วันที่",
                      key: "employeeAccountCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ประเภทสิ่งปลูกสร้าง",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สร้างโดย",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              <Panel header="ประเภทสัตว์พาหนะ">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทสัตว์พาหนะ">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทสัตว์พาหนะ"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลผู้ใช้งาน"
                  ref={popupRefUser}
                  onClose={() => {}}
                >
                  <div className="w-[761px]">
                    <div className="flex gap-4 mx-8">
                      <BaseForm label="วันหยุด">
                        <div className="w-[266px]">
                          <DatePickerComponent />
                        </div>
                      </BaseForm>

                      <BaseForm label="ประเภทสัตว์พาหนะ">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภทสัตว์พาหนะ"
                            value={""}
                            maxLength={11}
                            onChange={(val: string) => {}}
                          />
                        </div>
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                          }}
                        />
                        <Button text="บันทึก" onClick={() => {}} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการประเภทสัตว์พาหนะ"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={() => {}}
                  deleteMode="function"
                  deleteFunction={() => {}}
                  data={[]}
                  columns={[
                    {
                      header: "วันที่",
                      key: "employeeAccountCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ประเภทสัตว์พาหนะ",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สร้างโดย",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              <Panel header="ประเภททรัพย์สินทางปัญญา">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภททรัพย์สินทางปัญญา">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภททรัพย์สินทางปัญญา"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภททรัพย์สินทางปัญญา"
                  ref={popupRefUser}
                  onClose={() => {}}
                >
                  <div className="w-[761px]">
                    <div className="flex gap-4 mx-8">
                      <BaseForm label="วันหยุด">
                        <div className="w-[266px]">
                          <DatePickerComponent />
                        </div>
                      </BaseForm>

                      <BaseForm label="ประเภททรัพย์สินทางปัญญา">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภททรัพย์สินทางปัญญา"
                            value={""}
                            maxLength={11}
                            onChange={(val: string) => {}}
                          />
                        </div>
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                          }}
                        />
                        <Button text="บันทึก" onClick={() => {}} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการประเภททรัพย์สินทางปัญญา"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={() => {}}
                  deleteMode="function"
                  deleteFunction={() => {}}
                  data={[]}
                  columns={[
                    {
                      header: "วันที่",
                      key: "employeeAccountCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ประเภททรัพย์สินทางปัญญา",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สร้างโดย",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>
            </div>
          </>
        )}
      </Layout>
    </div>
  );
};

export default CollateralData;
