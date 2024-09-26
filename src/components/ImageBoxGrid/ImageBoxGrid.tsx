import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import ImageBox, { ImageBoxProps } from '../ImageBox/ImageBox';
import styles from './ImageBoxGrid.module.css';

export type ImageBoxGridProps = {
	/**
	 * The image to be rendered
	 */
	images: ImageBoxProps[];
	/**
	 * Allows for an override to hide all credits.
	 */
	hideAllPhotoCredits?: boolean;
	/**
	 * Preferred aspect when applicable
	 */
	preferredAspect?: 'portrait ' | 'landscape';
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

/**
 * The Image Box componet renders an image with an optional photo credit and caption.
 */
const ImageBoxGrid = forwardRef<HTMLElement, ImageBoxGridProps>(
	function ImageBoxGrid(
		{
			images,
			hideAllPhotoCredits = false,
			preferredAspect = 'landscape',
			className = '',
			...otherProps
		},
		ref,
	) {

		const classes = getClasses({
			classes: [
				'image-box-grid',
				images.length > 3 ? `slide-count-3` : `slide-count-${images.length}`,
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
		let aspectRatioOrder:ImageBoxProps['aspectRatio'][] = [
			[16, 9],
			[6, 4],
			[6, 4],
		];
		if (imageBoxes.length === 2) {
			if (preferredAspect === 'landscape') {
				aspectRatioOrder = [
					[6, 4],
					[6, 4],
				];
			} else {
				aspectRatioOrder = [
					[2, 3],
					[2, 3],
				];
			}
		}
		if (imageBoxes.length === 1) {
			aspectRatioOrder = [imageBoxes[0].aspectRatio];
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
							caption={imageBox.caption}
							hidePhotoCredit={hideAllPhotoCredits ? true : imageBox.hidePhotoCredit}
							hidePhotoCreditIcon={imageBox.hidePhotoCreditIcon}
							aspectRatio={aspectRatioOrder[i]}
						/>
					))}
				</section>
			</ErrorBoundary>
		);
	},
);

export default ImageBoxGrid;
