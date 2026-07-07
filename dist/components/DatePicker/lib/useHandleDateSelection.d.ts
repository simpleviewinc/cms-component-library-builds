export type HandleDateSelectionProps = {
    startDate?: string | undefined;
    endDate?: string | undefined;
    setStartDate: React.Dispatch<React.SetStateAction<string | undefined>>;
    setEndDate: React.Dispatch<React.SetStateAction<string | undefined>>;
    startDateTime: () => string;
    endDateTime: () => string;
};
export default function useHandleDateSelection({ startDate, endDate, setStartDate, setEndDate, startDateTime, endDateTime, }: HandleDateSelectionProps): (date: string) => void;
