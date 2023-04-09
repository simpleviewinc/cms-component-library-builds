import React, { forwardRef } from 'react';
import { IconName } from '@fortawesome/fontawesome-svg-core';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Icon, { IconPrefixes } from '../Icon/Icon';
import Link, { AnchorLinkAsset } from '../Link';
import { Text } from '../Text';
import styles from './IconTile.module.css';

export type IconTileProps = {
	/**
	 * Sets the name of the icon as it appears in the Font Awesome library (https://fontawesome.com/icons/)
	 */
	iconName: IconName;
	/**
	 * Sets the aria-label attribute for the tile
	 */
	label: string;
	/**
	 * Sets the weight or appearance of the icon
	 */
	iconAppearance?: keyof typeof IconPrefixes;
	/**
	 * The text to display in the tile.
	 */
	title: string;
	/**
	 * The link to navigate to when the tile is clicked.
	 */
	link: AnchorLinkAsset;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

/**
 * The IconTile component uses the Tile and Icon components to create a custom icon tile
 */
const IconTile = forwardRef<HTMLAnchorElement, IconTileProps>(
	function IconTile(
		{
			iconName,
			label,
			iconAppearance = 'regular',
			title,
			link,
			className = '',
			...props
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['icon-tile', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<Link
				ref={ref}
				to={link}
				className={classes}
				aria-label={label}
				{...props}
			>
				<Icon
					name={iconName}
					appearance={iconAppearance}
				/>
				<Text>{title}</Text>
			</Link>
		);
	},
);

export default IconTile;
