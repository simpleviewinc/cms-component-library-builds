import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import SlideMedia from '../SlideMedia';
import { Text } from '../Text';
import styles from './Tile.module.css';

/**
 * Determines the screen- or container-width of the Tile
 */
export enum TileWidths {
	quarter,
	third,
	half,
	full,
}

export const aspectRatios: {
	[Property in keyof typeof TileWidths]: [number, number];
} = {
	quarter: [11, 6],
	third: [15, 8],
	half: [29, 10],
	full: [59, 15],
};

export type TileProps = {
	/**
	 * The data to be rendered by the component. Refer to `DataType` for more information.
	 */
	data: DataTypes.DataType;
	/**
	 * The width of the component relative to its container
	 */
	width: keyof typeof TileWidths;
	/**
	 * The heading level of the title in the component
	 */
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const Tile = forwardRef<HTMLElement, TileProps>(function Tile(
	{
		data,
		width,
		heading = 2,
		className = '',
		style = {},
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'tile',
			'slide',
			width,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<article
			className={classes}
			ref={ref}
			style={
				{
					'--aspect-ratio': `${aspectRatios[width][0]} / ${aspectRatios[width][1]}`,
					...style,
				} as React.CSSProperties
			}
			{...otherProps}
		>
			{data.asset.type !== 'video' && (
				<Text
					className={styles['tile-title']}
					as={`h${heading}`}
					variant={`heading${heading}`}
				>
					{data.title}
				</Text>
			)}

			<SlideMedia
				asset={{
					defaultSource: {
						imageUrl: data.asset.thumbnail,
					},
				}}
				type={data.asset.type}
				link={data.link}
				aspectRatio={aspectRatios[width]}
			/>
		</article>
	);
});

export default Tile;
