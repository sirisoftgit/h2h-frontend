import React, { useState, useEffect } from "react";

interface AssetStatusInternal {
  uuid: string;
  status_name: string;
  asset_status: string;
  created_date: string;
  updated_date: string;
  updated_by: string;
}

interface Props {
  fetchData: (params: {
    page_index: number;
    page_size: number;
  }) => Promise<{ data: AssetStatusInternal[]; total: number }>;
  pageSize?: number;
}

const MyDataTableReact: React.FC<Props> = ({ fetchData, pageSize = 10 }) => {
  const [data, setData] = useState<AssetStatusInternal[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  const loadData = async (page = 1) => {
    setLoading(true);
    const res = await fetchData({ page_index: page, page_size: pageSize });
    setData(res.data);
    setTotalRecords(res.total);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const totalPages = Math.ceil(totalRecords / pageSize);

  const onView = (row: AssetStatusInternal) => {
    console.log("View", row);
  };

  const onEdit = (row: AssetStatusInternal) => {
    console.log("Edit", row);
  };

  const onDelete = async (row: AssetStatusInternal) => {
    if (window.confirm("Are you sure to delete?")) {
      console.log("Delete", row);
      await loadData(currentPage);
    }
  };

  return (
    <div className="w-full">
      {loading && <div className="text-center py-4">Loading...</div>}

      <table className="min-w-full bg-white border-separate border-spacing-0">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="px-4 py-2">Status Name</th>
            <th className="px-4 py-2">Asset Status</th>
            <th className="px-4 py-2">Created Date</th>
            <th className="px-4 py-2">Updated Date</th>
            <th className="px-4 py-2">Updated By</th>
            <th className="px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={row.uuid} className="hover:bg-gray-50">
              <td className="px-4 py-2">{row.status_name}</td>
              <td className="px-4 py-2">{row.asset_status}</td>
              <td className="px-4 py-2">{row.created_date}</td>
              <td className="px-4 py-2">{row.updated_date}</td>
              <td className="px-4 py-2">{row.updated_by}</td>

              <td className="px-4 py-2 flex gap-2">
                <button
                  className="px-2 py-1 text-sm border rounded"
                  onClick={() => onView(row)}
                >
                  View
                </button>
                <button
                  className="px-2 py-1 text-sm border rounded"
                  onClick={() => onEdit(row)}
                >
                  Edit
                </button>
                <button
                  className="px-2 py-1 text-sm border rounded text-red-500"
                  onClick={() => onDelete(row)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-end items-center gap-2 mt-4">
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          disabled={currentPage === 1}
          onClick={() => {
            setCurrentPage(currentPage - 1);
            loadData(currentPage - 1);
          }}
        >
          Prev
        </button>
        <span>
          {currentPage} / {totalPages}
        </span>
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          disabled={currentPage === totalPages}
          onClick={() => {
            setCurrentPage(currentPage + 1);
            loadData(currentPage + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default MyDataTableReact;
