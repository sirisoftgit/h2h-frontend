import type { DatePickerProps } from "antd";

export interface CalendarOptionsProps {
  pickerType?: "time" | "date" | "month" | "year"; 
  showTime?: boolean;
  onChange?: DatePickerProps["onChange"];
}