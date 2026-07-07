export type CalendarA11yLabelsProps = {
    startDate: string | undefined;
    endDate: string | undefined;
    locale: string;
};
export default function useCalendarA11yLabels({ startDate, endDate, locale, }: CalendarA11yLabelsProps): {
    screenReaderDate: string | undefined;
};
