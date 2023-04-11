import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import styles from '../Postcard.module.css';
import { useTruncateText } from '../../../hooks/useTruncateText';
import { PostcardVariants, aspectRatios } from '../Postcard.types';

export type MediaGalleryPostcardProps = {
	data: DataType;
	heading?: HeadingType;
	variant: keyof typeof PostcardVariants;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const MediaGalleryPostcard = forwardRef<
	HTMLElement,
	MediaGalleryPostcardProps
>(function MediaGalleryPostcard(
	{ data, heading = 2, className = '', variant, ...otherProps },
	ref,
) {
	const { truncatedText: text, ref: textRef } = useTruncateText(
		data.description?.trim() || '',
		{
			limit: [
				{ limit: 80, breakpoint: 0 },
				{ limit: 150, breakpoint: 300 },
			],
			useEllipsis: true,
		},
	);
	const classes = getClasses({
		classes: [
			'postcard-media-gallery',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<article
			className={classes}
			ref={ref}
			{...otherProps}
		>
			{!!data.isDTN && (
				<Text
					as='span'
					variant='slideSponsored'
					className={styles.sponsored}
				>
					Sponsored
				</Text>
			)}

			<div className={styles['postcard-inner']}>
				<div className={styles.details}>
					<Text
						className={styles['postcard-title']}
						as={`h${heading}`}
						variant='slideTitle'
					>
						<WrapLink link={data.link}>
							{data.title}
						</WrapLink>
					</Text>
					{!!text && (
						<Text
							className={styles.description}
							variant='slideBody'
							ref={textRef}
						>
							{text}
						</Text>
					)}
					{!!data.credit?.trim().length && (
						<Text
							as='span'
							variant='slideMeta'
						>
							Photo Credit: {data.credit}
						</Text>
					)}
				</div>

				<SlideMedia
					asset={{
						defaultSource: {
							imageUrl: data.asset.thumbnail,
						},
					}}
					type={data.asset.type}
					link={data.link}
					aspectRatio={aspectRatios[variant]}
				/>
			</div>
		</article>
	);
});

export default MediaGalleryPostcard;
