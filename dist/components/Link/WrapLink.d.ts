import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { LinkAsset } from './Link';
type WrapLinkAnchorProps = {
    /**
     * A `link` object. When provided, renders an `<a>` tag via the Link component.
     */
    link: LinkAsset;
} & SVComponentWithChildrenAndRef<'a'>;
type WrapLinkSpanProps = {
    link?: undefined;
} & SVComponentWithChildrenAndRef<'span'>;
export type WrapLinkProps = WrapLinkAnchorProps | WrapLinkSpanProps;
/**
 * The `WrapLink` component takes an optional `link` property and, if it exists, renders an anchor (`<a>`) tag. Otherwise, it renders a `<span>` tag.
 */
declare const WrapLink: ({ link, children, className, ...rest }: WrapLinkProps) => React.JSX.Element;
export default WrapLink;
