import React from "react";
import MyDataTableReact from "../../components/ui/table"; // path ของ component ของคุณ

interface AssetStatusInternal {
  uuid: string;
  status_name: string;
  asset_status: string;
  created_date: string;
  updated_date: string;
  updated_by: string;
}

const Homepage: React.FC = () => {
  // ฟังก์ชันเรียก API หรือจำลองข้อมูล
  const fetchData = async (params: any): Promise<{ data: AssetStatusInternal[]; total: number }> => {
    // ตัวอย่างข้อมูล mock
    const data: AssetStatusInternal[] = Array.from({ length: 10 }).map((_, i) => ({
      uuid: String(i + 1),
      status_name: "Status " + (i + 1),
      asset_status: "Active",
      created_date: "2025-11-05",
      updated_date: "2025-11-05",
      updated_by: "Admin",
    }));

    return {
      data,
      total: 10,
    };
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Asset Status Internal</h1>
      <MyDataTableReact fetchData={fetchData} />
    </div>
  );
};

export default Homepage;
