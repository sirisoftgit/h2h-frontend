import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Layout from "../../../component/ui/layout.component";
import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import DataTable from "../../../component/ui/datatable.component";
import Panel from "../../../component/ui/panel.component";
import InputTextArea from "../../../component/ui/inputtextarea.component";
import { Button } from "../../../component/ui/button.component";
import { COLORS } from "../../../const/color.const";
import { IRoleData } from "../../../model/role.model";
import { useLoading } from "../../../component/ui/loading.component";
import DropdownMultiple from "../../../component/ui/dropdownmultiple.component";
import NotificationService from "../../../service/notification.service";
import { useToast } from "../../../component/ui/toastnotify.component";




export interface IEmailForm {
    emailNotificationId?: number,
    emailNotificationName?: string,
    subject?: string,
    receiver?: string[]
    cc?: string[]
    header?: string,
    body?: string,
    footer?: string
}

type Params = {
    id?: string;
};

const EmailForm: React.FC = () => {

    const { id } = useParams<Params>();
    const [emailForm, setEmailForm] = useState<IEmailForm>({});
    const [urlByRole, setUrlByRole] = useState("request-form")
    const { showLoading, hideLoading } = useLoading();
    const [submited, setSubmited] = useState<boolean>(false);
    const [roleDropDown, setRoleDropDown] = useState<
        IRoleData[]
    >([]);
    const { success, error } = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        handleGetData()
        setUrlByRole("setting/notifications/list")

        showLoading();
        NotificationService.getEmailFormById(Number(id))
            .then((res) => {
                setEmailForm(res.emailAppNotification || {})
            })
        hideLoading()
    }, [])

    const handleGetData = () => {
        showLoading();
        NotificationService.getCreateEmapl()
            .then((res) => {
                setRoleDropDown(res.roles ?? [])
            })
            .catch(() => { });

        hideLoading()
    };

    const handleChange = (path: string | string[], value: any) => {
        setEmailForm((prev) => {
            if (!prev) return prev;

            const keys = Array.isArray(path) ? path : [path];

            const updated = { ...prev };
            let current: any = updated;

            for (let i = 0; i < keys.length - 1; i++) {
                const key = keys[i];

                // ถ้ายังไม่มี object ให้สร้างก่อน
                if (!current[key]) {
                    current[key] = {};
                } else {
                    current[key] = { ...current[key] };
                }

                current = current[key];
            }

            current[keys[keys.length - 1]] = value;
            return updated;
        });
    };

    const handleSave = () => {
        setSubmited(true)

        if (!emailForm?.subject || !emailForm?.header
            || !emailForm.footer || !emailForm.body
            || !emailForm.receiver || !emailForm.cc
        ) {
            return
        }


        const payload: IEmailForm = {
            emailNotificationId: Number(id),
            subject: emailForm.subject,
            receiver: emailForm.receiver,
            cc: emailForm.cc,
            header: emailForm.header,
            body: emailForm.body,
            footer: emailForm.footer
        };

        console.log("test", payload)

        NotificationService.updateNotificationEmail(payload)
            .then(() => {
                success({
                    title: "บันทึกสำเร็จ",
                });
                hideLoading()
                navigate("/setting/notifications/list");
            })
            .catch((err) => {
                error({ title: err.error });
                hideLoading()
            });
        // if (!emailForm || editIndex === null || !value) return;

        // const newDeposits = [...value];
        // newDeposits[editIndex] = emailForm;

        // onChange?.(newDeposits);

        // popupRef.current?.closePopup();
    };

    const copy = (text: string) => {
        navigator.clipboard.writeText(text);
    };


    const mockInfo = [
        {
            id: 1,
            info: "ประเภทการจดทะเบียน",
            replacementword: "{RegistrationType}"
        },
        {
            id: 2,
            info: "คำนำหน้าชื่อ",
            replacementword: "{Title}"
        },
        {
            id: 3,
            info: "ชื่อ",
            replacementword: "{FirstName}"
        },
        {
            id: 4,
            info: "นามสกุล",
            replacementword: "{LastName}"
        },
        {
            id: 5,
            info: "ชื่อนิติบุคคล",
            replacementword: "{JuristicName}"
        },
        {
            id: 6,
            info: "CIF",
            replacementword: "{CIF}"
        },
        {
            id: 7,
            info: "ชื่อสาขา",
            replacementword: "{BranchName}"
        },
        {
            id: 8,
            info: "ผลการอนุมัติ",
            replacementword: "{ApprovalResults}"
        },
        {
            id: 9,
            info: "วันที่ DBD ส่งเอกสารแจ้งผล",
            replacementword: "{NotificationDate}"
        },
    ];


    useEffect(() => {

    }, [id])

    return (
        <div>
            <Layout header="การตั้งค่าการแจ้งเตือน">
                <div className={`bg-white border rounded-[12px] overflow-hidden`}>
                    <div className="w-full flex">
                        <div className="min-h-[20px] w-full min-w-[500px]">
                            <div className="grid grid-cols-1">
                                <div className="flex items-center justify-between cursor-pointer h-[72px] px-[20px]">
                                    <h5 className="text-[16px] text-[#343A40] font-bold w-[calc(100%-8px)]">การตั้งค่าการแจ้งเตือน (E-mail)</h5>
                                </div>
                                <div className="flex gap-6 px-10 pb-6">
                                    <div className="w-[calc(100%-8px)]">
                                        <BaseForm label="หัวข้อการแจ้งเตือน" >
                                            <InputText
                                                placeholder="หัวข้อการแจ้งเตือน"
                                                value={emailForm.emailNotificationName}
                                                maxLength={51}
                                                disabled
                                            />
                                        </BaseForm>
                                        <BaseForm label="เรื่อง" required={true}>
                                            <InputText
                                                placeholder="เรื่อง"
                                                value={emailForm.subject}
                                                maxLength={51}
                                                onChange={(e) => handleChange("subject", e)}
                                                required
                                                submited={submited}
                                            />
                                        </BaseForm>
                                        <BaseForm label="ถึง" required={true}>
                                            <DropdownMultiple
                                                value={emailForm.receiver}
                                                data={roleDropDown}
                                                onChange={(e) =>handleChange("receiver", e)}
                                                labelKey={"roleName"}
                                                valueKey={"roleId"}
                                                submited={true}
                                                required={true}
                                            />
                                        </BaseForm>
                                        <BaseForm label="สำเนาถึง" >
                                            <DropdownMultiple
                                                value={emailForm.cc}
                                                data={roleDropDown}
                                                onChange={(e) => handleChange("cc", e)}
                                                labelKey={"roleName"}
                                                valueKey={"roleId"}
                                            />
                                        </BaseForm>
                                        <BaseForm label="ส่วนหัว" required={true}>
                                            <InputTextArea
                                                placeholder="ส่วนหัว"
                                                value={emailForm.header}
                                                maxLength={51}
                                                onChange={(e) => handleChange("header", e)}
                                                required
                                                submited={submited}

                                            />
                                        </BaseForm>
                                        <BaseForm label="เนื้อหา" required={true}>
                                            <InputTextArea
                                                placeholder="เนื้อหา"
                                                value={emailForm.body}
                                                maxLength={51}
                                                onChange={(e) => handleChange("body", e)}
                                                required
                                                submited={submited}
                                            />
                                        </BaseForm>
                                        <BaseForm label="ส่วนล่าง" required={true}>
                                            <InputTextArea
                                                placeholder="ส่วนล่าง"
                                                value={emailForm.footer}
                                                maxLength={51}
                                                onChange={(e) => handleChange("footer", e)}
                                                required
                                                submited={submited}
                                            />
                                        </BaseForm>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4 min-h-[20px] min-w-[500px]">
                            <DataTable
                                showHeader={false}
                                showPagging={false}
                                data={mockInfo}
                                columns={[{
                                    header: "ข้อมูล",
                                    key: "info"
                                },
                                {
                                    header: "คำแทน",
                                    key: "replacementword",
                                    render: (data) => {
                                        return <div className="flex gap-[0.5rem]">
                                            <div>
                                                <img
                                                    src={"/icons/copytext-icon.svg"}
                                                    alt="icon"
                                                    className={`w-5 h-3.5 mt-3 cursor-pointer`}
                                                    onClick={() => copy(data.replacementword)}
                                                />
                                            </div>
                                            <div className="p-[0.5rem] border border-[#F0F0F0] bg-[#F0F0F0] rounded-[6px]">{data.replacementword}</div>
                                        </div>
                                    }
                                }]}
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-8 px-4">
                    <div className="w-[90px] h-[40px]">
                        <Link to={"/" + urlByRole + ""}>
                            <Button
                                text="ย้อนกลับ"
                                bgColor={`${COLORS.BLACK[500]}`}
                                textColor="#ffffffff"
                                className="w-[140px] h-[34px]"
                            />
                        </Link>
                    </div>
                    <div className="w-[90px] h-[40px]">
                        <Button
                            text="บันทึก"
                            bgColor={`${COLORS.GREEN[600]}`}
                            textColor="#ffffff"
                            onClick={handleSave}
                        />
                    </div>

                </div>
            </Layout>

        </div>
    );
}



export default EmailForm;