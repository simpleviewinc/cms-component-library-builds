import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
export type ListProps = {
    /**
     * Sets the list type: `<ol>` or `<ul>`
     */
    type?: 'ordered' | 'unordered';
    /**
     * Sets whether to show list markers (e.g. numbers in an ordered list)
     */
    showListMarkers?: boolean;
} & Omit<SVComponentWithChildrenAndRef<'ol'>, 'type'>;
export type OrderedListProps = ListProps;
export type UnorderedListProps = ListProps;
export type ListItemProps = SVComponentWithChildrenAndRef<'li'>;
/**
 * The List component creates an ordered or unordered list as well as any sublists provided in the `children` prop
 */
export declare const List: ({ children, type, showListMarkers, className, ref, ...props }: OrderedListProps | UnorderedListProps) => React.JSX.Element;
/**
 * The ListItem component creates an `<li>` element to be inserted into the List component (or another ordered or unordered list)
 */
export declare const ListItem: ({ children, className, ref, ...props }: ListItemProps) => React.JSX.Element;
