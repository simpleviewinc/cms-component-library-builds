export type CalendarProps = {
    locale: string;
    calendarDate: Date;
    firstDayOfWeek: number;
    startDate?: string | undefined;
    endDate?: string | undefined;
    startDateTime: () => string;
    endDateTime: () => string;
};
export default function useCalendar({ locale, calendarDate, firstDayOfWeek, startDate, endDate, startDateTime, endDateTime, }: CalendarProps): {
    monthAndYearLabel: string;
    rows: import("./useCalendarRows").CalendarRowDay[][];
};
