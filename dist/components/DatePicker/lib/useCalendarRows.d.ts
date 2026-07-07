import { CalendarDay } from './useCalendarDays';
import { DateButtonProps } from './DateButton';
export type CalendarRowDay = {
    isActive: boolean;
    isSelected: boolean;
    rangePosition: DateButtonProps['rangePosition'];
} & CalendarDay;
export type CalendarRowProps = {
    days: CalendarDay[];
    startDate?: string | undefined;
    endDate?: string | undefined;
    startDateTime: () => string;
    endDateTime: () => string;
};
export default function useCalendarRows({ days, startDate, endDate, startDateTime, endDateTime, }: CalendarRowProps): CalendarRowDay[][];
