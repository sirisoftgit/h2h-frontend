import React from "react";

interface BaseFormProps<T = Record<string, unknown>> {
  name?: string;
  header?: React.ReactNode;
  labels?: string; //  label เดียว
  required?: boolean; //  required เดียว
  onFinish?: (values: T) => void;
  children: React.ReactNode;
}

const BaseForm = <T,>({
  name,
  header,
  labels,
  required = false,
  children,
}: BaseFormProps<T>) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mt-2">
      {/*  หัวฟอร์ม */}
      {header ? (
        <div className="mb-3 text-left">{header}</div>
      ) : (
        name && (
          <label className="block text-lg font-semibold mb-3">{name}</label>
        )
      )}

      <div className="flex items-center justify-between cursor-pointer select-none px-4 py-3 relative">
        {name && (
          <label className="">
            {name}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        {/*  label ของ input */}
        {labels && (
          <label className="flex justify-center items-center absolute left-2/3 top-2/3 transform -translate-x-2/3 -translate-y-2/3">
            {labels}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
      </div>
      {/* ช่อง input */}
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
};
//  <BaseForm
//       name="Permission Management"
//       labels="บทบาท"
//       required
//     >
//       <InputText placeholder="กรอกชื่อบทบาท" />
//     </BaseForm>

export default BaseForm;
