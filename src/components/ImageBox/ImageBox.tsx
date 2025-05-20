import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import WidgetImageType from '../../types/Widgets/ImageType';
import { useCloudinaryAsset, GenerateSourcesProps } from '../../hooks';
import Image from '../Image/Image';
import PhotoCredit from '../PhotoCredit';
import { Text } from '../Text';
import styles from './ImageBox.module.css';

export type ImageBoxProps = {
	/**
	 * The image to be rendered
	 */
	image: WidgetImageType;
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
	 * Tuple to set the aspect ratio, `[width, height] for the default aspect.`
	 */
	aspectRatio?: [number, number];
	/**
	 * An array of sizes for the image at it's breakpoints.`
	 */
	sizes?: GenerateSourcesProps['sizes'];
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

/**
 * The Image Box componet renders an image with an optional photo credit and caption.
 */
const ImageBox = forwardRef<HTMLElement, ImageBoxProps>(
	function ImageBox(
		{
			image,
			caption = undefined,
			hidePhotoCredit = false,
			hidePhotoCreditIcon = false,
			aspectRatio = [3, 2],
			sizes,
			fullwidth,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'image-box',
				fullwidth ? 'full-width' : 'contained-width',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const aspect = aspectRatio[0] / aspectRatio[1];
		const generateSourcesArgs: GenerateSourcesProps = {
			asset:
				image.resource_raw.public_id ||
				image.resource_raw.secure_url,
			defaultSize: {
				width: 600,
				aspect,
			},
			sizes: sizes ?? [
				{
					minScreenWidth: '1000px',
					width: 1400,
					aspect,
				},
				{
					minScreenWidth: '600px',
					width: 1000,
					aspect,
				},
			],
			defaultFormat: image.resource_raw.format || 'jpg',
			gravity: image.focal_point,
		};
		const { generateSources } = useCloudinaryAsset();
		const { defaultSource, sources } = generateSources(
			generateSourcesArgs,
		);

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
								altText={image.alt_text}
								id={image._id}
							/>
							{!!image.credits && !hidePhotoCredit && (
								<PhotoCredit
									title={image.credits}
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
	},
);

export default ImageBox;
