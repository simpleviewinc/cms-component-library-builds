import React from 'react';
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
	altText: string;
	defaultSource?: DefaultSourceType; // a jpeg image is strongly recommended for the defaultSource
	className?: string;
	loading?: 'lazy' | 'eager';
};

const SVImage = ({
	sources,
	defaultSource,
	altText,
	className,
	loading,
}: ImageProps) => {
	const classes = [styles.image, className].filter((c) => c);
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
		const target = event.target as HTMLImageElement;

		target.classList.add(styles.loaded);
	}

	return (
		<picture>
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
				className={classes.join(' ')}
				src={imgSource.imageUrl}
				alt={altText}
				loading={loading || 'lazy'}
				width={imgSource.width || undefined}
				height={imgSource.height || undefined}
				onLoad={imageLoadHandler}
			/>
		</picture>
	);
};

export default SVImage;
