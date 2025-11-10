import { useEffect, useState } from "react";
import { IDoc } from "../../model/doc.model";
import { Link, useNavigate } from "react-router-dom";
import DataTable from "../../share-component/datatable";
import { Button } from "../../component/ui";

const TablePage: React.FC = () => {
  const [DocData, setDocData] = useState<IDoc[]>([]);
  const navigate = useNavigate();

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

  const handleAddClick = () => {
    navigate("/doc/add");
  };

  const deleteAtIndex = (index: number) => {
    setDocData((prevItems) => {
      const newItems = prevItems.slice();
      newItems.splice(index, 1);
      return newItems;
    });
  };

  const deleteAtIndexCopy = (data: any, index: number) => {
    setDocData((prevItems) => {
      const newItems = prevItems.slice();
      newItems.splice(index, 1);
      return newItems;
    });
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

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
              borderBottom: "1px solid #DEE2E6",
            }}
          >
            <th colSpan={7} style={{ textAlign: "end", padding: "12px 16px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: "16px" }}>รายการบทบาท</span>

                <div className="w-18">
                  <Button
                    text="เพิ่ม"
                    bgColor="#20A258"
                    // iconSrc="/icons/add.svg"
                    onClick={handleAddClick}
                  />
                </div>
              </div>
            </th>
          </tr>

          <tr
            style={{
              backgroundColor: "#f5f5f5",
              borderBottom: "1px solid #DEE2E6",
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
            <th style={{ padding: "10px", textAlign: "center" }}>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map((doc, index) => {
            const contractNo = "2568102811580" + (10 - index);
            const date = "28/10/2568";
            const status =
              index < 3
                ? "รอดำเนินการ"
                : index < 6
                ? "กำลังดำเนินการ"
                : "ดำเนินการแล้วเสร็จ";

            // กำหนดเงื่อนไขซ่อนปุ่มแต่ละตัว
            const showView = true; // แสดงทุกกรณี
            const showEdit = status === "รอดำเนินการ"; // const showEdit = userRole === "admin";
            const showDelete = status !== "ดำเนินการแล้วเสร็จ"; //const showDelete = doc.isArchived === false;

            return (
              <tr
                key={"doc_" + index}
                style={{
                  borderBottom: "1px solid #DEE2E6",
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
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      justifyContent: "center",
                    }}
                  >
                    {/* ปุ่ม View */}
                    {/* {showView && (
                      <Link to={`/doc/view/${index + 1}`}>
                        <Button
                          iconSrc="/icons/view.svg"
                          outline={true}
                         iconSize={1}
                          borderColor="#1C72CF"
                        />
                      </Link>
                    )} */}

                    {/* ปุ่ม Edit */}
                    {/* {showEdit && (
                      // <Link to={`/doc/edit/${index + 1}`}>
                      //   <Button
                      //     iconSrc="/icons/edit.svg"
                      //     borderColor="#00A371"
                      //     outline={true}
                      //   />
                      // </Link>
                    )} */}

                    {/* ปุ่ม Delete */}
                    {/* {showDelete && (
                      // <Button
                      //   iconSrc="/icons/delete.svg"
                      //   borderColor="#FF0000"
                      //   outline={true}
                      //   onClick={() => deleteAtIndex(index)}
                      // />
                    )} */}
                  </div>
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
                        color: "#1659A2",
                        border:
                          currentPage === i + 1
                            ? "1px solid #1659A2"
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
                    value={currentPage}
                    onChange={(e) => handlePageChange(Number(e.target.value))}
                    style={{
                      border: "1px solid #ccc",
                      borderRadius: "8px",
                      padding: "6px 8px",
                      cursor: "pointer",
                      width: "80px",
                      color: "#495057",
                    }}
                  >
                    {Array.from({ length: totalPages }, (_, i) => (
                      <option key={i} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </td>
          </tr>
        </tfoot>
      </table>

      {/* <div>
        <DataTable
          data={DocData}
          columns={[
            {
              header: "Name",
              key: "name",
              class: "",
            },
            {
              header: "Description",
              key: "desc",
              class: "",
            },
            {
              header: "Custom Action",
              key: "customAction",
              class: "",
              render: (row, index) => (
                <div style={{ display: "flex", justifyContent: "start" }}>
                  <button onClick={() => alert(row.name)}>Say Hi</button>
                </div>
              ),
            },
          ]}
          showNo={true}
          currentPage={1}
          showAction={true}
          viewMode="redirect"
          viewRedirectTo={{
            path: "/doc/view/",
            key: "id",
            queryParam: ["name", "project"],
          }}
          deleteFunction={deleteAtIndexCopy}
        />
      </div> */}
    </div>
  );
};

export default TablePage;
