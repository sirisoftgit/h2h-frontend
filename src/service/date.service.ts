const DateService = {
    date(dateISO: string): string {
        const dateObject = new Date(dateISO);
        const localDateTextTH = dateObject.toLocaleDateString('th-TH', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
        return localDateTextTH
    },

    datetime(dateISO: string): string {
        const dateObject = new Date(dateISO);
        const localDateTextTH = dateObject.toLocaleString('th-TH', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        return localDateTextTH
    },

    time(dateISO: string): string {
        const dateObject = new Date(dateISO);
        const localDateTextTH = dateObject.toLocaleTimeString('th-TH', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        return localDateTextTH
    },

    dateText(dateISO: string): string {
        const dateObject = new Date(dateISO);
        const localDateTextTH = dateObject.toLocaleDateString('th-TH', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
        return localDateTextTH
    },

    dateThai(dateISO: string): string {
        const date = new Date(dateISO);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }
};

export default DateService;