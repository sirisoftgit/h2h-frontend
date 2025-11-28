import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
    IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
    IBaacProvinceOfficeMaster,
    IBaacProvinceOfficeMasterPayload,
    IBaacRegionMaster
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import Dropdown from "../../../component/ui/dropdown.component";

interface IFormData {
    baacProvinceOfficeId: number;
    orgProvinceOfficeCode: string;
    provinceOfficeName: string;
    provinceOfficeCode: string;
    baacRegionId: number;
}

export const BaacProvinceMaster: React.FC = () => {
    const popupRef = useRef<IPopupRef>(null);
    const [formData, setFormData] = useState<IFormData>({
        baacProvinceOfficeId: 0,
        orgProvinceOfficeCode: "",
        provinceOfficeName: "",
        provinceOfficeCode: "",
        baacRegionId: 0,
    });

    const [mode, setMode] = useState<"add" | "edit">("add");
    const [editTarget, setEditTarget] = useState<IBaacProvinceOfficeMaster>({
        baacBranchMaster: [],
        baacProvinceOfficeId: 0,
        baacRegionId: 0,
        baacRegionMaster: {},
        createBy: 0,
        createDate: "",
        isActive: false,
        isDelete: false,
        orgProvinceOfficeCode: "",
        provinceOfficeCode: "",
        provinceOfficeName: "",
        updateBy: 0,
        updateDate: "",
    });

    const [baacProvinceMasterData, setBaacProvinceMasterData] =
        useState<IBaacProvinceOfficeMaster[]>([]);
    const [regionList, setRegionList] = useState<IBaacRegionMaster[]>([]);

    const [searchText, setSearchText] = useState("");

    useEffect(() => {
        handleGetData();
        getRegionMaster();
    }, []);

    const handleGetData = () => {
        MasterService.getBaacProvinceMaster()
            .then((res) => {
                console.log(res);
                setBaacProvinceMasterData(res);
            })
            .catch((err) => { })
            .finally(() => { });
    };

    const getRegionMaster = () => {
        MasterService.getBaacRegionMaster()
            .then((res) => {
                setRegionList(res);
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
                setBaacProvinceMasterData(res);
            })
            .catch((err) => { })
            .finally(() => { });
    };

    const handleReset = () => {
        setSearchText("");
        handleGetData();
    };

    const handleSave = () => {
        const payload: IBaacProvinceOfficeMasterPayload = {
            baacProvinceOfficeId: 0,
            orgProvinceOfficeCode: "",
            provinceOfficeCode: "",
            provinceOfficeName: "",
            baacRegionId: 0,
        };

        if (mode === "add") {
            payload.orgProvinceOfficeCode = formData.orgProvinceOfficeCode;
            payload.provinceOfficeCode = formData.provinceOfficeCode;
            payload.provinceOfficeName = formData.provinceOfficeName;
            payload.baacRegionId = formData.baacRegionId;

            MasterService.postBaacProvinceMaster(payload)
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
            payload.orgProvinceOfficeCode = formData.orgProvinceOfficeCode;
            payload.provinceOfficeCode = formData.provinceOfficeCode;
            payload.provinceOfficeName = formData.provinceOfficeName;
            payload.baacRegionId = formData.baacRegionId;

            MasterService.putBaacProvinceMaster(payload)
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
                        <label>ข้อมูล สนจ</label>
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
                            <BaseForm label="รหัสองกรค์ระดับจังหวัด">
                                <InputText
                                    placeholder="รหัสองกรค์ระดับจังหวัด"
                                    value={formData.orgProvinceOfficeCode}
                                    maxLength={11}
                                    onChange={(val: string) => {
                                        handleChange("orgProvinceOfficeCode", val);
                                    }}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-full">
                            <BaseForm label="ชื่อสนจ.">
                                <InputText
                                    placeholder="ชื่อสนจ."
                                    value={formData.provinceOfficeName}
                                    maxLength={11}
                                    onChange={(val: string) => {
                                        handleChange("provinceOfficeName", val);
                                    }}
                                />
                            </BaseForm>
                        </div>
                    </div>

                    <div className="flex flex-row- gap-4 mx-8 mt-6">
                        <div className="w-full">
                            <BaseForm label="รหัสสนจ.">
                                <InputText
                                    placeholder="รหัสสนจ."
                                    value={formData.provinceOfficeCode}
                                    maxLength={11}
                                    onChange={(val: string) => {
                                        handleChange("provinceOfficeCode", val);
                                    }}
                                />
                            </BaseForm>
                        </div>

                        <div className="w-full">
                            <BaseForm label="ชื่อภาค">
                                <Dropdown
                                    placeholder="เลือกภาค"
                                    data={regionList}
                                    value={formData.baacRegionId}
                                    labelKey="regionName"
                                    valueKey="baacRegionId"
                                    onChange={(val) => {
                                        handleChange("baacRegionId", val);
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
                                    handleChange("orgProvinceOfficeCode", "");
                                    handleChange("provinceOfficeName", "");
                                    handleChange("provinceOfficeCode", "");
                                    handleChange("baacRegionId", 0);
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

            <DataTable<IBaacProvinceOfficeMaster>
                header="รายการ สนจ."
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
                        orgProvinceOfficeCode: "",
                        provinceOfficeName: "",
                        provinceOfficeCode: "",
                        baacRegionId: 0,
                    });
                    popupRef.current?.openPopup();
                }}
                editMode="function"
                editFunction={(data: IBaacProvinceOfficeMaster, index) => {
                    setMode("edit");
                    setEditTarget(data);
                    setFormData({
                        baacProvinceOfficeId: data.baacProvinceOfficeId,
                        orgProvinceOfficeCode: data.orgProvinceOfficeCode,
                        provinceOfficeName: data.provinceOfficeName,
                        provinceOfficeCode: data.provinceOfficeCode,
                        baacRegionId: data.baacRegionId,
                    });
                    popupRef.current?.openPopup();
                }}
                deleteMode="function"
                deleteFunction={(data: IBaacProvinceOfficeMasterPayload, index) => {
                    handleDelete(data.baacProvinceOfficeId);
                }}
                data={baacProvinceMasterData}
                columns={[
                    {
                        header: "รหัสองค์กรระดับจังหวัด",
                        key: "orgProvinceOfficeCode",
                        class: "whitespace-nowrap",
                    },
                    {
                        header: "ชื่อ สนจ.",
                        key: "provinceOfficeName",
                        class: "whitespace-nowrap",
                    },
                    {
                        header: "รหัส สนจ.",
                        key: "provinceOfficeCode",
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
