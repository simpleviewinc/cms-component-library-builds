import React, { ImgHTMLAttributes, forwardRef, useState } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import styles from './Image.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type ImageType = {
	/**
	 * Sets the `<source>` tag attributes
	 *
	 * - `imageURL` is used to fill the `srcset` attribute
	 * - `minScreenWidth` is used to fill the `media` attribute
	 * - `imageFormat` is used to fill the `type` attribute
	 * - `width` and `height` are used to generate aspect ratio styles in the SlideMedia component. They are not used by the Image component directly.
	 */
	sources?: {
		imageUrl: string;
		minScreenWidth?: string;
		imageFormat?: 'avif' | 'webp' | 'jpg' | 'png' | 'apng' | 'gif';
		width?: number;
		height?: number;
	}[];
	/**
	 * Sets the default `<img>` tag `src`, along with `width` and `height`, if they are provided
	 *
	 * A JPEG image is strongly recommended for the `defaultSource`
	 */
	defaultSource: {
		imageUrl: string;
		width?: number;
		height?: number;
	};
	/**
	 * Sets the `alt` attribute of the `<img>` tag
	 */
	altText?: string;
	/**
	 * Sets the `loading` attribute of the `<img>` tag
	 */
	loading?: 'lazy' | 'eager';
	/**
	 * Sets the `width` and `height` attributes of the `<img>` tag
	 */
	dimensions?: 'auto' | 'unset';
	/**
	 * Sets the unique image id that can be used as a key.
	 */
	id: string;
	/**
	 * Photo credit for the image
	 */
	credit?: string;
	/**
	 * Caption relating to the image
	 */
	caption?: string;
};

export type ImageProps = ImageType &
	SVComponent &
	ImgHTMLAttributes<HTMLImageElement>;

/**
 * The Image component outputs a responsive `<picture>` tag with image sources for each provided breakpoint
 */
const Image = forwardRef<HTMLPictureElement, ImageProps>(function Image(
	{
		id,
		sources,
		defaultSource,
		altText = '',
		className = '',
		loading = 'lazy',
		dimensions = 'auto',
		...props
	},
	ref,
) {
	if (!id) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.error('Image component requires an `id` prop');
		}
	}

	const [imageLoaded, setImageLoaded] = useState(false);
	const classes = getClasses({
		classes: [
			'image',
			`dimensions-${dimensions}`,
			imageLoaded ? 'loaded' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const Img = 'img' as React.ElementType<
		React.HtmlHTMLAttributes<HTMLImageElement> & {
			fetchpriority: 'low' | 'high';
		}
	>;

	return (
		<ErrorBoundary name='Image'>
			<picture ref={ref}>
				{!!sources &&
					!!sources.length &&
					sources.map((source) => {
						return (
							<source
								key={source.imageUrl}
								srcSet={source.imageUrl}
								media={
									source.minScreenWidth
										? `screen and (min-width: ${source.minScreenWidth})`
										: undefined
								}
								type={`image/${source.imageFormat}`}
							/>
						);
					})}

				<Img
					className={classes}
					src={defaultSource.imageUrl}
					alt={altText}
					loading={loading}
					fetchpriority={loading === 'lazy' ? 'low' : 'high'}
					width={defaultSource.width || undefined}
					height={defaultSource.height || undefined}
					onLoad={() => setImageLoaded(true)}
					{...props}
				/>
			</picture>
		</ErrorBoundary>
	);
});

export default Image;
