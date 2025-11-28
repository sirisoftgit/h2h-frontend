import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
    IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
    IBaacBranchMaster,
    IBaacBranchMasterPayload,
    IBaacProvinceOfficeMaster,
    IBaacProvinceOfficeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import Dropdown from "../../../component/ui/dropdown.component";

interface IFormData {
    orgBranchCode: string;
    branchName: string;
    branchCode: string;
    baacProvinceOfficeId: number;
    baacBranchId: number;
}

export const BaacBranchMaster: React.FC = () => {
    const popupRef = useRef<IPopupRef>(null);
    const [formData, setFormData] = useState<IFormData>({
        orgBranchCode: "",
        branchName: "",
        branchCode: "",
        baacProvinceOfficeId: 0,
        baacBranchId: 0,
    });

    const [mode, setMode] = useState<"add" | "edit">("add");
    const [editTarget, setEditTarget] = useState<IBaacBranchMaster>({
        orgBranchCode: "",
        branchName: "",
        branchCode: "",
        baacBranchId: 0,
        baacProvinceOfficeId: 0,
        baacProvinceOfficeMaster: {},
        createBy: 0,
        createDate: "",
        isActive: false,
        isDelete: false,
        updateBy: 0,
        updateDate: "",
    });

    const [baacBranchMasterData, setBaacBranchMasterData] =
        useState<IBaacBranchMaster[]>([]);
    const [provinceOfficeList, setProvinceOfficeList] = useState<IBaacProvinceOfficeMaster[]>([]);

    const [searchText, setSearchText] = useState("");

    useEffect(() => {
        handleGetData();
        getProvinceOfficeMaster();
    }, []);

    const handleGetData = () => {
        MasterService.getBaacBranchMaster()
            .then((res) => {
                console.log(res);
                setBaacBranchMasterData(res);
            })
            .catch((err) => { })
            .finally(() => { });
    };

    const getProvinceOfficeMaster = () => {
        MasterService.getBaacProvinceMaster()
            .then((res) => {
                console.log(res);
                setProvinceOfficeList(res);
            })
            .catch((err) => { })
            .finally(() => { });
    };

    const handleChange = (key: keyof IFormData, value: any) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const handleSearch = () => {
        const payload: IBaacProvinceOfficeMasterPayload = {
            baacProvinceOfficeId: 0,
            orgProvinceOfficeCode: "",
            provinceOfficeCode: "",
            provinceOfficeName: searchText,
            baacRegionId: 0,
        };

        MasterService.postBaacProvinceMasterByName(payload)
            .then((res: any) => {
                setBaacBranchMasterData(res);
            })
            .catch((err) => { })
            .finally(() => { });
    };

    const handleReset = () => {
        setSearchText("");
        handleGetData();
    };

    const handleSave = () => {
        const payload: IBaacBranchMasterPayload = {
            baacBranchId: 0,
            orgBranchCode: "",
            branchCode: "",
            branchName: "",
            baacProvinceOfficeId: 0,
        };

        if (mode === "add") {
            payload.orgBranchCode = formData.orgBranchCode;
            payload.branchCode = formData.branchCode;
            payload.branchName = formData.branchName;
            payload.baacProvinceOfficeId = formData.baacProvinceOfficeId;

            console.log("Payload:", payload)

            MasterService.postBaacBranchMaster(payload)
                .then(() => {
                    popupRef.current?.closePopup();
                    handleGetData();
                })
                .catch(() => {
                    //alert
                })
                .finally(() => { });
        } else {
            payload.baacProvinceOfficeId = editTarget.baacProvinceOfficeId;
            payload.orgBranchCode = formData.orgBranchCode;
            payload.branchCode = formData.branchCode;
            payload.branchName = formData.branchName;

            console.log("Payload:", payload)

            MasterService.putBaacBranchMaster(payload)
                .then(() => {
                    popupRef.current?.closePopup();
                    handleGetData();
                })
                .catch(() => { })
                .finally(() => { });
        }
    };

    const handleDelete = (id: any) => {
        MasterService.deleteBaacProvinceMasterById(id)
            .then(() => { handleGetData(); })
            .catch(() => { })
            .finally(() => { });
    };

    return (
        <>
            <div className="flex flex-col gap-4 ml-[35px] mr-[130px] mt-10">
                <div className="w-full">
                    <div className="text-start font-bold">
                        <label>ข้อมูล สาขา</label>
                    </div>
                    <div className="mt-2">
                        <InputText
                            placeholder="ระบุชื่อ"
                            value={searchText}
                            maxLength={11}
                            onChange={(val: string) => { setSearchText(val) }}
                        />
                    </div>
                </div>

                <div className="flex flex-row gap-2 justify-end">
                    <div className="w-[120px] h-[40px]">
                        <Button text="ล้าง" outline={true} onClick={handleReset} />
                    </div>
                    <div className="w-[120px] h-[40px]">
                        <Button text="ค้นหา" onClick={handleSearch} />
                    </div>
                </div>
            </div>

            <PopupDialog
                header="เพิ่ม สนจ."
                ref={popupRef}
                onClose={() => { }}
            >
                <div className="w-[761px]">
                    <div className="flex flex-row- gap-4 mx-8">
                        <div className="w-full">
                            <BaseForm label="รหัสองกรค์ระดับสาขา">
                                <InputText
                                    placeholder="รหัสองกรค์ระดับสาขา"
                                    value={formData.orgBranchCode}
                                    maxLength={11}
                                    onChange={(val: string) => {
                                        handleChange("orgBranchCode", val);
                                    }}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-full">
                            <BaseForm label="ชื่อสาขา">
                                <InputText
                                    placeholder="ชื่อสาขา"
                                    value={formData.branchName}
                                    maxLength={11}
                                    onChange={(val: string) => {
                                        handleChange("branchName", val);
                                    }}
                                />
                            </BaseForm>
                        </div>
                    </div>

                    <div className="flex flex-row- gap-4 mx-8 mt-6">
                        <div className="w-full">
                            <BaseForm label="รหัสสาขา">
                                <InputText
                                    placeholder="รหัสสาขา"
                                    value={formData.branchCode}
                                    maxLength={11}
                                    onChange={(val: string) => {
                                        handleChange("branchCode", val);
                                    }}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-full">
                            <BaseForm label="สนจ.">
                                <Dropdown
                                    placeholder="สนจ."
                                    data={provinceOfficeList}
                                    value={formData.baacProvinceOfficeId}
                                    labelKey="provinceOfficeName"
                                    valueKey="baacProvinceOfficeId"
                                    onChange={(val) => {
                                        handleChange("baacProvinceOfficeId", val);
                                    }}
                                />
                            </BaseForm>
                        </div>
                    </div>

                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                        <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                            <Button
                                text="ยกเลิก"
                                outline={true}
                                bgColor="black"
                                textColor="gray"
                                onClick={() => {
                                    popupRef.current?.closePopup();
                                    handleChange("orgBranchCode", "");
                                    handleChange("branchName", "");
                                    handleChange("branchCode", "");
                                    handleChange("baacProvinceOfficeId", 0);
                                }}
                            />
                            <Button
                                text="บันทึก"
                                onClick={() => {
                                    handleSave();
                                }}
                            />
                        </div>
                    </div>
                </div>
            </PopupDialog>

            <DataTable<IBaacBranchMaster>
                header="รายการ สาขา"
                addButtonText="เพิ่ม"
                showAdd
                showAction
                showEdit
                showDelete
                addMode="function"
                addFunction={() => {
                    setMode("add");
                    setFormData({
                        baacProvinceOfficeId: 0,
                        orgBranchCode: "",
                        branchName: "",
                        branchCode: "",
                        baacBranchId: 0,
                    });
                    popupRef.current?.openPopup();
                }}
                editMode="function"
                editFunction={(data: IBaacBranchMaster, index) => {
                    setMode("edit");
                    setEditTarget(data);
                    setFormData({
                        baacBranchId: data.baacBranchId,
                        orgBranchCode: data.orgBranchCode,
                        branchName: data.branchName,
                        branchCode: data.branchCode,
                        baacProvinceOfficeId: data.baacProvinceOfficeId,
                    });
                    popupRef.current?.openPopup();
                }}
                deleteMode="function"
                deleteFunction={(data: IBaacBranchMasterPayload, index) => {
                    handleDelete(data.baacBranchId);
                }}
                data={baacBranchMasterData}
                columns={[
                    {
                        header: "รหัสองค์กรระดับสาขา",
                        key: "orgBranchCode",
                        class: "whitespace-nowrap",
                    },
                    {
                        header: "ชื่อสาขา",
                        key: "branchName",
                        class: "whitespace-nowrap",
                    },
                    {
                        header: "รหัสสาขา",
                        key: "branchCode",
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
        </>
    );
};
