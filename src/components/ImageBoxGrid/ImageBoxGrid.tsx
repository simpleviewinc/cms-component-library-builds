import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import ImageBox, { ImageBoxProps } from '../ImageBox/ImageBox';
import styles from './ImageBoxGrid.module.css';

export type ImageBoxGridProps = {
	/**
	 * The images to be rendered. There is a maximum of three images that will display.
	 */
	images: ImageBoxProps[];
	/**
	 * An override to hide all photo credits.
	 */
	hideAllPhotoCredits?: boolean;
	/**
	 * An override to hide all captions.
	 */
	hideAllCaptions?: boolean;
	/**
	 * Preferred aspect when displaying two images.
	 */
	preferredAspect?: 'portrait' | 'landscape';
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

/**
 * The ImageBoxGrid component displays up to three ImageBox components in set grid layouts.
 */
const ImageBoxGrid = forwardRef<HTMLElement, ImageBoxGridProps>(
	function ImageBoxGrid(
		{
			images,
			hideAllPhotoCredits = false,
			hideAllCaptions = false,
			preferredAspect = 'landscape',
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'image-box-grid',
				images.length > 3
					? `slide-count-3`
					: `slide-count-${images.length}`,
				preferredAspect,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		let imageBoxes = images;
		if (images.length > 3) {
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					`ImageBoxGrid supports a maximum of 3 images. The rest will not display.`,
				);
			}
			imageBoxes = images.slice(0, 3);
		}
		const aspectRatioOrderSet: {
			threeImages: ImageBoxProps['aspectRatio'][];
			twoImagesLandscape: ImageBoxProps['aspectRatio'][];
			twoImagesPortrait: ImageBoxProps['aspectRatio'][];
			oneImage: ImageBoxProps['aspectRatio'][];
		} = {
			threeImages: [
				[16, 9],
				[6, 4],
				[6, 4],
			],
			twoImagesLandscape: [
				[6, 4],
				[6, 4],
			],
			twoImagesPortrait: [
				[2, 3],
				[2, 3],
			],
			oneImage: [imageBoxes[0].aspectRatio], // maintain existing aspect of slide
		};
		let aspectRatioOrder: ImageBoxProps['aspectRatio'][] =
			aspectRatioOrderSet.threeImages;
		if (
			imageBoxes.length === 2 &&
			preferredAspect === 'landscape'
		) {
			aspectRatioOrder = aspectRatioOrderSet.twoImagesLandscape;
		}
		if (imageBoxes.length === 2 && preferredAspect === 'portrait') {
			aspectRatioOrder = aspectRatioOrderSet.twoImagesPortrait;
		}
		if (imageBoxes.length === 1) {
			aspectRatioOrder = aspectRatioOrderSet.oneImage;
		}

		return (
			<ErrorBoundary name='ImageBoxGrid'>
				<section
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{imageBoxes.map((imageBox, i) => (
						<ImageBox
							key={`${imageBox.image._id}`}
							image={imageBox.image}
							caption={
								hideAllCaptions
									? undefined
									: imageBox.caption
							}
							hidePhotoCredit={
								hideAllPhotoCredits
									? true
									: imageBox.hidePhotoCredit
							}
							hidePhotoCreditIcon={
								imageBox.hidePhotoCreditIcon
							}
							aspectRatio={aspectRatioOrder[i]}
						/>
					))}
				</section>
			</ErrorBoundary>
		);
	},
);

export default ImageBoxGrid;
