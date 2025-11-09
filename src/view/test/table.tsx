import { useEffect, useState } from "react";
import { IDoc } from "../../model/doc.model";
import { Link } from "react-router-dom";

const TablePage: React.FC = () => {
  const [DocData, setDocData] = useState<IDoc[]>([]);

  useEffect(() => {
    const DocListBuffer: IDoc[] = [];
    for (let a = 0; a < 10; a++) {
      // NOTE: The mock data here doesn't perfectly map to the UI columns.
      // For a better match, you'd need to adjust the IDoc type and the data generation.
      const newItem: IDoc = {
        id: a + 1,
        name: "บุญญานุช นวนชนะ" + (a + 1), // Mock Pledgor Name
        desc: a % 3 === 0 ? "เงินฝาก" : a % 3 === 1 ? "เครื่องจักร" : "ไร่นา", // Mock Asset Type
        project: "ธ.ก.ส. สาขาประจวบคีรีขันธ์", // Mock Location
        // For a real-world scenario, you'd add:
        // contractNo: "2568102811580" + (10 - a),
        // date: "28/10/2568",
        // status: a < 3 ? "รอเนินการ" : "กำลังดำเนินการ",
        sub_doc: [],
      };
      DocListBuffer.push(newItem);
    }
    setDocData(DocListBuffer);
  }, []);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(7);

  // คำนวณ index สำหรับ slice
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = DocData.slice(indexOfFirstItem, indexOfLastItem);

  // คำนวณจำนวนหน้าทั้งหมด
  const totalPages = Math.ceil(DocData.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <table className="w-[90%] mx-auto border border-black rounded-xl overflow-hidden">
        <thead>
          <tr
            style={{
              backgroundColor: "#f5f5f5",
              borderBottom: "1px solid #eee",
            }}
          >
            <th style={{ padding: "10px", textAlign: "left" }}>เลขที่สัญญา</th>
            <th style={{ padding: "10px", textAlign: "left" }}>สถานที่ทำการ</th>
            <th style={{ padding: "10px", textAlign: "left" }}>วันที่ทำการ</th>
            <th style={{ padding: "10px", textAlign: "left" }}>
              ชื่อ - นามสกุลผู้ให้หลักประกัน
            </th>
            <th style={{ padding: "10px", textAlign: "left" }}>
              ประเภทหลักทรัพย์
            </th>
            <th style={{ padding: "10px", textAlign: "left" }}>สถานะ</th>
            <th style={{ padding: "10px", textAlign: "center" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map((doc, index) => {
            const contractNo = "2568102811580" + (10 - index);
            const date = "28/10/2568";
            const status =
              index < 3
                ? "รอเนินการ"
                : index < 6
                ? "กำลังดำเนินการ"
                : "ดำเนินการแล้วเสร็จ";

            const actionIcon = status === "รอเนินการ" ? "edit" : "view";

            return (
              <tr
                key={"doc_" + index}
                style={{
                  borderBottom: "1px solid #eee",
                  backgroundColor: "#f5f5f5",
                }}
              >
                <td style={{ padding: "10px", color: "#1890ff" }}>
                  {contractNo}
                </td>
                <td style={{ padding: "10px" }}>{doc.project}</td>
                <td style={{ padding: "10px" }}>{date}</td>
                <td style={{ padding: "10px" }}>{doc.name}</td>
                <td style={{ padding: "10px" }}>{doc.desc}</td>
                <td style={{ padding: "10px" }}>{status}</td>
                <td style={{ padding: "10px", textAlign: "center" }}>
                  <button
                    style={{
                      border: "1px solid #ccc",
                      borderRadius: "5px",
                      padding: "5px 8px",
                      cursor: "pointer",
                      backgroundColor: "white",
                    }}
                  >
                    {actionIcon}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>

        <tfoot>
          <tr
            style={{
              borderTop: "1px solid #eee",
              backgroundColor: "#f9f9f9",
            }}
          >
            <td colSpan={7} style={{ textAlign: "end", padding: "15px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "end",
                }}
              >
                {/* Pagination Controls */}
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span style={{ fontSize: "14px", color: "#555" }}>
                    Showing {indexOfFirstItem + 1} to{" "}
                    {Math.min(indexOfLastItem, DocData.length)} of{" "}
                    {DocData.length}
                  </span>

                  <button
                    onClick={() => handlePageChange(1)}
                    disabled={currentPage === 1}
                    style={{
                      padding: "6px 10px",
                      cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    }}
                  >
                    {"<<"}
                  </button>
                  <button
                    onClick={() =>
                      handlePageChange(Math.max(currentPage - 1, 1))
                    }
                    disabled={currentPage === 1}
                    style={{
                      padding: "6px 10px",
                      cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    }}
                  >
                    {"<"}
                  </button>

                  {/* ปุ่มเลขหน้า */}
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i}
                      onClick={() => handlePageChange(i + 1)}
                      style={{
                        padding: "9px 16px",
                        backgroundColor:
                          currentPage === i + 1 ? "#ffffffff" : "#fff",
                        color: "#000000ff",
                        border:
                          currentPage === i + 1
                            ? "1px solid #000000ff"
                            : "1px solid #ccc",
                        borderRadius: "24px",
                        cursor: "pointer",
                      }}
                    >
                      {i + 1}
                    </button>
                  ))}

                  <button
                    onClick={() =>
                      handlePageChange(Math.min(currentPage + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    style={{
                      padding: "6px 10px",
                      cursor:
                        currentPage === totalPages ? "not-allowed" : "pointer",
                    }}
                  >
                    {">"}
                  </button>
                  <button
                    onClick={() => handlePageChange(totalPages)}
                    disabled={currentPage === totalPages}
                    style={{
                      padding: "6px 10px",
                      cursor:
                        currentPage === totalPages ? "not-allowed" : "pointer",
                    }}
                  >
                    {">>"}
                  </button>

                  <select
                    value={itemsPerPage}
                    onChange={() => {}}
                    style={{
                      border: "1px solid #ccc",
                      borderRadius: "8px",
                      padding: "6px 8px",
                      cursor: "pointer",
                    }}
                  >
                    {Array.from({ length: totalPages }, (_, i) => (
                      <option key={i} value={i + 1}>
                        {i + 1} / page
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default TablePage;
