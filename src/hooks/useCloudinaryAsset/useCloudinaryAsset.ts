import { Cloudinary, CloudinaryImage } from '@cloudinary/url-gen';
import { fill } from '@cloudinary/url-gen/actions/resize';
import { xyCenter } from '@cloudinary/url-gen/qualifiers/gravity';
import { ImageType } from '../../components';

export type UseCloudinaryAssetProps = {
	/**
	 * Cloudinary public ID or absolute image URL
	 */
	asset: string;
	/**
	 * Default image size
	 */
	defaultSize: {
		width: number;
		aspect: number;
		quality?: number;
	};
	/**
	 * Responsive image sizes for each breakpoint
	 */
	sizes?: {
		minScreenWidth?: string;
		width: number;
		aspect: number;
		quality?: number;
	}[];
	/**
	 * Image formats to generate for each source, the default size is always `jpg` format
	 */
	formats?: Array<'avif' | 'webp' | 'jpg' | 'png' | 'apng' | 'gif'>;
	/**
	 * Gravity sets the center of the image for cropping
	 */
	gravity?:
		| {
				x: number;
				y: number;
		  }
		| undefined;
};

function prepareSrc({
	gravity,
	assetIsURL,
	image,
	size,
	format,
}: {
	gravity?: { x: number; y: number } | undefined;
	assetIsURL: boolean;
	image: CloudinaryImage;
	size: {
		minScreenWidth?: string;
		width: number;
		aspect: number;
		quality?: number;
	};
	format: 'avif' | 'webp' | 'jpg' | 'png' | 'apng' | 'gif';
}): string {
	let src: CloudinaryImage | string;
	if (gravity) {
		src = image.resize(
			fill()
				.width(size.width)
				.height(Math.round(size.width / size.aspect))
				.gravity(xyCenter())
				.x(gravity.x)
				.y(gravity.y),
		);
	} else {
		src = image.resize(
			fill()
				.width(size.width)
				.height(Math.round(size.width / size.aspect)),
		);
	}
	src = src.format(format).quality(size.quality || 65);
	src = (assetIsURL ? src.setDeliveryType('fetch') : src).toURL();
	return src;
}

/**
 * useCloudinary - hook to generate cloudinary urls
 */
export default function useCloudinaryAsset({
	asset,
	defaultSize,
	sizes,
	formats = ['avif', 'webp', 'jpg'],
	gravity,
}: UseCloudinaryAssetProps): {
	defaultSource: ImageType['defaultSource'];
	sources: ImageType['sources'];
} {
	const cloudinary = new Cloudinary({
		cloud: {
			cloudName: 'simpleview',
		},
	});
	const assetIsURL = asset.includes('http');
	const image = cloudinary.image(asset);

	const sources: ImageType['sources'] = [];

	formats.forEach((format) => {
		sizes?.forEach((size) => {
			sources.push({
				imageUrl: prepareSrc({
					assetIsURL,
					image,
					size,
					format,
					gravity,
				}),
				imageFormat: format,
				minScreenWidth: size.minScreenWidth,
			});
		});
		sources.push({
			imageUrl: prepareSrc({
				assetIsURL,
				image,
				size: defaultSize,
				format,
				gravity,
			}),
			imageFormat: format,
		});
	});

	return {
		defaultSource: {
			imageUrl: prepareSrc({
				assetIsURL,
				image,
				size: defaultSize,
				format: 'jpg',
				gravity,
			}),
			width: defaultSize.width,
			height: Math.round(defaultSize.width / defaultSize.aspect),
		},
		sources,
	};
}
