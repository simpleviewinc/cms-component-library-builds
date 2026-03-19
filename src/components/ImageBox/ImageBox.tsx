import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { ImageType, SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image/Image';
import PhotoCredit from '../PhotoCredit';
import { Text } from '../Text';
import styles from './ImageBox.module.css';

export type ImageBoxProps = {
	/**
	 * The image to be rendered (MediaType format)
	 */
	image: ImageType;
	/**
	 * An optional caption to be displayed below the image
	 */
	caption?: string;
	/**
	 * Option to show or hide the image credit
	 */
	hidePhotoCredit?: boolean;
	/**
	 * Option to show or hide the image credit icon
	 */
	hidePhotoCreditIcon?: boolean;
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
} & SVComponentWithRef<'figure'>;

/**
 * The Image Box component renders an image with an optional photo credit and caption.
 * Accepts MediaType format with generated sources for responsive image handling.
 */
const ImageBox = ({
	image: { sources, defaultSource, altText, id, credit },
	caption = undefined,
	hidePhotoCredit = false,
	hidePhotoCreditIcon = false,
	fullwidth,
	className = '',
	ref,
	...otherProps
}: ImageBoxProps) => {
	const classes = getClasses({
		classes: [
			'image-box',
			fullwidth ? 'full-width' : 'contained-width',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='ImageBox'>
			<figure
				ref={ref}
				className={classes}
				{...otherProps}
			>
				<div className={styles['image-box-inner']}>
					<div className={styles['image-container']}>
						<Image
							sources={sources}
							defaultSource={defaultSource}
							altText={altText}
							id={id}
						/>
						{!!credit && !hidePhotoCredit && (
							<PhotoCredit
								title={credit}
								hideIcon={hidePhotoCreditIcon}
							/>
						)}
					</div>

					{!!caption?.trim().length && (
						<figcaption className={styles.caption}>
							<Text variant='textTiny'>
								{caption.trim()}
							</Text>
						</figcaption>
					)}
				</div>
			</figure>
		</ErrorBoundary>
	);
};

export default ImageBox;
