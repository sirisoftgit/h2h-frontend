import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../../../component/ui/layout.component";
import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import DataTable from "../../../component/ui/datatable.component";
import Panel from "../../../component/ui/panel.component";
import InputTextArea from "../../../component/ui/inputtextarea.component";

type Params = {
    id?: string;
};

const EmailForm: React.FC = () => {

    const { id } = useParams<Params>();

    useEffect(() => {

    }, [id])

    return (
        <div>
            <Layout header="การตั้งค่าการแจ้งเตือน">
                <div className={`bg-white border rounded-[12px] overflow-hidden`}>
                    <div className="flex items-center justify-between cursor-pointer h-[72px] px-[20px]">
                        {/* <div className="flex items-center"> */}
                        <h5 className="text-[16px] text-[#343A40] font-bold w-[calc(65%-8px)]">การตั้งค่าการแจ้งเตือน (E-mail)</h5>

                        <div className="w-[calc(35%-8px)] border-t border-b border-gray-200 flex">
                            <h5 className="w-1/2 text-[16px] text-[#343A40] font-bold">ข้อมูล</h5>
                            <h5 className="w-1/2 text-[16px] text-[#343A40] font-bold">คำแทน</h5>
                        </div>

                        {/* </div> */}
                    </div>
                    <div className="flex gap-6 px-10 pb-6">
                        <div className="w-[calc(65%-8px)]">
                            <BaseForm label="หัวข้อการแจ้งเตือน" >
                                <InputText
                                    placeholder="หัวข้อการแจ้งเตือน"
                                    value={""}
                                    maxLength={51}
                                    disabled
                                />
                            </BaseForm>
                            <BaseForm label="เรื่อง" required>
                                <InputText
                                    placeholder="เรื่อง"
                                    value={""}
                                    maxLength={51}

                                />
                            </BaseForm>
                            <BaseForm label="ถึง" required>
                                <InputText
                                    placeholder="ถึง"
                                    value={""}
                                    maxLength={51}

                                />
                            </BaseForm>
                            <BaseForm label="สำเนาถึง" >
                                <InputText
                                    placeholder="สำเนาถึง"
                                    value={""}
                                    maxLength={51}

                                />
                            </BaseForm>
                            <BaseForm label="ส่วนหัว" required>
                                <InputTextArea
                                    placeholder="ส่วนหัว"
                                    value={""}
                                    maxLength={51}

                                />
                            </BaseForm>
                            <BaseForm label="เนื้อหา" required>
                                <InputTextArea
                                    placeholder="เนื้อหา"
                                    value={""}
                                    maxLength={51}

                                />
                            </BaseForm>
                            <BaseForm label="ส่วนล่าง" required>
                                <InputTextArea
                                    placeholder="ส่วนล่าง"
                                    value={""}
                                    maxLength={51}
                                />
                            </BaseForm>
                        </div>
                        <div className="w-[calc(35%-8px)] flex">
                          
                        </div>
                    </div>
                </div>
            </Layout>

        </div>
    );
}

export default EmailForm;