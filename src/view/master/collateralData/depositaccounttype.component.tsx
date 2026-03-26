import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import DataTableEdit from "../../../component/ui/datatableedit.component";
import { COLORS } from "../../../const/color.const";
import DepositAccountService from "../../../service/depositaccount.service";
import { ICBSAccountTypeList, ICBSAccountTypePayload, IDepositProductTypeBase } from "../../../model/master/depositaccounttype.model";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  cbsAccountTypeName?: string
}

interface IErrorMessage {
  cbsAccountTypeName?: string
  cbsProductTypeMaster?: {
    cbsProductTypeCode?: string
    cbsProductTypeName?: string
  }[]
}

interface IFormDataArray extends IDepositProductTypeBase {
  cbsAccountTypeId: number;
  cbsProductTypeCode: string;
  cbsProductTypeName: string;
}

export const DepositAccountType: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsAccountTypeName: undefined
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

  //const [searchText, setSearchText] = useState<string>("");

  const [formDataArray, setFormDataArray] = useState<IFormDataArray[]>([]);

  const [submited, setSubmited] = useState<boolean>(false)
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<ICBSAccountTypeList>({
    cbsAccountTypeId: 0,
    cbsAccountTypeName: "",
    createBy: 0,
    updateBy: 0,
    isDelete: false,
    cbsProductTypeMaster: undefined,
    createDate: "",
    updateDate: "",
  });

  const [depositAccountTypeData, setDepositAccountTypeData] = useState<
    ICBSAccountTypeList[]
  >([]);

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  const { openConfirmDialog } = useDialog();

  const [pagging, setPagging] = useState<IPaggingSearch>({
    page: 1,
    size: 20,
  });

  const [totalPage, setTotalPage] = useState<number>(0);
  const [totalItem, setTotalItem] = useState<number>(0);
  useEffect(() => {
    handleGetData(pagging);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    DepositAccountService.postCBSAccountTypeSearch(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setDepositAccountTypeData(res.data);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error })
        hideLoading();
      })
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSave = () => {
    setSubmited(true)
    let valid = true;

    //validate
    if (!formData.cbsAccountTypeName || formData.cbsAccountTypeName === "") { valid = false }
    formDataArray.forEach(deposit => {
      if (valid === true) {
        if (!deposit.cbsProductTypeCode || deposit.cbsProductTypeCode === "") { valid = false }
        if (!deposit.cbsProductTypeName || deposit.cbsProductTypeName === "") { valid = false }
      }
    })
    if (valid === false) { return; }

    const payload: ICBSAccountTypePayload = {
      cbsAccountTypeId: 0,
      cbsAccountTypeName: formData.cbsAccountTypeName ?? "",
      cbsProductTypeMaster: formDataArray.map(deposit => {
        return {
          cbsProductTypeId: deposit.cbsProductTypeId || 0,
          cbsProductTypeCode: deposit.cbsProductTypeCode,
          cbsProductTypeName: deposit.cbsProductTypeName,
          cbsAccountTypeId: deposit.cbsAccountTypeId || 0,
        };
      }),
    }

    if (mode === "add") {
      DepositAccountService.postCBSAccountTypeCreate(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          hideLoading()
          handleSearch(pagging)
          popupRef.current?.closePopup();
        })
        .catch((err) => {
          if (err.status !== 409) {
            error({ title: err.error })
          }
          setErrorMessage({ ...err.message })
          hideLoading();
        })
    }
    else {
      payload.cbsAccountTypeId = editTarget.cbsAccountTypeId
      payload.cbsProductTypeMaster.forEach((item: any) => {
        item.cbsAccountTypeId = editTarget.cbsAccountTypeId
      })

      DepositAccountService.putCBSAccountTypeEdit(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          hideLoading()
          handleSearch(pagging)
          popupRef.current?.closePopup();
        })
        .catch((err) => {
          if (err.status !== 409) {
            error({ title: err.error })
          }
          setErrorMessage({ ...err.message })
          hideLoading();
        })
    }
  };

  const handleAdd = () => {
    setMode("add");
    setErrorMessage({})
    setSubmited(false)
    setFormData({
      cbsAccountTypeName: undefined
    })
    setFormDataArray([])
    popupRef.current?.openPopup();
  }

  const handleEdit = (data: ICBSAccountTypeList) => {
    setMode("edit");
    setErrorMessage({})
    setEditTarget(data)
    setSubmited(false)
    //load+set ข้อมูลเก่า
    setFormData({
      cbsAccountTypeName: data.cbsAccountTypeName
    })
    //get deposit by id
    showLoading()
    DepositAccountService.getCBSAccountTypeEdit(data.cbsAccountTypeId).then((res) => {
      hideLoading()
      setFormDataArray((res.cbsProductTypeMaster || []) as unknown as IFormDataArray[])
      popupRef.current?.openPopup();
    }).catch(err => {
      error({ title: err.error })
      setFormDataArray([])
      hideLoading()
    })
  }

  const handleDelete = (data: ICBSAccountTypeList) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        DepositAccountService.deleteCBSAccountTypeById(data.cbsAccountTypeId)
          .then(() => {
            success({ title: "ลบข้อมูลสำเร็จ" })
            hideLoading()
            handleSearch(pagging)
          })
          .catch((err) => {
            error({ title: err.error })
            hideLoading();
          })
      },
      onClose: () => { }
    })
  };

  const handleSearch = (pagging: IPaggingSearch) => {
    setPagging(pagging);
    handleGetData(pagging)
  };

  return (
    <>
      {/* {
        false && <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
          <BaseForm label="ประเภทบัญชีเงินฝาก">
            <div className="w-[305px]">
              <InputText
                placeholder="ประเภทบัญชีเงินฝาก"
                value={""}
                onChange={(val: string) => { }}
              />
            </div>
          </BaseForm>

          <BaseForm>
            <div className="w-[120px] h-[40px]">
              <Button text="ค้นหา" />
            </div>
          </BaseForm>
        </div>
      } */}

      <PopupDialog
        header={mode === "add" ? "เพิ่มข้อมูลประเภทผลิตภัณฑ์ (CBS)" : "แก้ไขข้อมูลประเภทผลิตภัณฑ์ (CBS)"}
        ref={popupRef}
        onClose={() => { }}
      >
        <div className="w-full px-4 pb-4">
          <div>
            <div className="max-w-[500px]">
              <BaseForm label="ประเภทบัญชี" required>
                <InputText
                  placeholder="ประเภทบัญชี"
                  value={formData.cbsAccountTypeName}
                  onChange={(e) => handleChange("cbsAccountTypeName", e)}
                  required
                  submited={submited}
                  forceErrorMessage={errorMessage.cbsAccountTypeName}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <DataTableEdit
                header="รายการประเภทผลิตภัณฑ์"
                addButtonText="เพิ่ม"
                showAdd
                showAction
                addFunction={() => {
                  setFormDataArray([...formDataArray, {
                    cbsProductTypeId: 0,
                    cbsProductTypeCode: "",
                    cbsProductTypeName: "",
                    cbsAccountTypeId: 0,
                  }])
                }}
                showDelete
                deleteFunction={(data: IFormDataArray, index) => {
                  setFormDataArray(prevItems => {
                    const newItems = prevItems.slice();
                    newItems.splice(index, 1);
                    return newItems;
                  })
                }}
                onChange={(newRow, index) => {
                  setFormDataArray(prev => {
                    const Buffer = [...prev]
                    Buffer[index] = newRow
                    return Buffer
                  })
                }}
                data={formDataArray}
                columns={[{
                  header: "รหัสประเภทผลิตภัณฑ์",
                  key: "cbsProductTypeCode",
                  required: true,
                  class: "font-medium whitespace-nowrap min-w-[200px]",
                  placeHolder: "รหัสประเภทผลิตภัณฑ์",
                  maxLength: 4,
                }, {
                  header: "ประเภทผลิตภัณฑ์",
                  key: "cbsProductTypeName",
                  required: true,
                  class: "font-medium whitespace-nowrap min-w-[200px]",
                  placeHolder: "ประเภทผลิตภัณฑ์",
                  maxLength: 100,
                }]}
                submited={submited}
                errorMessages={errorMessage.cbsProductTypeMaster ?? []}
              />
            </div>
          </div>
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
                onClick={() => handleSave()}
              />
            </div>
          </div>
        </div>
      </PopupDialog>

      <DataTable<ICBSAccountTypeList>
        header="รายการประเภทบัญชีเงินฝาก"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        showEdit
        showDelete
        addMode="function"
        addFunction={handleAdd}
        editMode="function"
        editFunction={handleEdit}
        deleteMode="function"
        deleteFunction={handleDelete}
        data={depositAccountTypeData}
        columns={[
          {
            header: "ประเภทบัญชีเงินฝาก",
            key: "cbsAccountTypeName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "16rem",
          },

          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "12rem",
          },
          {
            header: "วันที่สร้าง",
            key: "createDate",
            type: "datetime",
            class: "whitespace-nowrap",
            truncate: false,
            width: "12rem",
          },
          {
            header: "แก้ไขโดย",
            key: "updateByName",
            class: "whitespace-nowrap",
            truncate: true,
            width: "12rem",
          },
          {
            header: "วันที่แก้ไข",
            key: "updateDate",
            type: "datetime",
            class: "whitespace-nowrap",
            truncate: false,
            width: "12rem",
          },
        ]}
        onPageChange={(newPage) => {
          const p = pagging;
          p.page = newPage;
          handleSearch(p);
        }}
        onSizeChange={(newSize) => {
          const p = pagging;
          p.page = 1;
          p.size = newSize;
          handleSearch(p);
        }}
        totalItem={totalItem}
        totalPage={totalPage}
        page={pagging.page}
        itemsPerPage={pagging.size}

        rowColor={"#E5E8EB"}
        renderChildren={true}
        customRenderChildren={(depositAccountTypeData, index) => {
          return <div className="overflow-x-auto">
            <table className="w-full max-w-[100%] table-auto border-collapse rounded-lg text-sm sm:text-base">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left py-3 px-[0.5rem] whitespace-nowrap">รหัสประเภทผลิตภัณฑ์</th>
                  <th className="text-left py-3 px-[0.5rem] whitespace-nowrap">ประเภทผลิตภัณฑ์</th>
                </tr>
              </thead>
              <tbody className="bg-gray-50">
                {depositAccountTypeData.cbsProductTypeMaster.map((item: any, index: number) => {
                  return <tr key={index}>
                    <td className="py-3 px-[0.5rem] text-gray-800 whitespace-nowrap">{item.cbsProductTypeCode}</td>
                    <td className="py-3 px-[0.5rem] text-gray-800 whitespace-nowrap">{item.cbsProductTypeName}</td>
                  </tr>
                })}
              </tbody>
            </table>
          </div>
        }}
      />
    </>
  );
};
