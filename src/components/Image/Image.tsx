// import Image from 'next/image';
import React from 'react';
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
const cloudinarySettings = {
	// used on every cloudinary image
	crop: 'fill',
	quality: 65,
	sv: { gravity: 'focalPoint' },
};

const SVImage = ({ ...props }: ImageProps) => {
	const classes = [styles.image, props.className].filter((c) => c);
	let resource: CloudinaryResource;
	let imgSources: {
		src: string;
		format: string;
		id: string;
		minScreenWidth?: string;
		isDefault?: boolean;
	}[];
	let sizes = '';

	function imageLoadHandler(
		event: React.SyntheticEvent<HTMLImageElement, Event>,
	) {
		const target = event.target as HTMLImageElement;

		target.classList.add(styles.loaded);
	}

	if (typeof props.asset === 'object') {
		resource = props.asset.resource;
		imgSources = props.sizes.sources
			.map(
				({
					width,
					height,
					minScreenWidth,
				}: ImageSourceAspect) => {
					return formats.map((format) => {
						return {
							src: resource.getThumbnailUrl({
								...cloudinarySettings,
								fetch_format: format,
								width,
								height,
							}),
							format: format === 'jpg' ? 'jpeg' : format,
							minScreenWidth,
							id: `${Date.now()}`,
						};
					});
				},
			)
			.flat(1);

		formats.forEach((format) => {
			imgSources.push({
				src: resource.getThumbnailUrl({
					...cloudinarySettings,
					fetch_format: format,
					width: props.sizes.mobile.width,
					height: props.sizes.mobile.height,
				}),
				format: format === 'jpg' ? 'jpeg' : format,
				isDefault: format.match(/jpe*g/) !== null,
				id: `${Date.now()}`,
			});
		});

		return (
			<picture>
				{imgSources.map((source) => {
					return !source.isDefault ? (
						<source
							key={source.id}
							srcSet={source.src}
							media={
								source.minScreenWidth
									? `(min-width: ${source.minScreenWidth})`
									: undefined
							}
							type={`image/${source.format}`}
						/>
					) : (
						<img
							className={classes.join(' ')}
							src={source.src}
							alt={props.alt || ''}
							loading={props.loading || 'lazy'}
							width={props.sizes.mobile.width}
							height={props.sizes.mobile.height}
							onLoad={imageLoadHandler}
						/>
					);
				})}
			</picture>
		);
	}

	props.sizes.sources.forEach((source) => {
		sizes += `(min-width: ${source.minScreenWidth}) ${source.width}px, `;
	});
	sizes += `${props.sizes.mobile.width}px`;

	return (
		<img
			className={classes.join(' ')}
			src={props.asset}
			sizes={sizes}
			width={props.sizes.mobile.width}
			height={props.sizes.mobile.height}
			alt={props.alt || ''}
			onLoad={imageLoadHandler}
			loading={props.loading || 'lazy'}
		/>
	);
};

export default SVImage;
