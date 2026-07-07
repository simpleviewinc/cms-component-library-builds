export default function useCalendarMonthNav({ calendarDate, setCalendarDate, setFocusedDate, }) {
    function toPrevMonth() {
        const newCalendarDate = new Date(`${new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1)
            .toISOString()
            .split('T')[0]}T00:00:00`);
        setCalendarDate(newCalendarDate);
        setFocusedDate(newCalendarDate.toISOString().split('T')[0]);
    }
    function toNextMonth() {
        const newCalendarDate = new Date(`${new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1)
            .toISOString()
            .split('T')[0]}T00:00:00`);
        setCalendarDate(newCalendarDate);
        setFocusedDate(newCalendarDate.toISOString().split('T')[0]);
    }
    return {
        toPrevMonth,
        toNextMonth,
    };
}
