import React, { forwardRef, useState } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import Image, { ImageType } from '../Image';
import IconButton from '../IconButton';
import { LinkAsset, WrapLink } from '../Link';
import styles from './SlideMedia.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type SlideMediaProps = {
	/**
	 * Sets the slide image
	 */
	asset: ImageType;
	/**
	 * Sets the asset type (image or video)
	 */
	type: 'image' | 'video';
	/**
	 * Sets the aspect ratio
	 */
	aspectRatio?: [number, number];
	/**
	 * Determines whether to render the Tripbuilder button
	 */
	hasTripBuilder?: boolean;
	/**
	 * Adds a link to wrap the image
	 */
	link?: LinkAsset;
	/**
	 * A label associated with the link for accessibility purposes
	 */
	ariaLabel?: string;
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
			hasTripBuilder = false,
			ariaLabel,
			link = undefined,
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
			<ErrorBoundary name='Slide Media'>
				<div
					className={classes}
					style={
						{
							'--aspect-ratio': `${aspectRatio[0]} / ${aspectRatio[1]}`,
						} as React.CSSProperties
					}
					ref={ref}
					{...otherProps}
				>
					<WrapLink
						link={link}
						ariaLabel={ariaLabel || asset.altText}
					>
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
							iconSize='sm'
							onClick={() =>
								setAddedToTrip((prev) => !prev)
							}
						/>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default SlideMedia;
