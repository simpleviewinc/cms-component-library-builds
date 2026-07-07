import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export declare enum DateStyleVariants {
    sticker = "date-sticker",
    stickerVertical = "date-sticker-vertical",
    stickerHorizontal = "date-sticker-horizontal",
    inherit = "date-inherit"
}
export type DateProps = {
    /**
     * Sets the date. Should be an ISO 8601 formatted date string.
     */
    date: string;
    /**
     * Sets the format of the date. This is ignored when any sticker variant is selected. Date formats use Unicode tokens: (https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table)
     */
    format?: string;
    /**
     * Sets the visual styling of the date.
     */
    variant?: 'sticker' | 'stickerVertical' | 'stickerHorizontal' | 'inherit';
    /**
     * Sets the size of the date when using the variant: `sticker`, `stickerVertical`, or `stickerHorizontal`. `stickerHorizontal` does not support size 'lg' and `stickerVertical` does not support size 'md'.
     */
    sizeVariant?: 'xs' | 'sm' | 'md' | 'lg';
} & SVComponentWithRef<'time'>;
/**
 * The `DateComponent` allows dates to be visualized in a number of styles and formats. The parent container should have `overflow: clip` css set to ensure that the `border-radius` is inherited.
 */
declare const DateComponent: ({ date: dateString, format, variant, sizeVariant, className, ref, ...extraProps }: DateProps) => React.JSX.Element | null;
export default DateComponent;
