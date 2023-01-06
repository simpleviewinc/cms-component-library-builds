import React from 'react';
import Image, { ImageProps as NextImageProps } from 'next/future/image';

export type CloudinaryResource = {
	getThumbnailUrl: (configObj: {
		crop?: string;
		quality?: number;
		width?: number;
		height?: number;
		fetch_format?: string;
		sv?: { gravity: string };
	}) => string;
	[index: string | number | symbol]: unknown;
};

export type ImageAsset = {
	resource: CloudinaryResource;
};

export type ImageSizes = {
	[index: string]: string;
	mobile: string;
};

export type ImageProps = {
	imageSizes?: ImageSizes;
	asset?: ImageAsset; // this will take precedence over 'src' if both are set
	src?: string;
	alt?: string;
	imageFormat?: string;
} & Omit<NextImageProps, 'src' | 'sizes' | 'alt'>;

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

const cloudinarySettings = {
	crop: 'fill',
	sv: { gravity: 'focalPoint' },
};

function getOtherProps(props: ImageProps) {
	const otherProps = {
		...props,
	};

	delete otherProps.alt;
	delete otherProps.asset;
	delete otherProps.imageFormat;
	delete otherProps.imageSizes;
	delete otherProps.loading;
	delete otherProps.quality;
	delete otherProps.src;

	return otherProps;
}

const SVImage = ({ ...props }: ImageProps) => {
	const imageUrl = props.asset
		? props.asset.resource.getThumbnailUrl({
				...cloudinarySettings,
				width: 1920,
				quality: Number(props.quality || 65),
				fetch_format: props.imageFormat || 'jpg',
		  })
		: props.src; // TODO: default to default image
	const imageSizes = props.imageSizes
		? Object.keys(props.imageSizes)
				.map((size) => {
					if (size === 'mobile')
						return props.imageSizes![size];

					return `${size} ${props.imageSizes![size]}`;
				})
				.join(', ')
		: undefined;
	const otherProps = getOtherProps(props);

	return (
		<Image
			src={imageUrl!}
			alt={props.alt || ''}
			sizes={imageSizes}
			quality={100}
			loading={
				props.loading !== undefined ? props.loading : 'lazy'
			}
			{...otherProps}
		/>
	);
};

export default SVImage;
