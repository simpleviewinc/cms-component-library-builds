import React from 'react';
import type { SVComponentWithRef } from '../../types/shared';
import { LinkAsset } from '../Link';
export type SkipLinkProps = {
    /**
     * The text that should be displayed in the skip link.
     */
    text: string;
    /**
     * The #id of the content that the skip link should direct to.
     */
    anchor: LinkAsset['url'];
} & SVComponentWithRef<'a'>;
declare const SkipLink: ({ text, anchor, className, ref, ...props }: SkipLinkProps) => React.JSX.Element;
export default SkipLink;
