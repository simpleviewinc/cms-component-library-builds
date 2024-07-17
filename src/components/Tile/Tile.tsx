import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import SlideMedia from '../SlideMedia';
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
 * The Tile component displays data as an image wrapped in an optional link and a simple title overlay.
 */
const Tile = forwardRef<HTMLElement, TileProps>(function Tile(
	{ data, heading = 2, className = '', ...otherProps },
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
				{...otherProps}
			>
				{data.asset.type !== 'video' && (
					<Text
						className={styles['tile-title']}
						as={`h${heading}`}
						variant='textSm'
						weight='bold'
					>
						{data.title}
					</Text>
				)}

				<SlideMedia
					className={styles['tile-img-cont']}
					asset={{
						defaultSource: {
							imageUrl: data.asset.thumbnail,
						},
						videoSource:
							data.asset.type === 'video'
								? data.asset.videourl
								: undefined,
						videoAltText:
							data.asset.type === 'video'
								? data.asset.altText
								: undefined,
					}}
					type={data.asset.type}
					link={data.link}
					aria-label={data.title}
				/>
			</article>
		</ErrorBoundary>
	);
});

export default Tile;
