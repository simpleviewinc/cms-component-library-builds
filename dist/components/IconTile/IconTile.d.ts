import React from 'react';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { SVComponentWithRef, SVSharedCollectionTypeBase } from '../../types/shared';
import { LinkAsset } from '../Link';
type IconTileBaseProps = Pick<SVSharedCollectionTypeBase, 'title' | 'heading'> & {
    /**
     * Icon to display next to content.
     */
    icon: IconDefinition;
};
type IconTileAnchorProps = IconTileBaseProps & {
    /**
     * Optional link. When provided, the tile renders as an `<a>` tag.
     */
    link: LinkAsset;
} & SVComponentWithRef<'a'>;
type IconTileSpanProps = IconTileBaseProps & {
    link?: undefined;
} & SVComponentWithRef<'span'>;
export type IconTileProps = IconTileAnchorProps | IconTileSpanProps;
/**
 * Icon Tile renders data as a simple tile with a flat background, icon, and some text, all wrapped in an optional link.
 */
declare const IconTile: (props: IconTileProps) => React.JSX.Element;
export default IconTile;
