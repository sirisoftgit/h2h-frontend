import React from "react";

interface BaseFormProps<T = Record<string, unknown>> {
  name?: string;
  header?: React.ReactNode;
  labels?: string;          //  label เดียว
  required?: boolean;       //  required เดียว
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
    <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 mt-2">
      {/*  หัวฟอร์ม */}
      {header ? (
        <div className="mb-3">{header}</div>
      ) : (
        name && <label className="block text-lg font-semibold mb-3">{name}</label>
      )}

      {/*  label ของ input */}
      {labels && (
        <label className="text-sm font-medium text-gray-700 mb-1">
          {labels}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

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

