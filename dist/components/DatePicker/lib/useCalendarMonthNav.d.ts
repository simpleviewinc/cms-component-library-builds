export type CalendarMonthNavProps = {
    calendarDate: Date;
    setCalendarDate: React.Dispatch<React.SetStateAction<Date>>;
    setFocusedDate: React.Dispatch<React.SetStateAction<string>>;
};
export default function useCalendarMonthNav({ calendarDate, setCalendarDate, setFocusedDate, }: CalendarMonthNavProps): {
    toPrevMonth: () => void;
    toNextMonth: () => void;
};
