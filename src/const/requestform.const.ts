export const REQUEST_FORM_STATUS = {
    1: "รายการรอสร้างสัญญาหลักประกันทางธุรกิจ",
    2: "อยู่ระหว่างการร่างสัญญาหลักประกันทางธุรกิจ",
    3: "อยู่ระหว่างลงนาม",
    4: "กำลังตรวจสอบโดย RM2",
    5: "สัญญาถูกส่งกลับโดย RM2",
    6: "อยู่ระหว่างการมอบหมายงาน",
    7: "ตรวจสอบและสร้างคำขอ",
    8: "Checker ตรวจสอบคำขอ",
    9: "คำขอถูกส่งกลับโดย Checker",
    10: "คำขอถูกส่งกลับโดย Maker",
    11: "อยู่ระหว่างรอ DBD พิจารณา",
    12: "คำขอถูกปฏิเสธ ",
    13: "บุคคลล้มละลาย",
    14: "DBD ไม่อนุมัติคำขอ",
    15: "คำขอจดทะเบียนสัญญาหลักประกันทางธุรกิจสำเร็จ",
    16: "ยกเลิกคำขอโดย RM1 ",
    17: "System Error",
    18: "อยู่ระหว่างการยกเลิกร่างโดย RM2",
}

export const INPUT_CONTROL = {
    ENABLED_RM1:[2,3,5,10],
    ENABLED_MAKER:[7],
    DISABLED_RM1:[0,1,4,6,7,8,9,11,12,13,14,15,16,17,18],
    DISABLED_RM1_MAKER:[0,1,4,6,8,9,11,12,13,14,15,16,17,18]
}

export const SUPER_CHECKER_ASSIGN = {
    6: "อยู่ระหว่างการมอบหมายงาน",
    7: "ตรวจสอบและสร้างคำขอ",
    8: "Checker ตรวจสอบคำขอ",
    9: "คำขอถูกส่งกลับโดย Checker",
    10: "คำขอถูกส่งกลับโดย Maker",
}

export const SUPER_CHECKER_ASSIGN_DROPDOWN =[
    {
        statusId:6,
        statusName:SUPER_CHECKER_ASSIGN[6]
    },
    {
        statusId:7,
        statusName:SUPER_CHECKER_ASSIGN[7]
    },
    {
        statusId:8,
        statusName:SUPER_CHECKER_ASSIGN[8]
    },
    {
        statusId:9,
        statusName:SUPER_CHECKER_ASSIGN[9]
    },
    {
        statusId:10,
        statusName:SUPER_CHECKER_ASSIGN[10]
    }
]