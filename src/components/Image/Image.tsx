import React, { ImgHTMLAttributes, forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import styles from './Image.module.css';

export type DefaultSourceType = {
	imageUrl: string;
	width?: number;
	height?: number;
};

export type ImageProps = {
	sources: {
		imageUrl: string;
		minScreenWidth?: string;
		imageFormat?: string;
	}[];
	defaultSource?: DefaultSourceType; // a jpeg image is strongly recommended for the defaultSource
	altText?: string;
	loading?: 'lazy' | 'eager';
} & SVComponent &
	ImgHTMLAttributes<HTMLImageElement>;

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
		const classes = getClasses({
			classes: [styles.image, className],
			cssModules: [styles],
		});
		let imgSource: DefaultSourceType;

		// if there is no default source, use the final source in the sources array instead
		if (!defaultSource) {
			imgSource = sources[sources.length - 1];
			sources.splice(-1, 1);
		} else {
			imgSource = defaultSource;
		}

		function imageLoadHandler(
			event: React.SyntheticEvent<HTMLImageElement, Event>,
		) {
			(event.target as HTMLImageElement).classList.add(
				styles.loaded,
			);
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
							type={`image/${
								source.imageFormat === 'jpg'
									? 'jpeg'
									: source.imageFormat
							}`}
						/>
					);
				})}

				<img
					className={classes}
					src={imgSource.imageUrl}
					alt={altText}
					loading={loading}
					width={imgSource.width || undefined}
					height={imgSource.height || undefined}
					onLoad={imageLoadHandler}
					{...props}
				/>
			</picture>
		);
	},
);

export default SVImage;
