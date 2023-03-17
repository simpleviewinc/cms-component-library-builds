import React, { forwardRef, useState } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import Image, { ImageType } from '../Image';
import { LinkAsset, WrapLink } from '../Link';
import IconButton from '../IconButton';
import styles from './SlideMedia.module.css';

export type AssetType = ImageType & {
	credits?: string;
	isVideo?: boolean;
	aspectRatio?: [number, number];
};

export type SlideMediaProps = {
	/**
	 * Sets the slide image and, optionally, aspect ratio and whether or not the asset is a video
	 */
	asset: AssetType;
	/**
	 * Sets the link that wraps the image
	 */
	link?: LinkAsset;
	/**
	 * Determines whether to render the Tripbuilder button
	 */
	hasTripBuilder?: boolean;
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The `SlideMedia` component renders an image with a controlled aspect ratio, as well as a video play button and tripbuilder button, if needed. This is primarily used for variants of the `Card` component.
 */
const SlideMedia = forwardRef<HTMLDivElement, SlideMediaProps>(
	function SlideMedia(
		{
			asset,
			link = null,
			hasTripBuilder = false,
			className = '',
			...otherProps
		},
		ref,
	) {
		const [addedToTrip, setAddedToTrip] = useState(false);
		const classes = getClasses({
			classes: ['img-cont', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<div
				className={classes}
				style={{
					aspectRatio: asset.aspectRatio
						? `${asset.aspectRatio[0]} / ${asset.aspectRatio[1]}`
						: '3 / 2',
				}}
				ref={ref}
				{...otherProps}
			>
				<WrapLink link={link}>
					<Image
						className={styles['slide-image']}
						sources={asset.sources}
						defaultSource={asset.defaultSource}
						altText={asset.altText}
						loading={asset.loading}
					/>
				</WrapLink>

				{!!asset.isVideo && (
					<IconButton
						className={styles['play-button']}
						iconName='play'
						iconAppearance='solid'
						label='play video'
					/>
				)}

				{!!hasTripBuilder && (
					<IconButton
						className={styles['tb-button']}
						iconName='heart'
						label={`${
							addedToTrip ? 'remove from' : 'add to'
						} your trip`}
						iconAppearance={
							addedToTrip ? 'solid' : 'regular'
						}
						onClick={() => setAddedToTrip((prev) => !prev)}
					/>
				)}
			</div>
		);
	},
);

export default SlideMedia;
