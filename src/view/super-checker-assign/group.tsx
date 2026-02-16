import { useNavigate } from "react-router-dom"
import { Button } from "../../component/ui/button.component"
import DataTable from "../../component/ui/datatable.component"
import Layout from "../../component/ui/layout.component"
import PanelCustomHeader from "../../component/ui/panelcustomheader.component"
import { COLORS } from "../../const/color.const"
import { REQUEST_FORM_STATUS_HTML } from "../../const/requestform-status.html-const"
import PopupDialog, { IPopupRef } from "../../component/ui/popupdialog.component"
import { useRef, useState } from "react"
import { useLoading } from "../../component/ui/loading.component"
import { useToast } from "../../component/ui/toastnotify.component"
import { IEmployeeProps } from "../../model/request-form/insuranceregistration/insuranceregistration"
import BaseForm from "../../component/ui/baseform.component"
import InputText from "../../component/ui/inputtext.component"
import DataTableEdit from "../../component/ui/datatableedit.component"
import Dropdown from "../../component/ui/dropdown.component"

interface IFormData {
    teamName?: string
}

interface IErrorMessage {
    teamName?: string
    // cbsProductTypeMaster?: {
    //     cbsProductTypeCode?: string
    //     cbsProductTypeName?: string
    // }[]
}


const GroupAssignTask: React.FC = () => {

    const popupRef = useRef<IPopupRef>(null);
    const navigate = useNavigate();
    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const [submited, setSubmited] = useState<boolean>(false)
    const [formData, setFormData] = useState<IFormData>({
        teamName: undefined
    });
    const [makerDropdown, setMakerDropdown] = useState<IEmployeeProps[]>([])
    const [checkerDropdown, setCheckerDropdown] = useState<IEmployeeProps[]>([])

    const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

    const handleChange = (key: keyof IFormData, value: any) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
        if (errorMessage[key]) {
            setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
        }
    };

    const handleAdd = () => {
        setErrorMessage({})
        setSubmited(false)
        setFormData({
            teamName: undefined
        })
        setMakerDropdown([])
        setCheckerDropdown([])
        popupRef.current?.openPopup();
    }

    return (
        <div>
            <Layout header="กลุ่มทีมงาน">
                <div className="space-y-8">
                    <PanelCustomHeader header="กลุ่มทีมงาน" defaultOpen={true}
                        render={() => {
                            return <>
                                <div className="flex gap-3">
                                    <div className="w-[150px] h-[40px]">
                                        <Button
                                            text="เพิ่มเปอร์เซ็นต์กลุ่ม"
                                            outline
                                            onClick={() => { }}
                                        />
                                    </div>

                                    <div className="w-[80px] h-[40px]">
                                        <Button
                                            text="เพิ่มกลุ่ม"
                                            outline
                                            onClick={handleAdd}
                                        />
                                    </div>
                                </div>

                            </>
                        }}>
                        <div className="w-full">
                            <DataTable<[]>
                                showHeader={false}
                                data={[]}
                                showAction
                                showEdit
                                showDelete
                                columns={[{
                                    header: "ชื่อกลุ่มทีมงาน",
                                    key: "requestFormNumber",
                                    class: "whitespace-nowrap"
                                }, {
                                    header: "เปอร์เซ็นต์การรับงาน (%)",
                                    key: "loanContractNumber",
                                    class: "whitespace-nowrap"
                                }]}
                                showPagging={false}

                            />
                        </div>
                    </PanelCustomHeader>


                </div>
                <PopupDialog
                    header={"เพิ่มกลุ่มทีมงาน"}
                    ref={popupRef}
                    onClose={() => { }}
                >
                    <div className="w-full px-4 pb-4">
                        <div>
                            <div className="max-w-[1000px]">
                                <BaseForm label="ชื่อกลุ่มทีมงาน" required={true}>
                                    <InputText
                                        placeholder="ชื่อกลุ่มทีมงาน"
                                        value={formData.teamName}
                                        onChange={(e) => handleChange("teamName", e)}
                                        required
                                        submited={submited}
                                        forceErrorMessage={errorMessage.teamName}
                                    />
                                </BaseForm>
                            </div>
                            <div className="w-full">
                                <DataTableEdit
                                    header="รายการประเภทผลิตภัณฑ์"
                                    addButtonText="เพิ่มรายชื่อ"
                                    showAdd
                                    showAction
                                    // addFunction={() => {
                                    //     setFormDataArray([...formDataArray, {
                                    //         cbsProductTypeId: 0,
                                    //         cbsProductTypeCode: "",
                                    //         cbsProductTypeName: "",
                                    //         cbsAccountTypeId: 0,
                                    //     }])
                                    // }}
                                    showDelete
                                    // deleteFunction={}
                                    // onChange={(newRow, index) => {
                                    //     setFormDataArray(prev => {
                                    //         const Buffer = [...prev]
                                    //         Buffer[index] = newRow
                                    //         return Buffer
                                    //     })
                                    // }}
                                    data={[]}
                                    columns={[{
                                        header: "ชื่อผู้รับผิดชอบ Maker",
                                        key: "treeTypeId",
                                        required: true,
                                        class: "font-medium whitespace-nowrap min-w-[200px]",
                                        placeHolder: "ชื่อผู้รับผิดชอบ",
                                        maxLength: 51,
                                        type: "custom",
                                        render: (data, index) => {
                                            return <div className="px-2"><Dropdown data={makerDropdown}
                                                value={""}
                                                onChange={(e) => {}}
                                                labelKey={"employeeName"}
                                                valueKey={"employeeId"}
                                            /></div>
                                        }
                                    }]}
                                    submited={submited}
                                // errorMessages={errorMessage.cbsProductTypeMaster ?? []}
                                />
                            </div>
                        </div>
                    </div>

                </PopupDialog>
                <div className="flex mt-6 space-x-4 mb-4">
                    <div className="ml-auto flex space-x-4">
                        <Button
                            text="ย้อนกลับ"
                            bgColor={`${COLORS.BLACK[500]}`}
                            textColor="white"
                            className="p-[12px] text-[16px]"
                            onClick={() => navigate("/super-checker-assign")}
                        />
                    </div>
                </div>
            </Layout>
        </div>
    )
}

export default GroupAssignTask