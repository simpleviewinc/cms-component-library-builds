import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
export type LineClampProps = {
    /**
     * The number of lines to display.
     */
    maxLine?: number;
} & SVComponentWithChildrenAndRef<'span'>;
/**
 * A utility component to clamp the number of lines of text.
 *
 * The CSS variable `--line-clamp-max-line-override` can be used to override the number of lines of text that are shown.
 */
declare const LineClamp: ({ children, maxLine, className, ref, ...props }: LineClampProps) => React.JSX.Element;
export default LineClamp;
