import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { LinkProps } from '../Link';
export type ButtonWidgetProps = {
    /**
     * The link to be used in the widget
     */
    link: LinkProps;
    /**
     * The link button text
     */
    buttonText: string;
    /**
     * Option to align the button
     */
    alignment?: 'left' | 'center' | 'right';
    /**
     * Aria label attribute for screen readers
     */
    'aria-label'?: string;
} & SVComponentWithRef;
/**
 * The Button Widget renders a button link with an optional horizontal alignment
 */
declare const ButtonWidget: ({ link, buttonText, alignment, className, ref, ...otherProps }: ButtonWidgetProps) => React.JSX.Element;
export default ButtonWidget;
