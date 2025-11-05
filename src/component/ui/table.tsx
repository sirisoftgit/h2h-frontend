import React, { forwardRef, useImperativeHandle, useState } from "react";

interface Props {
  fetchData: (params: any) => Promise<any>;
}

const MyDataTableReact = forwardRef((props: Props, ref) => {
  const [data, setData] = useState<any[]>([]);

  // expose function ผ่าน ref
  useImperativeHandle(ref, () => ({
    search: async (params: any) => {
      const result = await props.fetchData(params);
      setData(result.data);
    },
  }));

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>UUID</th>
            <th>Status Name</th>
            <th>Asset Status</th>
            <th>Created Date</th>
            <th>Updated Date</th>
            <th>Updated By</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.uuid}>
              <td>{item.uuid}</td>
              <td>{item.status_name}</td>
              <td>{item.asset_status}</td>
              <td>{item.created_date}</td>
              <td>{item.updated_date}</td>
              <td>{item.updated_by}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

export default MyDataTableReact;
