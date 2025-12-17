const thNum = ["ศูนย์", "หนึ่ง", "สอง", "สาม", "สี่", "ห้า", "หก", "เจ็ด", "แปด", "เก้า"];
const thUnit = ["", "สิบ", "ร้อย", "พัน", "หมื่น", "แสน"];

function convertUnderMillion(num: number): string {
    let str = "";
    const digits = num.toString().split("").reverse();

    for (let i = 0; i < digits.length; i++) {
        const n = Number(digits[i]);
        if (n === 0) continue;

        if (i === 1 && n === 1) str = "สิบ" + str;
        else if (i === 1 && n === 2) str = "ยี่สิบ" + str;
        else if (i === 0 && n === 1 && digits.length > 1) str = "เอ็ด" + str;
        else str = thNum[n] + thUnit[i] + str;
    }
    return str;
}

const CurrencyTextService = {
    numberToThaiText(num: number): string {
        if (!num) return "ศูนย์บาทถ้วน";

        let n = Math.floor(Math.abs(num));
        let result = "";
        let unitCount = 0;

        while (n > 0) {
            const block = n % 1_000_000;
            if (block > 0) {
                const text = convertUnderMillion(block);
                if (unitCount === 0) result = text + result;
                else result = text + "ล้าน".repeat(unitCount) + result;
            }
            n = Math.floor(n / 1_000_000);
            unitCount++;
        }

        // ✅ เงื่อนไขที่คุณต้องการ: ถ้าลงท้ายด้วย 1 ให้เป็น "เอ็ด" ตลอด
        if (Math.floor(Math.abs(num)) % 10 === 1 && result.endsWith("หนึ่ง")) {
            result = result.slice(0, -"หนึ่ง".length) + "เอ็ด";
        }

        return result + "บาทถ้วน";
    }
};

export default CurrencyTextService;