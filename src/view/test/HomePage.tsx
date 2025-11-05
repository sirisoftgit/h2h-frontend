import { useEffect, useState } from "react";
import { IDoc } from "../../model/doc.model";
import { Link } from "react-router-dom";
import DataTable from "../../share-component/datatable";

const Homepage: React.FC = () => {
 const [DocData, setDocData] = useState<IDoc[]>([]);

    useEffect(() => {
        const DocListBuffer: IDoc[] = []
        for (let a = 0; a < 10; a++) {
            // NOTE: The mock data here doesn't perfectly map to the UI columns.
            // For a better match, you'd need to adjust the IDoc type and the data generation.
            const newItem: IDoc = {
                id: a + 1,
                name: "บุญญานุช นวนชนะ" + (a + 1), // Mock Pledgor Name
                desc: (a % 3 === 0 ? "เงินฝาก" : a % 3 === 1 ? "เครื่องจักร" : "ไร่นา"), // Mock Asset Type
                project: "ธ.ก.ส. สาขาประจวบคีรีขันธ์", // Mock Location
                // For a real-world scenario, you'd add:
                // contractNo: "2568102811580" + (10 - a), 
                // date: "28/10/2568", 
                // status: a < 3 ? "รอเนินการ" : "กำลังดำเนินการ", 
                sub_doc: []
            }
            DocListBuffer.push(newItem)
        }
        setDocData(DocListBuffer)
    }, []);

    const deleteAtIndex = (index: number) => {
        setDocData(prevItems => {
            const newItems = prevItems.slice();
            newItems.splice(index, 1);
            return newItems;
        });
    }

    const deleteAtIndexCopy = (data: any, index: number) => {
        setDocData(prevItems => {
            const newItems = prevItems.slice();
            newItems.splice(index, 1);
            return newItems;
        });
    }

    return (<div>
        <h1>รายการสัญญาหลักประกัน</h1> {/* Updated title */}
        <Link to="/doc/add"><button>เพิ่มสัญญา</button></Link> {/* Updated button text */}
        <table style={{ marginLeft: 'auto', marginRight: 'auto', width: '90%', borderCollapse: 'collapse' }}>
            {/* Simple table with minimal styling. For the full UI, you need extensive CSS. */}
            <thead>
                <tr style={{ backgroundColor: '#f5f5f5',borderBottom: '1px solid #eee' }}>
                    <th style={{ padding: '10px', textAlign: 'left' }}>เลขที่สัญญา</th>
                    <th style={{ padding: '10px', textAlign: 'left' }}>สถานที่ทำการ</th>
                    <th style={{ padding: '10px', textAlign: 'left' }}>วันที่ทำการ</th>
                    <th style={{ padding: '10px', textAlign: 'left' }}>ชื่อ - นามสกุลผู้ให้หลักประกัน</th>
                    <th style={{ padding: '10px', textAlign: 'left' }}>ประเภทหลักทรัพย์</th>
                    <th style={{ padding: '10px', textAlign: 'left' }}>สถานะ</th>
                    <th style={{ padding: '10px', textAlign: 'center' }}>Action</th>
                </tr>
            </thead>
            <tbody>
                {DocData.map((doc, index) => {
                    const contractNo = "2568102811580" + (10 - index); // Mock contract No
                    const date = "28/10/2568"; // Mock date
                    const status = index < 3 ? "รอเนินการ" : index < 6 ? "กำลังดำเนินการ" : "ดำเนินการแล้วเสร็จ"; // Mock status
                    
                    // Determine which icon to show based on the status in the image
                    const actionIcon = status === "รอเนินการ" ? "edit" : "view"; 
                    
                    return (
                        <tr key={"doc_" + index} style={{ borderBottom: '1px solid #eee',backgroundColor: '#f5f5f5' }}>
                            <td style={{ padding: '10px', color: '#1890ff' }}>{contractNo}</td>
                            <td style={{ padding: '10px' }}>{doc.project}</td>
                            <td style={{ padding: '10px' }}>{date}</td>
                            <td style={{ padding: '10px' }}>{doc.name}</td>
                            <td style={{ padding: '10px' }}>{doc.desc}</td>
                            <td style={{ padding: '10px' }}>{status}</td>
                            <td style={{ padding: '10px', textAlign: 'center' }}>
                                {/* Use an icon-like button */}
                                <button style={{ border: '1px solid #ccc', borderRadius: '5px', padding: '5px 8px', cursor: 'pointer', backgroundColor: 'white' }}>
                                    {actionIcon} 
                                </button>
                                {/* Removed view/edit/delete buttons to match the image's single action column */}
                            </td>
                        </tr>
                    )
                })}
            </tbody>
        </table>

        

        {/* --- Using the custom DataTable component --- */}
        {/* If your custom DataTable component is capable of the UI, 
        you should use it instead of the plain HTML table above. 
        You would need to update the `columns` prop to match the Thai labels and data keys. */}

        {/* <DataTable data={DocData} columns={[{
                header: "เลขที่สัญญา",
                key: "contractNo", // Assuming your IDoc had this
                class: ""
            }, {
                header: "สถานที่ทำการ",
                key: "project",
                class: ""
            }, {
                header: "วันที่ทำการ",
                key: "date", // Assuming your IDoc had this
                class: ""
            }, {
                header: "ชื่อ - นามสกุลผู้ให้หลักประกัน",
                key: "name",
                class: ""
            }, {
                header: "ประเภทหลักทรัพย์",
                key: "desc",
                class: ""
            }, {
                header: "สถานะ",
                key: "status", // Assuming your IDoc had this
                class: ""
            }, {
                header: 'Action',
                key: 'customAction',
                class: "",
                render: (row, index) => <div style={{display:"flex" ,justifyContent:"start"}}>
                    <button onClick={() => alert("Action on " + row.name)}>Icon</button>
                </div>
            }]}
                showNo={false} // The image doesn't show a 'No.' column
                currentPage={1}
                showAction={false} // Set to false if using the 'customAction' render
                viewMode="redirect"
                viewRedirectTo={{
                    path: "/doc/view/",
                    key: "id",
                    queryParam: ["name", "project"]
                }}
                deleteFunction={deleteAtIndexCopy}
            />
        */}
    </div>);
};

export default Homepage;
