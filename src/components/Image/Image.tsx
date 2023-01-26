import React, { ImgHTMLAttributes, forwardRef, useState } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import styles from './Image.module.css';

export type DefaultSourceType = {
	imageUrl: string;
	width?: number;
	height?: number;
};

export type ImageProps = {
	/**
	 * Sets the `<source>` tag attributes
	 *
	 * `imageURL` is used to fill the `srcset` attribute
	 * `minScreenWidth` is used to fill the `media` attribute
	 * `imageFormat` is used to fill the `type` attribute
	 */
	sources: {
		imageUrl: string;
		minScreenWidth?: string;
		imageFormat?: 'avif' | 'webp' | 'jpg' | 'png' | 'apng' | 'gif';
	}[];
	/**
	 * Sets the default `<img>` tag `src`, along with `width` and `height`, if they are provided
	 *
	 * A JPEG image is strongly recommended for the `defaultSource`
	 */
	defaultSource?: DefaultSourceType;
	/**
	 * Sets the `alt` attribute of the `<img>` tag
	 */
	altText?: string;
	/**
	 * Sets the `loading` attribute of the `<img>` tag
	 */
	loading?: 'lazy' | 'eager';
} & SVComponent &
	ImgHTMLAttributes<HTMLImageElement>;

/**
 * The SVImage component outputs a responsive `<picture>` tag with image sources for each provided breakpoint
 */
const SVImage = forwardRef<HTMLPictureElement, ImageProps>(
	function SVImage(
		{
			sources,
			defaultSource,
			altText = '',
			className = '',
			loading = 'lazy',
			...props
		},
		ref,
	) {
		const [imageLoaded, setImageLoaded] = useState(false);
		const classes = getClasses({
			classes: [
				'image',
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
		let imgSource: DefaultSourceType;

		// if there is no default source, use the final source in the sources array instead
		if (!defaultSource) {
			imgSource = sources[sources.length - 1];
			sources.splice(-1, 1);
		} else {
			imgSource = defaultSource;
		}

		return (
			<picture ref={ref}>
				{sources.map((source) => {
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
					src={imgSource.imageUrl}
					alt={altText}
					loading={loading}
					fetchpriority={loading === 'lazy' ? 'low' : 'high'}
					width={imgSource.width || undefined}
					height={imgSource.height || undefined}
					onLoad={() => setImageLoaded(true)}
					{...props}
				/>
			</picture>
		);
	},
);

export default SVImage;
