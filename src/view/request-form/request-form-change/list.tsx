import { useRef, useState } from "react";
import { useParams } from "react-router-dom";
import PopupDialog, { IPopupRef } from "../../../component/ui/popupdialog.component";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import Layout from "../../../component/ui/layout.component";
import { Button } from "../../../component/ui/button.component";
import Checkbox from "../../../component/ui/checkbox.component";
import ShareSection from "./share-section.component";
import { useDialog } from "../../../component/ui/dialog.component";
import Panel from "../../../component/ui/panel.component";
import { DBDresponseform } from "../businesssecurityagreement/dbdresponseform";
import { Insuranceform } from "../businesssecurityagreement/insuranceform";
import { IinsuranceProps } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { RequestFormChangeForm } from "./requestformchangeform";

type Params = {
    id?: string;
};

const InsuranceregistrationChangePage: React.FC = () => {
    const { id } = useParams<Params>();
    const [mode, setMode] = useState<"edit" | "view">("view");

    //edit popup ref
    const popupRef = useRef<IPopupRef>(null);

    //old data set
    const [prevData, setPrevDate] = useState<any>({});

    //new data set
    const [editData, setEditData] = useState<any>({});

    //control prev or edit
    const [currentEditTarget, setCurrentEditTarget] = useState<number[]>([])
    const [currentEditTargetDialog, setCurrentEditTargetDialog] = useState<number[]>([])

    const [listCkeckBox, setCheckBox] = useState<{ id: number, text: string, children?: any[] }[]>([
        {
            id: 1,
            text: "section 1",
            children: [
                {
                    id: 5,
                    text: "section 5"
                },
                {
                    id: 6,
                    text: "section 6"
                }
            ]
        },
        {
            id: 2,
            text: "section 2"
        },
        {
            id: 3,
            text: "section 3"
        },
        {
            id: 4,
            text: "section 4"
        }
    ])

    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const { openConfirmDialog } = useDialog();

    const handleConfirmDelete = (section: number) => {
        openConfirmDialog({
            title: "ยืนยันการลบข้อมูล",
            message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
            onClose: () => { },
            onConfirm: () => {
                const removeTarget = listCkeckBox.find((target) => (target.id === section))
                if (removeTarget) {
                    const removeArray: number[] = []
                    removeArray.push(section)
                    removeTarget.children?.forEach((child) => {
                        removeArray.push(child.id)
                    })
                    setCurrentEditTarget(currentEditTarget.filter((item) => { return !removeArray.includes(item) }))
                }
            },
        })
    }

    return (
        <>
            <Layout header="จดแก้ไข/เปลี่ยนแปลงสัญญาหลักประกัน">
                <PopupDialog ref={popupRef} header="รายการแก้ไขสัญญาหลักประกัน" width={"min-w-[500px]"}>
                    <div className="px-[1.5rem] pb-[1.5rem] grid grid-cols-1 gap-[0.7rem]">
                        {listCkeckBox.map((list, index) => {
                            return <div key={index}>
                                <Checkbox
                                    label={list.text}
                                    checked={currentEditTargetDialog.includes(list.id)} bgColor="#009640"
                                    onChange={() => {
                                        if (currentEditTargetDialog.indexOf(list.id) === -1) {
                                            const checkArray: number[] = []
                                            list.children?.forEach((localChild) => {
                                                checkArray.push(localChild.id)
                                            })
                                            setCurrentEditTargetDialog([...currentEditTargetDialog, list.id,...checkArray]);
                                        }
                                        else {
                                            const checkArray: number[] = []
                                            list.children?.forEach((localChild) => {
                                                checkArray.push(localChild.id)
                                            })
                                            setCurrentEditTargetDialog(currentEditTargetDialog.filter((item) => { return item != list.id && !checkArray.includes(item) }))
                                        }
                                    }}
                                />
                                {
                                    list.children && <div className="pl-[2rem] pt-[0.7rem] grid grid-cols-1 gap-[0.7rem]">
                                        {
                                            list.children.map((child, index) => {
                                                return <div key={index}>
                                                    <Checkbox
                                                        label={child.text}
                                                        checked={currentEditTargetDialog.includes(child.id)} bgColor="#009640"
                                                        onChange={() => {
                                                            if (currentEditTargetDialog.indexOf(child.id) === -1) {
                                                                if (currentEditTargetDialog.indexOf(list.id) === -1) {
                                                                    setCurrentEditTargetDialog([...currentEditTargetDialog, list.id, child.id]);
                                                                }
                                                                else {
                                                                    setCurrentEditTargetDialog([...currentEditTargetDialog, child.id]);
                                                                }
                                                            }
                                                            else {
                                                                const bufferList = [...currentEditTargetDialog]
                                                                const checkArray: number[] = []
                                                                list.children?.forEach((localChild) => {
                                                                    if (child.id !== localChild.id) checkArray.push(localChild.id)
                                                                })

                                                                const hasSome = checkArray.some((id) => bufferList.includes(id));

                                                                if (!hasSome) {
                                                                    setCurrentEditTargetDialog(currentEditTargetDialog.filter((item) => { return (item != child.id) && (item != list.id) }))
                                                                }
                                                                else {
                                                                    setCurrentEditTargetDialog(currentEditTargetDialog.filter((item) => { return item != child.id }))
                                                                }
                                                            }
                                                        }}
                                                    />
                                                </div>
                                            })
                                        }
                                    </div>
                                }
                            </div>
                        })}
                        <div className="w-full flex justify-end items-center gap-[1rem]">
                            <div className="w-[71px]">
                                <Button
                                    text={"ยกเลิก"}
                                    bgColor="#6C757E"
                                    textColor="white"
                                    className="p-[12px] text-[16px]"
                                    onClick={() => {
                                        popupRef.current?.closePopup()
                                    }}
                                />
                            </div>
                            <div className="w-[100px]">
                                <Button
                                    text="บันทึก"
                                    className="p-[12px] text-[16px]"
                                    onClick={() => {
                                        setCurrentEditTarget(currentEditTargetDialog)
                                        popupRef.current?.closePopup()
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </PopupDialog>
                <div className="space-y-8 mt-8 px-4">
                    <Panel header="ผลการตอบกลับจาก DBD" defaultOpen={true}>
                        <DBDresponseform />
                    </Panel>

                    <Panel header="แก้ไข/เปลี่ยนแปลงสัญญาหลักประกัน" defaultOpen={true}>
                        <RequestFormChangeForm />
                    </Panel>

                    <div className="bg-white border rounded-[12px] overflow-hidden">
                        <div className="flex items-center justify-between cursor-pointer select-none h-[94px]">
                            <div className="w-full flex items-center gap-2 mx-[20px] justify-between">
                                <h3 className="font-bold">การแก้ไขรายการจดทะเบียนสัญญาหลักประกันทางธุรกิจ โดยขอแก้ไขรายการต่าง ดังนี้</h3>
                                <div className="w-[131px] h-[34px]">
                                    <Button
                                        text="เพิ่มรายการแก้ไข"
                                        textColor="#ffffff"
                                        textSize={14}
                                        onClick={() => {
                                            setCurrentEditTargetDialog(currentEditTarget)
                                            popupRef.current?.openPopup()
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                        {/*all section*/}
                        <div className={`${currentEditTarget.includes(1) ? "" : "hidden"} w-full`}>
                            <ShareSection header={"Section 1"}
                                onDelete={() => { handleConfirmDelete(1) }}>
                                This is Section 1 Body
                            </ShareSection>
                        </div>
                        <div className={`${currentEditTarget.includes(2) ? "" : "hidden"} w-full`}>
                            <ShareSection header={"Section 2"}
                                onDelete={() => { handleConfirmDelete(2) }}>
                                This is Section 2 Body
                            </ShareSection>
                        </div>
                        <div className={`${currentEditTarget.includes(3) ? "" : "hidden"} w-full`}>
                            <ShareSection header={"Section 3"}
                                onDelete={() => { handleConfirmDelete(3) }}>
                                This is Section 3 Body
                            </ShareSection>
                        </div>
                        <div className={`${currentEditTarget.includes(4) ? "" : "hidden"} w-full`}>
                            <ShareSection header={"Section 4"}
                                onDelete={() => { handleConfirmDelete(4) }}>
                                This is Section 4 Body
                            </ShareSection>
                        </div>
                    </div>

                    <Panel header="ผู้ลงนาม" defaultOpen={true}>
                        <Insuranceform onChange={() => { }} />
                    </Panel>
                </div>
            </Layout>
            <Layout header="ข้อมูลสัญญาหลักประกัน">
                {"ข้อมูลเก่า"}
            </Layout>
        </>)
}

export default InsuranceregistrationChangePage;