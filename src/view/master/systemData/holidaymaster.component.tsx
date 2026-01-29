import { useEffect, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import { Button } from "../../../component/ui/button.component";
import { IHolidayMaster } from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import DatePickerComponent from "../../../component/ui/datepicker.component";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import dayjs, { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { useDialog } from "../../../component/ui/dialog.component";

dayjs.extend(utc);
dayjs.extend(timezone);

interface ISearchData {
  holidayDate?: Dayjs;
}

export const HolidayMaster: React.FC = () => {
  const [search, setSearch] = useState<ISearchData>({});
  const [holidayMasterData, setHolidayMasterData] = useState<IHolidayMaster[]>(
    []
  );

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  const { openConfirmDialog, openErrorDialog } = useDialog();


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
    MasterService.postGetSometHolidayMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setHolidayMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        error({ title: err.error });
        hideLoading();
      });
  };

  const handleSearch = (p: IPaggingSearch) => {
    const dateBuffer: Dayjs | undefined = search.holidayDate;
    const formatted = dayjs(dateBuffer).tz("Asia/Bangkok").format("YYYY-MM-DD");
    setPagging({ ...p });
    handleGetData({
      ...p,
      filter: { holidayDate: dateBuffer ? formatted : undefined },
    });
  };

  const handleSearchChange = (key: keyof ISearchData, value: any) => {
    setSearch((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearchClear = () => {
    setSearch({
      holidayDate: undefined,
    });
  };



  const handleUpdateData = () => {
    openConfirmDialog({
      title: "ดึงข้อมูลวันหยุดประจำปี",
      message: "ต้องการดึงข้อมูลวันหยุดประจำปีใช่หรือไม่ ?",
      onConfirm: () => {
        showLoading();

        MasterService.getHolidayFromDbd()
          .then(() => {
            success({ title: "ดึงข้อมูลวันหยุดประจำปีสำเร็จ" });
            const p: IPaggingSearch = { ...pagging, page: 1 }; // จะให้กลับหน้า 1 เสมอ
            setPagging(p);
            handleSearch(p);
            // setTimeout(() => {
            //   window.location.reload();
            // }, 500)
          })
          .catch((err) => {
            error({ title: err.error ?? "ดึงข้อมูลวันหยุดประจำปีไม่สำเร็จ" });
          })
          .finally(() => {
            hideLoading();
          });
      },
      onClose: () => {
      },
    });
  };

  return (
    <>
      {/* {false && <>
        <div className="flex">
          <div className="w-full">
            <BaseForm label="วันที่">
              <DatePickerComponent
                placeholder="เลือกวันที่"
                value={search.holidayDate}
                onChange={(date) => {
                  handleSearchChange("holidayDate", date);
                }}
                onClear={() => {
                  handleSearchChange("holidayDate", undefined);
                }}
              />
            </BaseForm>
          </div>
        </div>

        <BaseForm>
          <div className="flex justify-end gap-4">
            <div className="w-[140px] h-[40px]">
              <Button
                text="ล้างการค้นหา"
                outline
                iconSrc={"/icons/cross.svg"}
                onClick={handleSearchClear}
                iconSize={13}
              />
            </div>

            <div className="w-[120px] h-[40px]">
              <Button
                text="ค้นหา"
                onClick={() => {
                  const p = pagging;
                  p.page = 1;
                  p.sortBy = undefined;
                  p.order = undefined;
                  handleSearch(p);
                }}
              />
            </div>
          </div>
        </BaseForm>
      </>} */}

      <DataTable
        header="รายการวันหยุดประจำปี"
        customButton={
          <>
            <Button
              text={"ดึงข้อมูล"}
              bgColor="#1659A2"
              textColor="white"
              className="!w-auto !h-[40px] px-4"
              iconSize={16}
              onClick={() => {
                handleUpdateData();
              }}
            />
          </>
        }
        data={holidayMasterData}
        columns={[
          {
            header: "วันที่",
            key: "holidayDate",
            type: "date",
            class: "whitespace-nowrap",
            sort: true,
            width: "14rem",
            truncate: true,
          },
          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
            width: "14rem",
            truncate: true,
          },
          {
            header: "วันที่สร้าง",
            key: "createDate",
            type: "datetime",
            class: "whitespace-nowrap",
            width: "14rem",
            truncate: true,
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
        onSort={(sortKey, sortMode) => {
          handleSearch({
            ...pagging,
            sortBy: sortMode ? sortKey : undefined,
            order: sortMode,
          });
        }}
        totalItem={totalItem}
        totalPage={totalPage}
        page={pagging.page}
        itemsPerPage={pagging.size}
      />
    </>
  );
};
