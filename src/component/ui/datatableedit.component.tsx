import { Empty } from "antd";
import { Button } from "./button.component";
import InputNumberFormat from "./inputnumber.component";
import InputText from "./inputtext.component";
import TooltipCustom from "./tooltipcustom.component";

interface IColumn<T> {
    header: string;
    key: keyof T | string;
    placeHolder?: string
    required?: boolean;
    class?: string;
    type?: "date" | "datetime" | "time" | "text" | "number" | "custom";
    maxLength?: number
    disabled?: boolean | ((row: T, index: number) => boolean);
    render?: (row: T, index: number) => React.ReactNode;
}

interface IDataTableEditProps<T> {
    data: T[];
    columns: IColumn<T>[];
    showAction?: boolean;
    onChange?: (newValue: T, index: number) => void;

    header?: string;
    addButtonText?: string;
    customButton?: React.ReactNode;
    showCustomButton?: boolean;

    showAdd?: boolean;
    addFunction?: () => void;

    showDelete?: boolean;
    deleteFunction?: (data: T, index: number) => void;
    submited?: boolean,
    disabled?: boolean,

    errorMessages?: any[],
    disableRowKey?: keyof T

    hideBorder?: boolean;
    hideActionHeader?: boolean;
    headerClassName?: string;
    lpssubmited?: boolean;
}

export default function DataTableEdit<
    T extends { id?: number | string;[key: string]: any }
>({
    data,
    columns,
    showAction = false,
    onChange = () => { },
    header = "",
    addButtonText = "เพิ่ม",
    customButton = <></>,
    showCustomButton = true,
    showAdd = false,
    addFunction = () => { },
    showDelete = false,
    deleteFunction = () => { },
    submited = false,
    disabled = false,
    errorMessages = undefined,
    disableRowKey = undefined,
    hideBorder = false,
    hideActionHeader = false,
    headerClassName = "font-medium",
    lpssubmited = false
}: IDataTableEditProps<T>) {

    const getDisabled = (col: any, row: T, rowIndex: number) => {
        const colDisabled =
            typeof col.disabled === "function" ? col.disabled(row, rowIndex) : col.disabled;

        return (colDisabled ?? disabled) as boolean;
    };

    const getForceError = (rowIndex: number, key: string) => {
        return errorMessages?.[rowIndex]?.[key];
    };

    const renderEditCell = (col: any, row: T, rowIndex: number) => {
        const isText = !col.type || col.type === "text";
        const isNumber = col.type === "number";
        const isDisabled = getDisabled(col, row, rowIndex);

        if (!isText) {
            if (isNumber) {
                return (
                    <InputNumberFormat
                        value={row[col.key as keyof T]}
                        onChange={(val: number | null) => {
                            onChange({ ...row, [col.key]: val }, rowIndex);
                        }}
                        required={col.required}
                        lpssubmited={lpssubmited}
                        submited={submited}
                        disabled={isDisabled}
                    />
                );
            }

            // type อื่น ๆ ที่ไม่ใช่ text/number → ถ้ามี render ก็ใช้ render
            return col.render ? col.render(row, rowIndex) : null;
        }

        // text (หรือไม่มี type) → InputText
        return (
            <InputText
                placeholder={col.placeHolder}
                value={row[col.key as keyof T]}
                onChange={(val: string) => {
                    onChange({ ...row, [col.key]: val }, rowIndex);
                }}
                required={col.required}
                submited={submited}
                disabled={isDisabled}
                maxLength={col.maxLength}
                lpssubmited={lpssubmited}
                forceErrorMessage={getForceError(rowIndex, col.key)}
            />
        );
    };


    return (
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
            <div className="w-full bg-white rounded-lg">
                <div className="flex flex-row justify-between items-center gap-3 bg-white p-4 rounded-t-lg  ">
                    <h2 className={`text-[16px]  text-gray-800 text-left ${headerClassName}`}>
                        {header}
                    </h2>

                    <div className="flex gap-3">
                        {showAdd && (
                            <div className="flex justify-end">
                                <Button
                                    iconSrc="/icons/add.svg"
                                    text={addButtonText}
                                    bgColor="GREEN.600"
                                    textColor="white"
                                    className="!w-auto !h-[34px] px-4"
                                    iconSize={16}
                                    onClick={addFunction}
                                />
                            </div>
                        )}

                        {showCustomButton && customButton}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full table-auto border-collapse rounded-lg overflow-hidden text-sm sm:text-base">
                        <thead>
                            <tr
                                className={`bg-white text-gray-700 ${hideBorder ? "" : "border-b border-t"
                                    }`}
                            >

                                {columns.map((col, i) => (
                                    <th
                                        key={i}
                                        className={`text-left py-3 px-4 ${col.class || ""}`}
                                    >
                                        <div
                                            className="flex"
                                        >
                                            <div>{col.header}{
                                                col.required && <span className="text-red-500 pl-1">*</span>
                                            }</div>
                                        </div>
                                    </th>
                                ))}
                                {showAction && (
                                    <th className="text-center py-3 px-4">
                                        {!hideActionHeader && "จัดการ"}
                                    </th>
                                )}
                            </tr>
                        </thead>

                        <tbody>
                            {data.length === 0 ? (
                                <tr>
                                    <td colSpan={columns.length + (showAction ? 1 : 0)}>
                                        <div className="flex justify-center items-center py-10">
                                            <Empty description={
                                                <span className="text-[14px] font-bold text-[#000000D9]"
                                                    style={{ fontFamily: "IBM Plex Sans Thai, sans-serif" }}
                                                >
                                                    No Data
                                                </span>
                                            } />
                                        </div>
                                    </td>
                                </tr>
                            ) :
                                (data.map((row, index) => (
                                    <tr
                                        key={index}
                                        className={`bg-white hover:bg-gray-50 transition ${hideBorder ? "" : "border-b"
                                            }`}
                                    >
                                        {columns.map((col, i) => (
                                            // <td
                                            //     key={i}
                                            //     className={`py-3 px-4 text-gray-800 ${col.class || ""}`}
                                            //     valign="top"
                                            // >
                                            //     {
                                            //         col.type && (col.type !== "text") ?
                                            //             (col.type === "number") ? <>
                                            //                 <InputNumberFormat
                                            //                     value={row[col.key as keyof T]}
                                            //                     onChange={(val: number | null) => {
                                            //                         const newRow = { ...row, [col.key]: val };
                                            //                         onChange(newRow, index);
                                            //                     }}
                                            //                     required={col.required}
                                            //                     submited={submited}
                                            //                     disabled={
                                            //                         typeof col.disabled === "function"
                                            //                             ? col.disabled(row, index)
                                            //                             : col.disabled ?? disabled
                                            //                     } />
                                            //             </> :
                                            //                 (col.render !== undefined) ? <>{col.render?.(row, index)}</> :
                                            //                     <></>
                                            //             :
                                            //             <>
                                            //                 <InputText
                                            //                     placeholder={col.placeHolder}
                                            //                     value={row[col.key as keyof T]}
                                            //                     onChange={(val: string) => {
                                            //                         const newRow = { ...row, [col.key]: val };
                                            //                         onChange(newRow, index);
                                            //                     }}
                                            //                     required={col.required}
                                            //                     submited={submited}
                                            //                     disabled={
                                            //                         typeof col.disabled === "function"
                                            //                             ? col.disabled(row, index)
                                            //                             : col.disabled ?? disabled
                                            //                     }
                                            //                     maxLength={col.maxLength}
                                            //                     forceErrorMessage={(errorMessages ? ((errorMessages[index]) ? (errorMessages[index])[col.key] ?? undefined : undefined) : undefined)}
                                            //                 />
                                            //             </>
                                            //     }
                                            // </td>
                                            <td
                                                key={i}
                                                className={`py-3 px-4 text-gray-800 ${col.class || ""}`}
                                                valign="top"
                                            >
                                                {renderEditCell(col, row, index)}
                                            </td>
                                        ))}

                                        {showAction && (
                                            <td className="py-3 px-4 flex gap-2 justify-center items-center">
                                                {showDelete && (disableRowKey ? !row[disableRowKey] : true) &&
                                                    <TooltipCustom title="ลบข้อมูล">
                                                        <Button
                                                            iconSrc="/icons/delete.svg"
                                                            outline
                                                            bgColor={
                                                                disableRowKey ? row[disableRowKey] === true ? "BLACK.200" : "RED.500" : "RED.500"
                                                            }
                                                            className="!w-[42px] !h-[32px]"
                                                            onClick={() =>
                                                                deleteFunction(row, index)
                                                            }
                                                            disabled={disableRowKey ? row[disableRowKey] : false}
                                                        />
                                                    </TooltipCustom>
                                                }
                                            </td>
                                        )}
                                    </tr>
                                )))
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}