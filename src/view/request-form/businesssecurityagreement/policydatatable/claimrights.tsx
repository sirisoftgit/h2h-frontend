import { useRef } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { ClaimRightsForm } from "../dataform/allclaimrightsform/claimrightsform";
import { IAssetItemClaimRight } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import { IClaimSpecificDebtorMaster } from "../../../../model/master/masterdata.model";

const mockData = [
  {
    id: 1,
    guaranteeType: "บุคคลธรรมดา",
    accountNo: "669201236254",
    policyHolderName: "นาย สมชาย ใจดี",
    policyValue: "1,000,000.00",
    usedAsCollateral: "1,000,000.00",
  },
];
interface IClaimRightsProps {
  value?: IAssetItemClaimRight[];
  onChange?: (data: IAssetItemClaimRight[]) => void;
}



export const ClaimRights: React.FC<IClaimRightsProps> = ({ value, onChange }) => {
  const popupRef = useRef<IPopupRef>(null);
  const handleEdit = () => {
    popupRef.current?.openPopup();
  };

    const tableData =
    value?.map((item) => ({
      contractName: item.contractName ?? "-",
      snapDbdClaimSpecificDebtorCode: item.snapDbdClaimSpecificDebtorCode ?? "-",
      contractNumber: item.contractNumber ?? "-",
      contractDate: item.contractDate ?? "-",
      guaranteeBahtAmount: item.guaranteeBahtAmount ?? "-",
    })) ?? [];
  return (
    <>
      <div className="w-full mt-4">
        <DataTable
          header="หลักทรัพย์ประเภทสิทธิเรียกร้อง"
          data={mockData}
          columns={[
            { header: "ชนิด/ประเภทเอกสารสิทธิเรียกร้อง", key: "contractName" },
            { header: "ชนิด/ประเภทสิทธิเรียกร้อง แบบเจาะจง/ไม่เจาะจง", key: "snapDbdClaimSpecificDebtorCode" },
            { header: "เลขที่สัญญา/เอกสารสิทธิ", key: "contractDate" },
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
        <ClaimRightsForm />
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
              onClick={() => {}}
            />
          </div>
        </div>
      </PopupDialog>
    </>
  );
};
