import React, { ReactElement } from 'react';
import { HeadingType, SVComponentWithRef } from '../../types/shared';
import { JumplistItemProps } from './JumplistItem';
export type JumplistProps = {
    /**
     * Title displayed above jumplist navigation
     */
    title?: string;
    /**
     * The heading tag level for the heading title
     */
    heading?: HeadingType;
    /**
     * An array of Jumplist Items to be displayed in the Jumplist
     */
    items?: ReactElement<JumplistItemProps>[];
    /**
     * How many columns to show the nav links in
     */
    navColumns?: 1 | 2;
    /**
     * Remove the default max width and inline padding
     */
    fullwidth?: boolean;
} & SVComponentWithRef;
/**
 * Jumplist displays a list of Jumplist Items and adds quick navigation links to the top.
 */
declare const Jumplist: ({ title, heading, navColumns, items, fullwidth, className, ref, ...otherProps }: JumplistProps) => React.JSX.Element;
export default Jumplist;
