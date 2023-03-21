import React, { forwardRef, useState } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import Image, { ImageType } from '../Image';
import { LinkAsset, WrapLink } from '../Link';
import IconButton from '../IconButton';
import styles from './SlideMedia.module.css';

export type SlideMediaProps = {
	/**
	 * Sets the slide image and, optionally, aspect ratio and whether or not the asset is a video
	 */
	asset: ImageType;
	type: 'image' | 'video';
	aspectRatio?: [number, number];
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
			type,
			aspectRatio = [3, 2],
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
					aspectRatio: `${aspectRatio[0]} / ${aspectRatio[1]}`,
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

				{type === 'video' && (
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
