import { useEffect, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import { Button } from "../../../component/ui/button.component";
import {
  IHolidayMaster,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import DatePickerComponent from "../../../component/ui/datepicker.component";
import { IPaggingSearch } from "../../../model/common.model";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import dayjs, { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

interface ISearchData {
  holidayDate?: Dayjs;
}
interface IFormData {
  holidayName: string;
  holidayDate: string;
}

export const HolidayMaster: React.FC = () => {
  const [search, setSearch] = useState<ISearchData>({});
  const [holidayMasterData, setHolidayMasterData] = useState<IHolidayMaster[]>(
    []
  );
  const { showLoading, hideLoading } = useLoading();
  const { error } = useToast();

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
    MasterService.postGetSometHolidayMaster(pagging)
      .then((res) => {
        setTotalPage(res.total_pages);
        setTotalItem(res.total);
        setHolidayMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleSearch = (p: IPaggingSearch) => {
    const payload = {
      page: p.page,
      size: p.size,
    };
    const dateBuffer: Dayjs | undefined = search.holidayDate;
    const formatted = dayjs(dateBuffer).tz("Asia/Bangkok").format("YYYY-MM-DD");
    setPagging({ ...p });
    handleGetData({
      ...p,
      filter: { holidayDate: dateBuffer ? formatted : undefined },
    });
    showLoading();
    MasterService.postGetSometHolidayMaster(payload)
      .then((res) => {
        console.log("ssss: ", res.data);
        setHolidayMasterData(res.data);
        hideLoading();
      })
      .catch((err) => {
        hideLoading();
        error({ title: err.error });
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

  const handleUpdateData = () => {};

  return (
    <>
      <div className="flex   ">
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
          <div className="w-[140px] h-[45px]">
            <Button
              text="ล้างการค้นหา"
              outline
              iconSrc={"/icons/cross.svg"}
              onClick={handleSearchClear}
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
                handleSearch(p);
              }}
            />
          </div>
        </div>
      </BaseForm>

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
            class: "whitespace-nowrap",
            type: "date",
            sort: true,
          },
          {
            header: "ชื่อวันหยุดประจำปี",
            key: "holidayName",
            class: "whitespace-nowrap",
            sort: true,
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
            type: "datetime",
            sort: true,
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
            type: "datetime",
            sort: true,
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
      />
    </>
  );
};
