import { useNavigate } from "react-router-dom"
import { Button } from "../../component/ui/button.component"
import DataTable from "../../component/ui/datatable.component"
import Layout from "../../component/ui/layout.component"
import PanelCustomHeader from "../../component/ui/panelcustomheader.component"
import { COLORS } from "../../const/color.const"
import { REQUEST_FORM_STATUS_HTML } from "../../const/requestform-status.html-const"
import PopupDialog, { IPopupRef } from "../../component/ui/popupdialog.component"
import { useEffect, useRef, useState } from "react"
import { useLoading } from "../../component/ui/loading.component"
import { useToast } from "../../component/ui/toastnotify.component"
import { IEmployeeProps } from "../../model/request-form/insuranceregistration/insuranceregistration"
import BaseForm from "../../component/ui/baseform.component"
import InputText from "../../component/ui/inputtext.component"
import DataTableEdit from "../../component/ui/datatableedit.component"
import Dropdown from "../../component/ui/dropdown.component"
import RequestFormService from "../../service/requestform.service"
import { IListTeam, IMakerCheckerDropdown, IRequestFormList, ITeam, ITeamUpdate, IUpdateTeam } from "../../model/request-form/dashboard.model"
import TooltipCustom from "../../component/ui/tooltipcustom.component"
import { InputNumber, Tree } from "antd"
import InputNumberFormat from "../../component/ui/inputnumber.component"
import { IEmployee } from "../../model/employee.model"
import { IPaggingSearch } from "../../model/common.model"
import { useDialog } from "../../component/ui/dialog.component"

interface IFormData {
    assigneeGroupId?: number
    weightedPercentage?: number
    assigneeGroupName?: string
    sequenceNumber?: number
}

// interface IFormDataPercentage {

// }

interface IErrorMessage {
    assigneeGroupId?: number
    weightedPercentage?: number
    assigneeGroupName?: string
    sequenceNumber?: number
    // cbsProductTypeMaster?: {
    //     cbsProductTypeCode?: string
    //     cbsProductTypeName?: string
    // }[]
}




const GroupAssignTask: React.FC = () => {

    const popupRefTeam = useRef<IPopupRef>(null);
    const popupRefPercentage = useRef<IPopupRef>(null);
    const navigate = useNavigate();
    const { showLoading, hideLoading } = useLoading();
    const { success, error } = useToast();
    const [submited, setSubmited] = useState<boolean>(false)
    const [submitedMaker, setSubmitedMaker] = useState<boolean>(false)
    const [expandRowIndex, setExpandRowIndex] = useState<number>()
    const [submitedChecker, setSubmitedChecker] = useState<boolean>(false)
    const [submitedValidate, setSubmitedValidate] = useState<boolean>(false)
    const [openDialog, setOpenDialog] = useState<boolean>(false)
    const [formData, setFormData] = useState<IFormData>({
        assigneeGroupName: undefined
    });
    const { openConfirmDialog, openWarningDialog } = useDialog();

    const [listteam, setListTeam] = useState<IListTeam[]>([]);

    const [formDataPercentage, setFormDataPercentage] = useState<IFormData[]>([
        {
            assigneeGroupId: undefined,
            weightedPercentage: undefined
        }
    ]);

    const [expandTrigger, setExpandTrigger] = useState(0)


    const [makerDropdown, setMakerDropdown] = useState<IEmployeeProps[]>([])
    const [checkerDropdown, setCheckerDropdown] = useState<IEmployeeProps[]>([])

    const [mode, setMode] = useState<"add" | "edit" | "view">("add");


    const [makerCheckerDropdown] =
        useState<IMakerCheckerDropdown>({
            selectedCheckerCode: [],
            selectedMakerCode: [],
            superchcekerOrgId: "",
            maker: [],
            checker: []
        });

    interface IMakerRow {
        memberId?: number,
        assignedMaker?: number
    }

    const [makerData, setMakerData] = useState<IMakerRow[]>([
        { assignedMaker: undefined }
    ]);

    interface ICheckerRow {
        memberId?: number,
        assignedChecker?: number
    }

    const [checkerData, setCheckerData] = useState<ICheckerRow[]>([
        { assignedChecker: undefined }
    ]);

    const [pagging, setPagging] = useState<IPaggingSearch>({
        page: 1,
        size: 20,
    });


    const [errorMessage, setErrorMessage] = useState<IErrorMessage>({})

    const handleGetData = (pagging: IPaggingSearch) => {
        showLoading();
        RequestFormService.getSomeTeam(pagging)
            .then((res) => {
                setListTeam(res);
                hideLoading();
            })
            .catch((err) => {
                hideLoading();
                error({ title: err.error });
            })
    };

    useEffect(() => {
        setExpandTrigger(0)
        setExpandRowIndex(undefined)
        handleGetData(pagging);
    }, [])

    const handleGetDataTeamPercentage = () => {
        showLoading();
        RequestFormService.GetTeamWithWorkload()
            .then((res) => {
                setFormDataPercentage(
                    res.length > 0
                        ? res.map((item: any) => ({
                            assigneeGroupId: item.assigneeGroupId,
                            weightedPercentage: item.weightedPercentage
                        }))
                        : [{
                            assigneeGroupId: undefined,
                            weightedPercentage: undefined
                        }]
                )
                hideLoading();
            })
            .catch((err) => {
                hideLoading();
                error({ title: err.error });
            })
    };

    const handleGetDropdown = () => {
        showLoading()
        RequestFormService.getTeamMakerCheckerDropdown(makerCheckerDropdown).then(res => {
            setMakerDropdown(res.maker)
            setCheckerDropdown(res.checker)
            hideLoading()
        }).catch((err) => {
            error({ title: err.error })
            hideLoading();
        })
    }
    // useEffect(() => {
    //     handleGetDropdown();
    // }, [])


    const handleChange = (key: keyof IFormData, value: any) => {
        setOpenDialog(true)
        setFormData((prev) => ({ ...prev, [key]: value }));
        if (errorMessage[key]) {
            setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
        }
    };

    const handleAddTeam = () => {
        setMode("add")
        setErrorMessage({})
        handleGetDropdown()
        setSubmited(false)
        setSubmitedMaker(false)
        setSubmitedChecker(false)
        setFormData({
            assigneeGroupName: undefined
        })
        setMakerData([{ assignedMaker: undefined }])
        setCheckerData([{ assignedChecker: undefined }])
        popupRefTeam.current?.openPopup();
    }

    const handleAddPercentage = () => {
        setErrorMessage({})
        handleGetDataTeamPercentage()
        setSubmited(false)
        setSubmitedValidate(false)

        popupRefPercentage.current?.openPopup();
    }

    const Marker = () => {

        setSubmitedMaker(true)

        const hasEmptyMaker = makerData.some(item => !item.assignedMaker);

        if (hasEmptyMaker) {
            return;
        }

        setMakerData(prev => [
            ...prev,
            {
                assignedMaker: undefined,
            }
        ])

        setSubmitedMaker(false)
    }

    const Checker = () => {

        setSubmitedChecker(true)

        const hasEmptyChecker = checkerData.some(item => !item.assignedChecker);

        if (hasEmptyChecker) {
            return;
        }

        setCheckerData(prev => [
            ...prev,
            {
                assignedChecker: undefined
            }
        ])
        setSubmitedChecker(false)
    }

    const selectedMakers: IEmployee[] = makerData
        .map(row =>
            makerDropdown.find(
                e => e.employeeId === row.assignedMaker
            )
        )
        .filter(Boolean) as IEmployee[];

    const selectedCheckers: IEmployee[] = checkerData
        .map(row =>
            checkerDropdown.find(
                e => e.employeeId === row.assignedChecker
            )
        )
        .filter(Boolean) as IEmployee[];

    const handleReset = () => {
        const p = { ...pagging, page: 1 };
        setPagging(p);
        handleGetData(p);
        // handleGetDropdown()
    };

    const mergeEmployees = (
        dropdown: IEmployeeProps[],
        employees: IEmployeeProps[]
    ): IEmployeeProps[] => {

        const missing = employees.filter(emp =>
            !dropdown.some(d => d.employeeId === emp.employeeId)
        )

        return [...dropdown, ...missing]
    }

    const handleEdit = (data: IListTeam, mode: "edit" | "view") => {
        setMode(mode)
        setSubmited(false)
        setSubmitedMaker(false)
        setSubmitedChecker(false)
        showLoading()
        handleGetDropdown()
        RequestFormService.GetEditTeam(data.assigneeGroupId)
            .then((res) => {

                const team = res.assigneeGroup

                const makersFromEdit = team.teamMember?.makerMember ?? []
                const checkersFromEdit = team.teamMember?.checkerMember ?? []

                setMakerDropdown(prev =>
                    mergeEmployees(prev, makersFromEdit.map(m => m.employee))
                )

                setCheckerDropdown(prev =>
                    mergeEmployees(prev, checkersFromEdit.map(c => c.employee))
                )

                setFormData({
                    assigneeGroupId: data.assigneeGroupId,
                    assigneeGroupName: team.teamName,
                    weightedPercentage: team.weightedPercentage,
                    sequenceNumber: team.sequenceNumber
                })

                setMakerData(
                    makersFromEdit.length > 0
                        ? makersFromEdit.map(emp => ({
                            memberId: emp.memberId,
                            assignedMaker: emp.employee.employeeId
                        }))
                        : [{ assignedMaker: undefined }]
                )

                setCheckerData(
                    checkersFromEdit.length > 0
                        ? checkersFromEdit.map(emp => ({
                            memberId: emp.memberId,
                            assignedChecker: emp.employee.employeeId
                        }))
                        : [{ assignedChecker: undefined }]
                )

                popupRefTeam.current?.openPopup()
            })
            .catch((err) => {
                error({ title: err.error })
            })
            .finally(() => {
                hideLoading()
            })
    }

    //ล้างค่า Edid

    const handleDelete = (data: IListTeam) => {
        openConfirmDialog({
            title: "ยืนยันการลบข้อมูล",
            message: "ยืนยันการลบข้อมูลใช่หรือไม่ ?",
            onConfirm: () => {
                showLoading();
                RequestFormService.DeleteTeam(data.assigneeGroupId)
                    .then(() => {
                        success({ title: "ลบข้อมูลสำเร็จ" })
                        handleReset();
                        hideLoading()
                    })
                    .catch(() => {
                        openWarningDialog({
                            title: "ไม่สามารถลบข้อมูลได้",
                            message: "ไม่สามารถลบข้อมูลนี้ได้ เนื่องจากข้อมูลดังกล่าวถูกใช้งานใน Round Robin อยู่"
                        })
                        hideLoading();
                    })
            },
            onClose: () => { }
        })
    };

    const handleCancel = (popupRef: React.RefObject<any>) => {
        if (!openDialog) {
            setOpenDialog(false)
            popupRef.current?.forceClosePopup();
        } else {
            openConfirmDialog({
                title: "ยืนยันการยกเลิก",
                message: "ยืนยันการยกเลิกใช่หรือไม่ ? <br>หมายเหตุ : หากยกเลิกจะไม่บันทึกข้อมูลที่กรอก",
                onConfirm: () => {
                    setOpenDialog(false)
                    popupRef.current?.forceClosePopup();
                },
                onClose: () => { }
            })
        }
    };


    const handleSave = (separate: string) => {

        setSubmited(true)

        if (separate === "team") {

            const isMakerInvalid =
                makerData.length === 0 ||
                makerData.some(r => !r.assignedMaker)

            const isCheckerInvalid =
                checkerData.length === 0 ||
                checkerData.some(r => !r.assignedChecker)


            if (isMakerInvalid || isCheckerInvalid) {
                return
            }

            if (!formData.assigneeGroupName || selectedMakers.length === 0 || selectedCheckers.length === 0) {
                return
            }

            showLoading();

            const payload: ITeam = {
                assigneeGroupId: formData.assigneeGroupId ?? 0,
                assigneeGroupName: formData.assigneeGroupName ?? "",
                maker: selectedMakers,
                checker: selectedCheckers
            }

            if (mode === "add") {
                RequestFormService.postTeam(payload)
                    .then(() => {
                        const newIndex = listteam.length

                        setExpandRowIndex(newIndex)

                        setExpandTrigger(prev => prev + 1)

                        success({ title: "บันทึกข้อมูลสำเร็จ" })
                        hideLoading();
                        popupRefTeam.current?.forceClosePopup();
                        handleReset()
                    })
                    .catch(err => {
                        if (err.status !== 409) {
                            error({ title: err.error })
                        }
                        setErrorMessage({ ...err.message })
                        hideLoading()
                    })
                    .finally(() => { });
            } else {

                const payload: ITeamUpdate = {
                    assigneeGroupId: formData.assigneeGroupId ?? 0,
                    assigneeGroupName: formData.assigneeGroupName ?? "",
                    weightedPercentage: formData.weightedPercentage,
                    sequenceNumber: formData.sequenceNumber,

                    maker: selectedMakers.map((m, index) => ({
                        memberId: makerData[index].memberId ?? 0,
                        employee: m
                    })),
                    checker: selectedCheckers.map((c, index) => ({
                        memberId: checkerData[index].memberId ?? 0,
                        employee: c
                    }))
                }

                RequestFormService.putTeam(payload)
                    .then(() => {
                        const index = listteam.findIndex(
                            (item) => item.assigneeGroupId === payload.assigneeGroupId
                        )
                        setExpandRowIndex(index)
                        setExpandTrigger(prev => prev + 1)
                        success({ title: "บันทึกข้อมูลสำเร็จ" })
                        hideLoading();
                        popupRefTeam.current?.forceClosePopup();
                        handleReset()
                    })
                    .catch(err => {
                        if (err.status !== 409) {
                            error({ title: err.error })
                        }
                        setErrorMessage({ ...err.message })
                        hideLoading()
                    })
                    .finally(() => { });
            }
        } else {




            if (formDataPercentage.some(item => !item.assigneeGroupId) || formDataPercentage.some(item => item.weightedPercentage === undefined)) {
                return
            }


            setSubmitedValidate(true)

            if (totalPercentage !== 100) {
                console.log("submitedValidate", submitedValidate)
                return
            }

            const payload: IUpdateTeam[] = formDataPercentage.map(item => ({
                assigneeGroupId: item.assigneeGroupId ?? 0,
                assigneeGroupName:
                    listteam.find(t => t.assigneeGroupId === item.assigneeGroupId)
                        ?.assigneeGroupName ?? "",
                WeightedPercentage: item.weightedPercentage,
                teamMember: []
            }))

            RequestFormService.Workload(payload)
                .then(() => {
                    success({ title: "บันทึกข้อมูลสำเร็จ" })
                    hideLoading();
                    popupRefPercentage.current?.forceClosePopup();
                    handleReset()
                })
                .catch(err => {
                    error({ title: err.error })
                    setErrorMessage({ ...err.message })
                    hideLoading()
                })
                .finally(() => { });
        }

    }


    const totalPercentage = formDataPercentage.reduce(
        (sum, item) => sum + Number(item.weightedPercentage ?? 0),
        0
    );

    const remaining = Math.max(100 - totalPercentage);

    const view = mode === "view"

    return (
        <div>
            <Layout header="กลุ่มทีมงาน">
                <div className="space-y-8">
                    <PanelCustomHeader header="กลุ่มทีมงาน" defaultOpen={true}
                        render={() => {
                            return <>
                                <div className="flex gap-3">
                                    <div className="w-[90px] h-[40px]">
                                        <Button
                                            text="จัดการ %"
                                            outline
                                            onClick={handleAddPercentage}
                                        />
                                    </div>

                                    <div className="w-[80px] h-[40px]">
                                        <Button
                                            text="เพิ่มกลุ่ม"
                                            outline
                                            onClick={handleAddTeam}
                                        />
                                    </div>
                                </div>

                            </>
                        }}>
                        <div className="w-full">
                            <DataTable<IListTeam>
                                showHeader={false}
                                data={listteam}
                                showAction={false}
                                showEdit
                                showDelete
                                columns={[{
                                    header: "ชื่อกลุ่มทีมงาน",
                                    key: "assigneeGroupName",
                                    class: "whitespace-nowrap",
                                }, {
                                    header: "เปอร์เซ็นต์การรับงาน (%)",
                                    key: "weightedPercentage ",
                                    class: "whitespace-nowrap",
                                    render: (row: IListTeam) => row.weightedPercentage ?? ""
                                },
                                {
                                    header: "จัดการ",
                                    key: "x",
                                    class: "whitespace-nowrap sticky right-0 pr-5 bg-[#ffffff] ",
                                    headerClass: "justify-center",
                                    render: (data) => {
                                        return (
                                            <div className="flex justify-center gap-[6px]">
                                                {data.permissionToEdit ? (
                                                    <>
                                                        <Button
                                                            iconSrc="/icons/edit.svg"
                                                            outline
                                                            bgColor="GREEN.500"
                                                            className="!w-[42px] !h-[32px]"
                                                            onClick={() => handleEdit(data, "edit")}
                                                        />

                                                        <Button
                                                            iconSrc="/icons/delete.svg"
                                                            outline
                                                            bgColor="RED.500"
                                                            className="!w-[42px] !h-[32px]"
                                                            onClick={() => handleDelete(data)}
                                                        />
                                                    </>
                                                ) : (
                                                    <Button
                                                        iconSrc="/icons/view.svg"
                                                        outline
                                                        bgColor="BLUE.500"
                                                        className="!w-[42px] !h-[32px]"
                                                        onClick={() => handleEdit(data, "view")}
                                                    />
                                                )}
                                            </div>
                                        );
                                    }
                                }]}
                                showPagging={false}
                                rowColor={"#E5E8EB"}
                                renderChildren={true}
                                expandRowTrigger={expandTrigger}
                                expandRowIndex={expandRowIndex}
                                customRenderChildren={(team) => {
                                    const makers = team.teamMember
                                        ?.map((item: any) => item.maker)
                                        .filter((name: string) => name);

                                    const checkers = team.teamMember
                                        ?.map((item: any) => item.checker)
                                        .filter((name: string) => name);

                                    return (
                                        <div className="w-full text-sm sm:text-base">
                                            <div className="bg-[#EEF0F2] font-semibold py-3 px-[5.5%]">
                                                ชื่อผู้รับผิดชอบ Maker
                                            </div>
                                            <div className="bg-[#F6F7F8]">
                                                {makers.map((name: string, index: number) => (
                                                    // <div key={index} className="py-3 px-20 border-b border-[#EEF0F2]">
                                                    <div key={index} className="py-3 px-[5.5%]">
                                                        {name}
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="bg-[#EEF0F2] font-semibold py-3 px-[5.5%] ">
                                                ชื่อผู้รับผิดชอบ Checker
                                            </div>
                                            <div className="bg-[#F6F7F8]">
                                                {checkers.map((name: string, index: number) => (
                                                    // <div key={index} className="py-3 px-20 border-b border-[#EEF0F2]">
                                                    <div key={index} className="py-3 px-[5.5%]">
                                                        {name}
                                                    </div>
                                                ))}
                                            </div>

                                        </div>
                                    );
                                }}
                            />
                        </div>
                    </PanelCustomHeader>


                </div>
                <PopupDialog
                    header={
                        mode === "view"
                            ? "กลุ่มทีมงาน"
                            : mode === "edit"
                                ? "แก้ไขกลุ่มทีมงาน"
                                : "เพิ่มกลุ่มทีมงาน"
                    }
                    ref={popupRefTeam}
                    confirmClose={() => handleCancel(popupRefTeam)}
                >
                    <div className="w-full px-4 pb-4">
                        <div>
                            <div className="max-w-[1000px] pl-4 pr-2.5">
                                <BaseForm label="ชื่อกลุ่มทีมงาน" required={true}>
                                    <InputText
                                        placeholder="ชื่อกลุ่มทีมงาน"
                                        value={formData.assigneeGroupName}
                                        onChange={(e) => handleChange("assigneeGroupName", e)}
                                        required
                                        maxLength={50}
                                        submited={submited}
                                        disabled={view}
                                        forceErrorMessage={errorMessage.assigneeGroupName}
                                    />
                                </BaseForm>
                            </div>
                            <div className="w-full">
                                <DataTableEdit
                                    header="ชื่อผู้รับผิดชอบ Maker"
                                    headerClassName="font-semibold"
                                    showAdd={false}
                                    customButton={
                                        <div className="w-[100px] h-[40px]">
                                            <Button
                                                text="เพิ่มรายชื่อ"
                                                outline
                                                onClick={() => {
                                                    Marker()
                                                }}
                                            />
                                        </div>
                                    }
                                    showCustomButton={!view}
                                    showAction={!view}
                                    showDelete
                                    deleteFunction={(row, index) => {
                                        setOpenDialog(true)
                                        setMakerData(prev => {
                                            const buffer = [...prev]
                                            buffer.splice(index, 1)
                                            return buffer
                                        })
                                    }}
                                    onChange={(newRow, index) => {
                                        setMakerData((prev) => {
                                            const buffer = [...prev];
                                            buffer[index] = newRow;
                                            return buffer;
                                        });
                                    }}
                                    data={makerData}
                                    columns={[{
                                        header: "ชื่อผู้รับผิดชอบ",
                                        key: "assignedMaker",
                                        required: true,
                                        class: "font-semibold whitespace-nowrap min-w-[200px]",
                                        placeHolder: "ชื่อผู้รับผิดชอบ",
                                        maxLength: 51,
                                        type: "custom",
                                        render: (data, index) => {

                                            const selectedMakers = makerData
                                                .map(item => item.assignedMaker)
                                                .filter(Boolean)

                                            // 2️⃣ กรอง dropdown
                                            const filteredDropdown = makerDropdown.filter(item =>
                                                !selectedMakers.includes(item.employeeId) ||
                                                item.employeeId === data.assignedMaker
                                            )

                                            return (
                                                <div className=" font-medium">
                                                    <Dropdown
                                                        data={filteredDropdown}
                                                        value={data.assignedMaker}
                                                        placeholder="ชื่อผู้รับผิดชอบ"
                                                        onChange={(value) => {
                                                            setOpenDialog(true)
                                                            setMakerData(prev => {
                                                                const buffer = [...prev]
                                                                buffer[index].assignedMaker = value as number
                                                                return buffer
                                                            })
                                                        }}
                                                        disabled={view}
                                                        required
                                                        submited={submited || submitedMaker}
                                                        labelKey={"employeeName"}
                                                        valueKey={"employeeId"}
                                                    />
                                                </div>
                                            )
                                        }
                                    }]}
                                    submited={submited}
                                />
                            </div>
                            <div className="w-full font-semibold">
                                <DataTableEdit
                                    header="ชื่อผู้รับผิดชอบ Checker"
                                    headerClassName="font-semibold"
                                    addButtonText="เพิ่มรายชื่อ"
                                    showAdd={false}
                                    customButton={
                                        <div className="w-[100px] h-[40px]">
                                            <Button
                                                text="เพิ่มรายชื่อ"
                                                outline
                                                onClick={() => {
                                                    Checker()
                                                }}

                                            />
                                        </div>
                                    }
                                    showCustomButton={!view}
                                    showAction={!view}
                                    showDelete
                                    deleteFunction={(row, index) => {
                                        setOpenDialog(true)
                                        setCheckerData(prev => {
                                            const buffer = [...prev]
                                            buffer.splice(index, 1)
                                            return buffer
                                        })
                                    }}
                                    onChange={(newRow, index) => {
                                        setCheckerData((prev) => {
                                            const buffer = [...prev];
                                            buffer[index] = newRow;
                                            return buffer;
                                        });
                                    }}
                                    data={checkerData}
                                    columns={[{
                                        header: "ชื่อผู้รับผิดชอบ",
                                        key: "assignedChecker",
                                        required: true,
                                        class: "font-semibold whitespace-nowrap min-w-[200px]",
                                        placeHolder: "ชื่อผู้รับผิดชอบ",
                                        maxLength: 51,
                                        type: "custom",
                                        render: (data, index) => {

                                            // 1️⃣ เอาค่า assignedChecker ของทุกแถว
                                            const selectedCheckers = checkerData
                                                .map(item => item.assignedChecker)
                                                .filter(Boolean)

                                            // 2️⃣ กรอง dropdown
                                            const filteredDropdown = checkerDropdown.filter(item =>
                                                !selectedCheckers.includes(item.employeeId) ||
                                                item.employeeId === data.assignedChecker // อนุญาตให้แถวตัวเองยังเห็นค่าเดิม
                                            )

                                            return (
                                                <div className="font-medium">
                                                    <Dropdown
                                                        data={filteredDropdown}
                                                        value={data.assignedChecker}
                                                        placeholder="ชื่อผู้รับผิดชอบ"
                                                        onChange={(value) => {
                                                            setOpenDialog(true)
                                                            setCheckerData(prev => {
                                                                const buffer = [...prev]
                                                                buffer[index].assignedChecker = value as number
                                                                return buffer
                                                            })
                                                        }}
                                                        disabled={view}
                                                        required
                                                        submited={submited || submitedChecker}
                                                        labelKey={"employeeName"}
                                                        valueKey={"employeeId"}
                                                    />
                                                </div>
                                            )
                                        }
                                    }]}
                                    submited={submited}
                                />
                            </div>
                        </div>
                        <div className="flex mt-6 space-x-4 mx-2 mb-4">
                            <div className="ml-auto flex space-x-4">
                                {view && (
                                    <BaseForm>
                                        <Button
                                            text="ปิด"
                                            bgColor={`${COLORS.BLACK[500]}`}
                                            textColor="white"
                                            className="p-[12px] text-[16px]"
                                            onClick={() => {
                                                handleCancel(popupRefTeam)
                                            }}
                                        />
                                    </BaseForm>
                                )}
                                {!view && (<>
                                    <BaseForm>
                                        <Button
                                            text="ยกเลิก"
                                            bgColor={`${COLORS.BLACK[500]}`}
                                            textColor="white"
                                            className="p-[12px] text-[16px]"
                                            onClick={() => {
                                                handleCancel(popupRefTeam)
                                            }}
                                        />
                                    </BaseForm>
                                    <BaseForm>
                                        <Button
                                            text="บันทึก"
                                            className="p-[12px] text-[16px]  min-w-[100px]"
                                            onClick={() => handleSave("team")}
                                        />
                                    </BaseForm>
                                </>
                                )}

                            </div>
                        </div>
                    </div>

                </PopupDialog>

                <PopupDialog
                    header={"จัดการเปอร์เซ็นต์"}
                    ref={popupRefPercentage}
                    confirmClose={() => handleCancel(popupRefPercentage)}
                >
                    <div className="w-full px-4 pb-4">
                        <div>
                            <div className="flex justify-end gap-3 mr-2">
                                <div >
                                    <h2 className="text-[14px] font-medium text-gray-800 text-left mt-2.5">
                                        เปอร์เซ็นต์คงเหลือ : {remaining}

                                    </h2>
                                </div>
                                <div className="w-[80px] h-[40px]">
                                    <Button
                                        text="เพิ่มกลุ่ม"
                                        outline
                                        onClick={() => {

                                            setSubmited(true)
                                            setOpenDialog(true)

                                            const hasEmptyTeam = formDataPercentage.some(
                                                row => !row.assigneeGroupId || row.weightedPercentage === undefined
                                            );

                                            if (hasEmptyTeam) {
                                                return;
                                            }
                                            setFormDataPercentage(prev => [
                                                ...prev,
                                                { assigneeGroupId: undefined, weightedPercentage: undefined }
                                            ]);

                                            setSubmited(false)
                                        }}
                                    />
                                </div>

                            </div>
                            {formDataPercentage.map((item, index) => {
                                const selectedGroupIds = formDataPercentage
                                    .map(row => row.assigneeGroupId)
                                    .filter(Boolean)

                                const filteredDropdown = listteam.filter(team =>
                                    !selectedGroupIds.includes(team.assigneeGroupId) ||
                                    team.assigneeGroupId === item.assigneeGroupId
                                )
                                return (
                                    < div key={index} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_42px] gap-4 ml-3 mr-4 mb-4 items-start" >
                                        <div >
                                            <BaseForm label="ชื่อกลุ่มทีมงาน" required>
                                                <Dropdown
                                                    data={filteredDropdown}
                                                    value={item.assigneeGroupId}
                                                    labelKey="assigneeGroupName"
                                                    valueKey="assigneeGroupId"
                                                    required
                                                    submited={submited}
                                                    onChange={(val) => {
                                                        setOpenDialog(true)
                                                        setFormDataPercentage(prev => {
                                                            const copy = [...prev];
                                                            copy[index].assigneeGroupId = Number(val);
                                                            return copy;
                                                        });
                                                    }}
                                                />
                                            </BaseForm>
                                        </div>

                                        <div >
                                            <BaseForm label="เปอร์เซ็นต์การรับงาน (%)" required={true}>
                                                <InputText
                                                    placeholder="เปอร์เซ็นต์การรับงาน (%)"
                                                    value={item.weightedPercentage?.toString() || ""}
                                                    onChange={(val) => {
                                                        setOpenDialog(true)
                                                        const numberVal = Number(val);

                                                        if (numberVal > 100) {
                                                            return
                                                        }

                                                        setFormDataPercentage(prev => {
                                                            const copy = [...prev];
                                                            copy[index].weightedPercentage = numberVal;

                                                            return copy;
                                                        });
                                                    }}
                                                    num={true}
                                                    maxLength={3}
                                                    forceErrorMessage={submitedValidate && totalPercentage !== 100 ? "กรุณากรอกข้อมูลเปอร์เซ็นต์การรับงาน (%) รวมให้เป็น 100%" : undefined}
                                                    required
                                                    submited={submited || submitedValidate}
                                                />
                                            </BaseForm>
                                        </div>

                                        <div className="w-[42px] flex items-center pt-[35px] ">
                                            <TooltipCustom title="ลบข้อมูล">
                                                <Button
                                                    iconSrc="/icons/delete.svg"
                                                    outline
                                                    bgColor="RED.500"
                                                    className="!w-[42px] !h-[32px]"
                                                    onClick={() => {
                                                        setOpenDialog(true)
                                                        setFormDataPercentage(prev =>
                                                            prev.filter((_, i) => i !== index)
                                                        );
                                                        setSubmitedValidate(false)
                                                        setSubmited(false)
                                                    }}
                                                />
                                            </TooltipCustom>
                                        </div>

                                    </div>
                                )
                            })}

                        </div>
                        <div className="flex mt-6 space-x-4 mx-2 mb-4">
                            <div className="ml-auto flex space-x-4">
                                <Button
                                    text="ยกเลิก"
                                    bgColor={`${COLORS.BLACK[500]}`}
                                    textColor="white"
                                    className="p-[12px] text-[16px]"
                                    onClick={() => {
                                        handleCancel(popupRefPercentage)
                                    }}
                                />
                                <Button
                                    text="บันทึก"
                                    className="p-[12px] text-[16px]  min-w-[100px]"
                                    onClick={() => handleSave("weightedPercentage")}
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
        </div >
    )
}

export default GroupAssignTask