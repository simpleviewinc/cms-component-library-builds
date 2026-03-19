import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import ImageBox, { ImageBoxProps } from '../ImageBox/ImageBox';
import styles from './ImageBoxGrid.module.css';

export type ImageBoxGridImage = Pick<
	ImageBoxProps,
	'image' | 'caption' | 'hidePhotoCredit' | 'hidePhotoCreditIcon'
>;

export type ImageBoxGridProps = {
	/**
	 * The images to be rendered. There is a maximum of three images that will display.
	 */
	images: ImageBoxGridImage[];
	/**
	 * An override to hide all photo credits.
	 */
	hideAllPhotoCredits?: boolean;
	/**
	 * An override to hide all captions.
	 */
	hideAllCaptions?: boolean;
} & SVComponentWithRef<'section'>;

/**
 * The ImageBoxGrid component displays up to three ImageBox components in set grid layouts.
 * Accepts MediaType images with generated sources.
 */
const ImageBoxGrid = ({
	images,
	hideAllPhotoCredits = false,
	hideAllCaptions = false,
	className = '',
	ref,
	...otherProps
}: ImageBoxGridProps) => {
	const classes = getClasses({
		classes: [
			'image-box-grid',
			images.length > 3
				? `slide-count-3`
				: `slide-count-${images.length}`,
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

	return (
		<ErrorBoundary name='ImageBoxGrid'>
			<section
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{imageBoxes.map((imageBox) => (
					<ImageBox
						key={imageBox.image.id}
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
					/>
				))}
			</section>
		</ErrorBoundary>
	);
};

export default ImageBoxGrid;
