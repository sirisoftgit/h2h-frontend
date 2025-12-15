import { useRef, useState } from "react";
import { Button } from "../../../../component/ui/button.component";
import DataTable from "../../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../../component/ui/popupdialog.component";
import { COLORS } from "../../../../const/color.const";
import { IAssetItemDepositAccount } from "../../../../model/request-form/insuranceregistration/assetitem.model";
import BaseForm from "../../../../component/ui/baseform.component";
import Dropdown from "../../../../component/ui/dropdown.component";
import InputText from "../../../../component/ui/inputtext.component";

interface IDepositProps {
  value?: IAssetItemDepositAccount[];
  onChange?: (data: IAssetItemDepositAccount[]) => void;
}

export const Deposits: React.FC<IDepositProps> = ({ value, onChange }) => {
  const popupRef = useRef<IPopupRef>(null);
  const [selectedDeposit, setselectedDeposits] =
    useState<IAssetItemDepositAccount | null>(null);

  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleEdit = (row: any, index: number) => {
    setselectedDeposits(value?.[index] ?? null);
    setEditIndex(index);
    popupRef.current?.openPopup();
  };

  console.log("Deposit: ", value);
  const tableData =
    value?.map((item) => ({
      accountNumber: item.accountNumber ?? "-",
      accountName: item.accountName ?? "-",
      branchName: item.branchName ?? "-",
      assetBahtAmount: item.assetBahtAmount ?? "-",
      guaranteeBahtAmount: item.guaranteeBahtAmount ?? "-",
    })) ?? [];

  const handleChange = <K extends keyof IAssetItemDepositAccount>(
    key: K,
    value: IAssetItemDepositAccount[K]
  ) => {
    setselectedDeposits((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const handleSave = () => {
    if (!selectedDeposit || editIndex === null || !value) return;

    const newDeposits = [...value];
    newDeposits[editIndex] = selectedDeposit;

    onChange?.(newDeposits);

    console.log("test: ", newDeposits);
    popupRef.current?.closePopup();
  };

  return (
    <>
      <div className="w-full mt-4">
        <DataTable
          header="หลักทรัพย์ประเภทเงินฝาก"
          data={tableData}
          columns={[
            { header: "ประเภทของบัญชีเงินฝาก", key: "accountNumber" },
            { header: "เลขที่บัญชีเงินฝาก", key: "accountName" },
            { header: "ชื่อบัญชีเงินฝาก", key: "branchName" },
            { header: "มูลค่าหลักประกัน (บาท)", key: "assetBahtAmount" },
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

      <PopupDialog ref={popupRef} header="บัญชีเงินฝาก">
        <div className="w-full">
          <div className="flex gap-4 mx-8 flex-wrap">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ประเภทของบัญชีเงินฝาก" required>
                <InputText
                  placeholder="ประเภทของบัญชีเงินฝาก"
                  value={selectedDeposit?.depositAccountTypeId?.toString() ?? ""}
                  maxLength={51}
                  onChange={(val) => handleChange("depositAccountTypeId", Number(val) || 0)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="เลขที่บัญชีเงินฝาก" required>
                <InputText
                  placeholder="เลขที่บัญชีเงินฝาก"
                  value={selectedDeposit?.accountNumber ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("accountNumber", e)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ชื่อผู้มีบัญชีร่วม" required>
                <InputText
                  placeholder="ชื่อผู้มีบัญชีร่วม"
                  value={selectedDeposit?.accountName ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("accountName", e)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="สาขาที่เปิดบัญชีเงินฝาก" required>
                <InputText
                  placeholder="สาขาที่เปิดบัญชีเงินฝาก"
                  value={selectedDeposit?.branchName ?? undefined}
                  maxLength={51}
                  onChange={(e) => handleChange("branchName", e)}
                  disabled
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="มูลค่าหลักประกัน (บาท)" required>
                <InputText
                  placeholder="มูลค่าหลักประกัน"
                  value={selectedDeposit?.assetBahtAmount?.toString() ?? ""}
                  maxLength={51}
                  onChange={(val) =>
                    handleChange("assetBahtAmount", Number(val) || 0)
                  }
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน" required>
                <InputText
                  placeholder="จำนวนเงินที่ใช้เป็นหลักประกัน"
                  value={selectedDeposit?.guaranteeBahtAmount?.toString() ?? ""}
                  maxLength={51}
                  onChange={(val) =>
                    handleChange("guaranteeBahtAmount", Number(val) || 0)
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
