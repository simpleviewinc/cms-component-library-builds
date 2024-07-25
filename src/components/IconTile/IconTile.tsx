import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import Icon, { IconPrefixes } from '../Icon/Icon';
import { WrapLink } from '../Link';
import { Text } from '../Text';
import ErrorBoundary from '../ErrorBoundary';
import styles from './IconTile.module.css';

export type IconTileProps = {
	/**
	 * Sets the weight or appearance of the icon
	 */
	iconAppearance?: keyof typeof IconPrefixes;
	/**
	 * Determines the heading tag associated with the title.
	 */
	heading?: HeadingType;
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

/**
 * Icon Tile renders data as a simple tile with a flat background, icon, and some text, all wrapped in an optional link.
 */
const IconTile = forwardRef<HTMLDivElement, IconTileProps>(
	function IconTile(
		{
			iconAppearance = 'regular',
			data,
			heading = 2,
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
			<ErrorBoundary name='Icon Tile'>
				<WrapLink
					link={data.link}
					ref={ref}
					className={classes}
					aria-label={data.title}
					{...props}
				>
					<Icon
						name={data.icon}
						appearance={iconAppearance}
						widthType='inherit'
					/>
					<Text
						as={`h${heading}`}
						variant='textXs'
						weight='semibold'
						className={styles['icon-tile-title']}
					>
						{data.title}
					</Text>
				</WrapLink>
			</ErrorBoundary>
		);
	},
);

export default IconTile;
