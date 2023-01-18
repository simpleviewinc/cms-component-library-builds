import React from 'react';
import { Cloudinary } from '@cloudinary/url-gen';
import { thumbnail } from '@cloudinary/url-gen/actions/resize';
import styles from './Image.module.css';

export type CloudinaryResource = {
	getThumbnailUrl: (configObj: {
		crop?: string;
		quality?: number;
		width?: number;
		height?: number;
		fetch_format?: string;
		sv?: { [index: string]: string };
		[index: string | number | symbol]: unknown;
	}) => string;
	[index: string | number | symbol]: unknown;
};

export type ImageAsset = {
	resource: CloudinaryResource;
	alt_text?: string;
};

export type ImageSourceAspect = {
	width: number;
	height: number;
	minScreenWidth: string;
};

export type ImageSizes = {
	sources: ImageSourceAspect[];
	mobile: {
		width: number;
		height: number;
	};
};

export type ImageProps = {
	asset: ImageAsset | string;
	sizes: ImageSizes;
	quality?: number;
	crop?: string;
	alt?: string;
	className?: string;
	loading?: 'lazy' | 'eager';
};

const formats = ['avif', 'webp', 'jpg']; // image formats
// const cloudinarySettings = {
// 	// used on every cloudinary image
// 	crop: 'fill',
// 	quality: 65,
// 	sv: { gravity: 'focalPoint' },
// };

const SVImage = ({ ...props }: ImageProps) => {
	const cloudinary = new Cloudinary({
		cloud: {
			cloudName: 'simpleview',
		},
	});
	const classes = [styles.image, props.className].filter((c) => c);
	const sizes: {
		width: number;
		height: number;
		minScreenWidth?: string;
	}[] = [...props.sizes.sources, props.sizes.mobile];
	const image =
		typeof props.asset === 'object'
			? cloudinary.image(
					props.asset.resource.getThumbnailUrl({
						width: 1920,
						quality: 100,
					}),
			  )
			: cloudinary.image(props.asset);
	const sources = sizes
		.map((size) => {
			return formats.map((format) => {
				return {
					src: image
						.resize(
							thumbnail()
								.width(size.width)
								.height(size.height),
						)
						.format(format)
						.quality(props.quality || 65)
						.toURL(),
					format: format === 'jpg' ? 'jpeg' : format,
					minScreenWidth: size.minScreenWidth || undefined,
					isDefault:
						size.minScreenWidth === undefined &&
						format.match(/jpe*g/) !== null,
					alt_text: props.alt || '',
					width: size.width,
					height: size.height,
				};
			});
		})
		.flat(1);

	function imageLoadHandler(
		event: React.SyntheticEvent<HTMLImageElement, Event>,
	) {
		const target = event.target as HTMLImageElement;

		target.classList.add(styles.loaded);
	}

	return (
		<picture>
			{sources.map((source) => {
				if (!source.isDefault) {
					return (
						<source
							key={source.src}
							srcSet={source.src}
							media={
								source.minScreenWidth
									? `screen and (min-width: ${source.minScreenWidth})`
									: undefined
							}
							type={`image/${source.format}`}
						/>
					);
				}

				return (
					<img
						key={source.src}
						className={classes.join(' ')}
						src={source.src}
						alt={source.alt_text}
						loading={
							props.loading !== undefined
								? props.loading
								: 'lazy'
						}
						width={source.width}
						height={source.height}
						onLoad={imageLoadHandler}
					/>
				);
			})}
		</picture>
	);
};

export default SVImage;
