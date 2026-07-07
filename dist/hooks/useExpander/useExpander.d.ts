export type ExpanderReturn<T> = {
    ref: React.RefObject<T> | undefined;
    open: boolean;
    height: string | number | undefined;
    handleExpanderClick: () => void;
    loaded: boolean;
};
export default function useExpander<T extends HTMLElement>(defaultOpen?: boolean): ExpanderReturn<T | null>;
