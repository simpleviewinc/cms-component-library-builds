import React from 'react';
import { HeadingType, SVComponentWithChildrenAndRef } from '../../types/shared';
import { TextProps } from '../Text';
export type JumplistItemProps = {
    /**
     * Title for this item
     */
    title: string;
    /**
     * Hides the title heading for this item
     */
    hideTitle?: boolean;
    /**
     * The heading tag level for the heading title
     */
    heading?: HeadingType;
    /**
     * Text style variant for title
     */
    titleVariant?: TextProps['variant'];
    /**
     * Text font weight for title
     */
    titleWeight?: TextProps['weight'];
} & SVComponentWithChildrenAndRef;
/**
 * Items for use with Jumplist
 */
declare const JumplistItem: ({ title, titleVariant, titleWeight, hideTitle, heading, children, className, ref, ...otherProps }: JumplistItemProps) => React.JSX.Element;
export default JumplistItem;
