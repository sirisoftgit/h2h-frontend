import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IBaacRegionMaster,
  IBaacRegionMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";

interface IFormData {
  orgRegionCode: string;
  regionCode: string;
  regionName: string;
}

export const BaacRegionMaster: React.FC = () => {
  // const popupRef = useRef<IPopupRef>(null);
  // const [formData, setFormData] = useState<IFormData>({
  //   orgRegionCode: "",
  //   regionCode: "",
  //   regionName: "",
  // });

  // const [mode, setMode] = useState<"add" | "edit">("add");
  // const [editTarget, setEditTarget] = useState<IBaacRegionMaster>({
  //   baacRegionId: 0,
  //   orgRegionCode: "",
  //   regionCode: "",
  //   regionName: "",
  //   isActive: false,
  //   isDelete: false,
  //   createBy: 0,
  //   createDate: "",
  //   updateBy: 0,
  //   updateDate: "",
  //   baacProvinceOfficeMaster: [],
  // });

  // const [baacRegionMasterData, setBaacRegionMasterData] = useState<
  //   IBaacRegionMaster[]
  // >([]);

  // useEffect(() => {
  //   handleGetData();
  // }, []);

  // const handleGetData = () => {
  //   MasterService.getBaacRegionMaster()
  //     .then((res) => {
  //       console.log(res);
  //       setBaacRegionMasterData(res);
  //     })
  //     .catch((err) => {})
  //     .finally(() => {});
  // };

  // const handleChange = (key: keyof IFormData, value: any) => {
  //   setFormData((prev) => ({ ...prev, [key]: value }));
  // };

  // const handleSave = () => {
  //   const payload: IBaacRegionMasterPayload = {
  //     baacRegionId: 0,
  //     orgRegionCode: "",
  //     regionCode: "",
  //     regionName: "",
  //     isActive: false,
  //     baacProvinceOfficeMaster: [],
  //   };

  //   if (mode === "add") {
  //     payload.orgRegionCode = formData.orgRegionCode;
  //     payload.regionCode = formData.regionCode;
  //     payload.regionName = formData.regionName;

  //     MasterService.postBaacRegionMaster(payload)
  //       .then(() => {
  //         popupRef.current?.closePopup();
  //         handleGetData();
  //       })
  //       .catch(() => {
  //         //alert
  //       })
  //       .finally(() => {});
  //   } else {
  //     payload.baacRegionId = editTarget.baacRegionId;
  //     payload.isActive = editTarget.isActive;
  //     payload.orgRegionCode = formData.orgRegionCode;
  //     payload.regionCode = formData.regionCode;
  //     payload.regionName = formData.regionName;

  //     MasterService.putBaacRegionMaster(payload)
  //       .then(() => {
  //         popupRef.current?.closePopup();
  //         handleGetData();
  //       })
  //       .catch(() => {})
  //       .finally(() => {});
  //   }
  // };

  // const handleDelete = (id: any) => {
  //   MasterService.deleteBaacRegionMasterById(id)
  //     .then(() => {
  //       handleGetData();
  //     })
  //     .catch(() => {})
  //     .finally(() => {});
  // };

  return (
    //   <>
    //     <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
    //       <BaseForm label="ชื่อภูมิภาค">
    //         <div className="w-[305px]">
    //           <InputText
    //             placeholder="ชื่อภูมิภาค"
    //             value={""}
    //             maxLength={11}
    //             onChange={(val: string) => {}}
    //           />
    //         </div>
    //       </BaseForm>

    //       <BaseForm>
    //         <div className="w-[120px] h-[40px]">
    //           <Button text="ค้นหา" />
    //         </div>
    //       </BaseForm>
    //     </div>

    //     <PopupDialog header="เพิ่ม ฝสข." ref={popupRef} onClose={() => {}}>
    //       <div className="w-[761px]">
    //         <div className="flex gap-4 mx-8">
    //           <div className="w-full">
    //             <BaseForm label="รหัสประเภทสัตว์พาหนะ">
    //               <InputText
    //                 placeholder="ระบุรหัสประเภทสัตว์พาหนะ"
    //                 value={formData.orgRegionCode}
    //                 maxLength={11}
    //                 onChange={(val: string) => {
    //                   handleChange("orgRegionCode", val);
    //                 }}
    //               />
    //             </BaseForm>
    //           </div>

    //           <div className="w-full">
    //             <BaseForm label="ชื่อสัตว์พาหนะ">
    //               <InputText
    //                 placeholder="ระบุชื่อสัตว์พาหนะ"
    //                 value={formData.regionCode}
    //                 maxLength={11}
    //                 onChange={(val: string) => {
    //                   handleChange("regionCode", val);
    //                 }}
    //               />
    //             </BaseForm>
    //           </div>

    //           <div className="w-full">
    //             <BaseForm label="รหัสประเภทสัตว์พาหนะ">
    //               <InputText
    //                 placeholder="ระบุรหัสประเภทสัตว์พาหนะ"
    //                 value={formData.regionName}
    //                 maxLength={11}
    //                 onChange={(val: string) => {
    //                   handleChange("regionName", val);
    //                 }}
    //               />
    //             </BaseForm>
    //           </div>
    //         </div>
    //         <div className="flex mt-6 space-x-4 mx-8 mb-4">
    //           <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
    //             <Button
    //               text="ยกเลิก"
    //               outline={true}
    //               bgColor="black"
    //               textColor="gray"
    //               onClick={() => {
    //                 popupRef.current?.closePopup();
    //                 // handleChange("dbdBeastOfBurdenTypeCode", "");
    //                 // handleChange("dbdBeastOfBurdenTypeName", "");
    //               }}
    //             />
    //             <Button
    //               text="บันทึก"
    //               onClick={() => {
    //                 handleSave();
    //               }}
    //             />
    //           </div>
    //         </div>
    //       </div>
    //     </PopupDialog>

    //     <DataTable
    //       header="รายการประเภทสัตว์พาหนะ"
    //       addButtonText="เพิ่ม"
    //       showAdd
    //       showAction
    //       showEdit
    //       showDelete
    //       addMode="function"
    //       addFunction={() => {
    //         setMode("add");
    //         popupRef.current?.openPopup();
    //       }}
    //       editMode="function"
    //       editFunction={(data: IBaacRegionMaster, index) => {
    //         setMode("edit");
    //         setEditTarget(data);
    //         setFormData({
    //           dbdBeastOfBurdenTypeCode: data.dbdBeastOfBurdenTypeCode,
    //           dbdBeastOfBurdenTypeName: data.dbdBeastOfBurdenTypeName,
    //         });
    //         popupRef.current?.openPopup();
    //       }}
    //       deleteMode="function"
    //       deleteFunction={(data: IBeastOfBurdenTypeMaster, index) => {
    //         handleDelete(data.beastOfBurdenTypeId);
    //       }}
    //       data={beastOfBurdenTypeMasterData}
    //       columns={[
    //         {
    //           header: "รหัสประเภทสัตว์พาหนะ",
    //           key: "dbdBeastOfBurdenTypeCode",
    //           class: "whitespace-nowrap",
    //         },
    //         {
    //           header: "ชื่อสัตว์พาหนะ",
    //           key: "dbdBeastOfBurdenTypeName",
    //           class: "whitespace-nowrap",
    //         },
    //         {
    //           header: "สร้างโดย",
    //           key: "createBy",
    //           class: "whitespace-nowrap",
    //         },
    //         {
    //           header: "วันที่สร้าง",
    //           key: "createDate",
    //           class: "whitespace-nowrap",
    //         },
    //         {
    //           header: "แก้ไขโดย",
    //           key: "updateBy",
    //           class: "whitespace-nowrap",
    //         },
    //         {
    //           header: "วันที่แก้ไข",
    //           key: "updateDate",
    //           class: "whitespace-nowrap",
    //         },
    //       ]}
    //     />
    //   </>
    <div></div>
  );
};
