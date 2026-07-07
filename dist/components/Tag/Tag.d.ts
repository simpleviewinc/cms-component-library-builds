import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { LinkAsset } from '../Link';
export declare enum TagStyleVariants {
    sticker = "tag-sticker",
    tag = "tag-tag"
}
export type TagProps = {
    /**
     * The text to display in the tag.
     */
    title: string;
    /**
     * The link to navigate to when the tag is clicked.
     */
    link?: LinkAsset;
    variant?: keyof typeof TagStyleVariants;
} & SVComponentWithRef<'div'>;
/**
 * The tag component is used to display a small singular piece of information.
 */
declare const Tag: ({ title, link, variant, className, ref, ...props }: TagProps) => React.JSX.Element;
export default Tag;
