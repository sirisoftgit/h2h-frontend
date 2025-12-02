import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  ICarTypeMaster,
  ICarTypeMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import { COLORS } from "../../../const/color.const";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useDialog } from "../../../component/ui/dialog.component";

interface IFormData {
  cbsCarTypeCode: string;
  cbsCarTypeName: string;
  dbdCarTypeCode: string;
  dbdCarTypeName: string;
}

interface ISearchData {
  dbdCarTypeName?: string;
}

export const CarTypeMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    cbsCarTypeCode: "",
    cbsCarTypeName: "",
    dbdCarTypeCode: "",
    dbdCarTypeName: "",
  });

  const [searchText, setSearchText] = useState<ISearchData>({});

  const [submited, setSubmited] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<ICarTypeMaster>({
    carTypeId: 0,
    cbsCarTypeCode: "",
    cbsCarTypeName: "",
    createBy: 0,
    createDate: "",
    dbdCarTypeCode: "",
    dbdCarTypeName: "",
    isActive: false,
    isDelete: false,
    updateBy: 0,
    updateDate: "",
  });

  const [carTypeMasterData, setCarTypeMasterData] = useState<ICarTypeMaster[]>(
    []
  );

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
  }, []);

  const handleGetData = (pagging: IPaggingSearch) => {
    showLoading();
    MasterService.postGetSomeCarTypeMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setCarTypeMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        hideLoading();
      })
      .finally(() => { });
  };

  const handleAdd = () => {
    setSubmited(false);
    setMode("add");
    setFormData({
      cbsCarTypeCode: "",
      cbsCarTypeName: "",
      dbdCarTypeCode: "",
      dbdCarTypeName: "",
    });
    popupRef.current?.openPopup();
  };

  const handleEdit = (data: ICarTypeMaster) => {
    setSubmited(false);
    setMode("edit");
    setEditTarget(data);
    setFormData({
      cbsCarTypeCode: data.cbsCarTypeCode,
      cbsCarTypeName: data.cbsCarTypeName,
      dbdCarTypeCode: data.dbdCarTypeCode,
      dbdCarTypeName: data.dbdCarTypeName,
    });
    popupRef.current?.openPopup();
  };

  const handleDelete = (data: ICarTypeMaster) => {
    openConfirmDialog({
      title: "ยืนยันการลบข้อมูล",
      message: "ต้องการลบข้อมูลใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();
        MasterService.deleteCarTypeMasterById(data.carTypeId)
          .then(() => {
            handleSearch(pagging);
            success({ title: "ลบข้อมูลสำเร็จ" });
            hideLoading();
          })
          .catch((err) => {
            error({ title: err.error });
            hideLoading();
          });
      },
      onClose: () => { },
    });
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    setSubmited(true);
    const payload: ICarTypeMasterPayload = {
      carTypeId: 0,
      cbsCarTypeCode: "",
      cbsCarTypeName: "",
      dbdCarTypeCode: "",
      dbdCarTypeName: "",
      isActive: false,
    };

    showLoading();
    if (mode === "add") {
      payload.cbsCarTypeCode = formData.cbsCarTypeCode;
      payload.cbsCarTypeName = formData.cbsCarTypeName;
      payload.dbdCarTypeCode = formData.dbdCarTypeCode;
      payload.dbdCarTypeName = formData.dbdCarTypeName;

      console.log(payload);
      MasterService.postCarTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
          success({ title: "บันทึกข้อมูลสำเร็จ" });
          hideLoading();
        })
        .catch((err) => {
          error({ title: err.error });
          hideLoading();
        })
        .finally(() => { });
    } else {
      payload.carTypeId = editTarget.carTypeId;
      payload.isActive = editTarget.isActive;
      payload.cbsCarTypeCode = formData.cbsCarTypeCode;
      payload.cbsCarTypeName = formData.cbsCarTypeName;
      payload.dbdCarTypeCode = formData.dbdCarTypeCode;
      payload.dbdCarTypeName = formData.dbdCarTypeName;

      MasterService.putCarTypeMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData(pagging);
          success({ title: "แก้ไขข้อมูลสำเร็จ" });
          hideLoading();
        })
        .catch((err) => {
          error({ title: err.error });
          hideLoading();
        })
        .finally(() => { });
    }
  };

  const handleSearchClear = () => {
    setSearchText({
      dbdCarTypeName: undefined,
    });
  };

  const handleSearch = (pagging: IPaggingSearch) => {
    setPagging(pagging);
    handleGetData({ ...pagging, filter: searchText });
  };
  return (
    <>
      <div className="flex   ">
        <div className="w-full">
          <BaseForm label="ประเภทรถ">
            <InputText
              placeholder="ประเภทรถ"
              value={searchText.dbdCarTypeName}
              maxLength={50}
              onChange={(val: string) => {
                setSearchText({ dbdCarTypeName: val });
              }}
            />
          </BaseForm>
        </div>
      </div>
      <BaseForm>
        <div className="flex justify-end gap-4">
          <div className="w-[140px] h-[45px]">
            <Button
              text="ล้างการค้นหา"
              outline
              iconSrc={"/icons/cross.svg"}
              onClick={handleSearchClear}
              iconSize={13}
            />
          </div>

          <div className="w-[120px] h-[45px]">
            <Button
              text="ค้นหา"
              onClick={() => {
                const p = pagging;
                p.page = 1;
                p.sortBy = undefined;
                p.order = undefined;
                handleSearch(pagging);
              }}
            />
          </div>
        </div>
      </BaseForm>

      <PopupDialog header={
        mode === "add" ? "เพิ่มข้อมูลประเภทรถ" : "แก้ไขข้อมูลประเภทรถ"
      } ref={popupRef} onClose={() => { }}>
        <div className="w-full">
          <div className="flex flex-wrap gap-4 mx-8">
            <div className="w-[calc(50%-8px)]">
              <BaseForm label="รหัสรถ" required>
                <InputText
                  placeholder="รหัสรถ"
                  value={formData.cbsCarTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsCarTypeCode", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
            </div>

            <div className="w-[calc(50%-8px)]">
              <BaseForm label="ประเภทรถ" required>
                <InputText
                  placeholder="ประเภทรถ"
                  value={formData.cbsCarTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("cbsCarTypeName", val);
                  }}
                  required
                  submited={submited}
                />
              </BaseForm>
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
                  handleChange("cbsCarTypeCode", "");
                  handleChange("cbsCarTypeName", "");
                  handleChange("dbdCarTypeCode", "");
                  handleChange("dbdCarTypeName", "");
                }}
              />
              <Button
                text="บันทึก"
                className="p-[12px] text-[16px]"
                onClick={() => {
                  handleSave();
                }}
              />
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
        addFunction={handleAdd}
        editMode="function"
        editFunction={handleEdit}
        deleteMode="function"
        deleteFunction={handleDelete}
        data={carTypeMasterData}
        columns={[
          {
            header: "รหัสรถ",
            key: "cbsCarTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ประเภทรถ",
            key: "cbsCarTypeName",
            class: "whitespace-nowrap",
          },
          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่สร้าง",
            key: "createDate",
            class: "whitespace-nowrap",
            type: "datetime",
          },
          {
            header: "แก้ไขโดย",
            key: "updateByName",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่แก้ไข",
            key: "updateDate",
            class: "whitespace-nowrap",
            type: "datetime",
          },
        ]}
        onPageChange={(newPage) => {
          console.log(newPage);
          const p = pagging;
          p.page = newPage;
          setPagging({ ...pagging, page: newPage });
          handleSearch(p);
        }}
        onSizeChange={(newSize) => {
          console.log(newSize);
          const p = pagging;
          p.page = 1;
          p.size = newSize;
          setPagging({ ...pagging, page: 1, size: newSize });
          handleGetData(p);
        }}
        totalItem={totalItem}
        totalPage={totalPage}
        page={pagging.page}
        itemsPerPage={pagging.size}
      />
    </>
  );
};
