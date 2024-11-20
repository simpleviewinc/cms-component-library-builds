import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import { WrapLink } from '../Link';
import { Text } from '../Text';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Tile.module.css';

export type TileProps = {
	/**
	 * The data to be rendered by the component. Refer to `DataType` for more information.
	 */
	data: DataTypes.DataType;
	/**
	 * The heading level of the title in the component
	 */
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

/**
 * The Tile component displays data as an optional link and a simple title with a background image. The tiles fill 100% width and have set min widths and will grow in height to accommodate long titles.
 *
 * The following classes and CSS variables can be utilized for conditional rendering / to override default styles:
 * - `.wrap-title` class applied will apply overflow-break to the title.
 * - `--tile-title-wrap-override` Overrides the title's overflow-break.
 * - `--tile-min-height-override`: Adjusts the min height of the tile.
 * - `--tile-padding-block-override`: Adjusts the block padding of the tile.
 * - `--tile-padding-inline-override`: Adjusts the inline padding of the tile.
 * - `--tile-border-radius-override`: Adjusts the border radius of the tile.
 * - `--tile-bg-image-overlay`: Adjusts the background overlay of the tile image.
 * - `--tile-title-color-override`: Adjusts the color of the title.
 * - `--tile-transform` & `--tile-transform-hover`: Adjusts the transform properties.
 * - `--tile-transition-override`: Adjusts the transition duration and timing-function of the title.
 */
const Tile = forwardRef<HTMLElement, TileProps>(function Tile(
	{ data, heading = 2, className = '', style, ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['tile', 'slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Tile'>
			<article
				className={classes}
				ref={ref}
				style={
					{
						'--tile-title-wrap': `${
							className === 'wrap-title'
								? 'break-word'
								: 'normal'
						}`,
						'--tile-image-background': `url(${data.asset.thumbnail})`,
						...style,
					} as React.CSSProperties
				}
				{...otherProps}
			>
				<WrapLink
					className={styles['tile-title-wrapper']}
					link={data.link}
				>
					<Text
						className={styles['tile-title']}
						as={`h${heading}`}
						variant='textSm'
						weight='bold'
					>
						{data.title}
					</Text>
				</WrapLink>
				<div
					role='img'
					aria-label={data.title}
					className={styles.image}
				/>
			</article>
		</ErrorBoundary>
	);
});

export default Tile;
