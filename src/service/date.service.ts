const DateService = {
    date(dateISO: string): string {
        const dateObject = new Date(dateISO);
        const localDateTextTH = dateObject.toLocaleDateString('th-TH', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
        console.log(localDateTextTH)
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
};

export default DateService;