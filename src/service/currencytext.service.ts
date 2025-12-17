import { bahttext } from "bahttext"

const CurrencyTextService = {
    numberToThaiText(bahtValue: number): string {
        return bahttext(bahtValue)
    }
};

export default CurrencyTextService;