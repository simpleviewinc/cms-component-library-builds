export type CalendarDay = {
    dayOfMonth: string | number;
    disabled: boolean;
    date: string;
};
export type CalendarDayProps = {
    locale: string;
    calendarDate: Date;
    firstDayOfWeek: number;
};
export default function useCalendarDays({ locale, calendarDate, firstDayOfWeek, }: CalendarDayProps): {
    monthAndYearLabel: string;
    days: CalendarDay[];
};
