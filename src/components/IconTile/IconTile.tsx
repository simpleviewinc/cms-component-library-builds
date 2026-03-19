import React from 'react';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
	SVComponentWithRef,
	SVSharedCollectionTypeBase,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon/Icon';
import { LinkAsset, WrapLink } from '../Link';
import { Text } from '../Text';
import ErrorBoundary from '../ErrorBoundary';
import styles from './IconTile.module.css';

type IconTileBaseProps = Pick<
	SVSharedCollectionTypeBase,
	'title' | 'heading'
> & {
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
const IconTile = (props: IconTileProps) => {
	const {
		title,
		icon,
		heading = 2,
		className = '',
		...otherProps
	} = props;

	const classes = getClasses({
		classes: ['icon-tile', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Icon Tile'>
			<WrapLink
				className={classes}
				aria-label={title}
				{...otherProps}
			>
				<Icon
					def={icon}
					widthType='inherit'
				/>
				<Text
					as={`h${heading}`}
					variant='textXs'
					weight='semibold'
					className={styles['icon-tile-title']}
				>
					{title}
				</Text>
			</WrapLink>
		</ErrorBoundary>
	);
};
export default IconTile;
