import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
import { TextProps } from '../../Text';
export type HeaderTextProps = {
    /**
     * An array of string to render as styled text.
     */
    text: (undefined | string | {
        text: string;
        url?: string;
    })[];
    /**
     * Overrides the text styling.
     */
    textProps?: TextProps;
} & SVComponentWithRef;
declare const HeaderText: ({ text, textProps, className, ref, ...otherProps }: HeaderTextProps) => React.JSX.Element;
export default HeaderText;
