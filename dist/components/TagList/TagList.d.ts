import React from 'react';
import { TagProps } from '../Tag';
import { SVComponentWithRef } from '../../types/shared';
export type TagListProps = {
    /**
     * An array of tags to display
     */
    tags: TagProps[];
    /**
     * The number of tags to show before the overflow menu
     */
    itemsToShow?: number;
} & SVComponentWithRef<'ul'>;
/**
 * A list of tags that can be expanded to show more tags
 */
declare const TagList: ({ className, tags, itemsToShow, ref, ...props }: TagListProps) => React.JSX.Element;
export default TagList;
