import React, { ComponentProps } from 'react';
import { SVComponentWithRef } from '../../types/shared';
import type { ColumnListComponentKey, ColumnListComponentMap } from './types';
import type { CollectionHeaderProps } from '../CollectionHeader/CollectionHeader';
export type ColumnListProps<T extends ColumnListComponentKey = ColumnListComponentKey> = {
    /**
     * The data array to render
     */
    dataArray: ComponentProps<ColumnListComponentMap[T]>[];
    /**
     * The title for the heading area
     */
    columnListTitle?: CollectionHeaderProps['title'];
    /**
     * The view all button name for the heding area
     */
    columnListButtonName?: CollectionHeaderProps['buttonName'];
    /**
     * The link props for the view all button
     */
    columnListLink?: CollectionHeaderProps['link'];
    /**
     * The end icon for the view all button
     */
    columnListLinkEndIcon?: CollectionHeaderProps['linkEndIcon'];
    /**
     * The heading of the column list component
     */
    columnListHeading?: CollectionHeaderProps['heading'];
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
 * Takes an array of data and renders it as a single column of components
 * of given `componentType`. It also can optionally render a heading area
 * with title and button.
 */
declare const ColumnList: ({ className, columnListTitle, columnListHeading, columnListLink, columnListLinkEndIcon, columnListButtonName: buttonLabel, dataArray, componentType, fullwidth, ref, ...args }: ColumnListProps) => React.JSX.Element;
export default ColumnList;
