import React from 'react';
import Image, { ImageProps as NextImageProps } from 'next/future/image';
import { RequireAtLeastOne } from '../types/shared';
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
	crop?: string;
	sv?: { [index: string]: string };
};

export type ImageSizes = {
	[index: string]: string;
	mobile: string;
};

export type SVAssetType = {
	asset?: ImageAsset; // this will take precedence over 'src' if both are set
	src?: string;
};

export type ImageProps = {
	imageSizes?: ImageSizes;
	imageFormat?: string;
	alt?: string;
	className?: string;
} & Omit<NextImageProps, 'src' | 'sizes' | 'alt'> &
	RequireAtLeastOne<SVAssetType, 'asset' | 'src'>;

/*
    Example of imageSizes object:

    {
        '(min-width: 640px)': '50vw',
        '(min-width: 1024px)': '720px',
        mobile: '100vw',
    }

    The **key** is the media query--with the exception of the
    "mobile" property, which sets the default image width.

    🛑 Important: the "mobile" property should go last. 🛑

    The **value** object contains the image width at that breakpoint.

    Note that you can use either hard pixel values ('720px') or
    relative values ('50vw').

    For more info, see this doc (under attributes > sizes): https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#attr-sizes
*/

const SVImage = ({ ...props }: ImageProps) => {
	const altText = props.alt || '';
	const imageUrl = props.asset
		? props.asset.resource.getThumbnailUrl({
				width: 1920,
				quality: Number(props.quality || 65),
				fetch_format: props.imageFormat || 'jpg',
				crop: props.asset.crop || 'fill',
				sv: props.asset.sv || { gravity: 'focalPoint' },
		  })
		: props.src;
	const imageSizes = props.imageSizes
		? Object.keys(props.imageSizes)
				.map((size) => {
					if (size === 'mobile')
						return props.imageSizes![size];

					return `${size} ${props.imageSizes![size]}`;
				})
				.join(', ')
		: undefined;
	const classes = [props.className, styles.image].filter((c) => c);

	return (
		<Image
			className={classes.join(' ')}
			src={imageUrl!}
			alt={altText}
			sizes={imageSizes}
			quality={100}
			loading={
				props.loading !== undefined ? props.loading : 'lazy'
			}
			{...props}
		/>
	);
};

export default SVImage;
