import React, { ComponentProps } from 'react';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import { RowComponentKey, RowComponentMap } from './types';
export declare const maxSlideCount: Record<RowComponentKey, number>;
export type RowsProps<T extends RowComponentKey = RowComponentKey> = {
    /**
     * The data array to render
     */
    dataArray: ComponentProps<RowComponentMap[T]>[];
    /**
     * The title for the heading area
     */
    rowTitle?: string;
    /**
     * The view all button name for the heding area
     */
    rowButtonName?: string;
    /**
     * The link props for the view all button
     */
    rowLink?: LinkProps;
    /**
     * The end icon for the view all button
     */
    rowLinkEndIcon?: IconProps;
    /**
     * The heading of the row component
     */
    rowHeading?: HeadingType;
    /**
     * The type of component to render
     */
    componentType: T;
    /**
     * Remove the default max width and inline padding
     */
    fullwidth?: boolean;
} & SVComponentWithRef;
/**
 * Takes an array of data and renders it as a row of components
 * of given `componentType`. It also can optionally render a heading area
 * with title and button.
 *
 * Each `componentType` has a maximum supported number of slides, if more
 * slides than that are provided, they will be truncated.
 */
declare const Rows: ({ className, rowTitle, rowHeading, rowLink, rowLinkEndIcon, rowButtonName: buttonLabel, dataArray, componentType, fullwidth, ref, ...args }: RowsProps) => React.JSX.Element;
export default Rows;
