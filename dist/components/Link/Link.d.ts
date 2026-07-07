import React from 'react';
import type { SVComponentWithChildrenAndRef } from '../../types/shared';
import { LinkButtonStyleVariants, LinkButtonSizes } from '../../types/link-button';
export type LinkAsset = {
    /**
     * The URL to link to.
     */
    url: string;
    /**
     * The target attribute specifies where to open the linked document.
     */
    target?: '_self' | '_blank' | '_parent' | '_top';
};
export type LinkProps = {
    /**
     * The `to` object specifies the URL to link to, and optionally a target that specifies where to open the linked document.
     */
    to: LinkAsset;
    /**
     * Sets the visual size of the Link; these sizes are shared with the `Button` component.
     */
    size?: keyof typeof LinkButtonSizes;
    /**
     * Set the visual style of the Link; these variants are shared with the `Button` component.
     */
    variant?: keyof typeof LinkButtonStyleVariants;
    /**
     * The target attribute specifies where to open the linked document, overriding the `target` key in the `to` object.
     */
    target?: '_self' | '_blank' | '_parent' | '_top';
} & Omit<SVComponentWithChildrenAndRef<'a'>, 'href' | 'target'>;
/**
 * The Link component is used to trigger an action or event where the primary intention is navigation.
 *
 * The `target` property can be specified in two places, either as a property of the `to` object, or
 * as a prop on the Link component itself. If both are specified, the `to` object is ignored.
 * This way, you can override the target without modifing the `to` object.
 */
declare const Link: ({ children, to, size, variant, className, href, target, ref, ...props }: LinkProps) => React.JSX.Element;
export default Link;
