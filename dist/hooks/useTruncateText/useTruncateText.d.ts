export type Breakpoint = {
    breakpoint?: number;
    limit: number;
};
export type TruncateTextArgs = {
    limit: number | Breakpoint[];
    useEllipsis?: boolean;
    preserveHTML?: boolean;
};
export default function useTruncateText(str: string, { limit, useEllipsis, preserveHTML, }: TruncateTextArgs): {
    truncatedText: string;
    ref: import("react").RefCallback<HTMLElement>;
};
