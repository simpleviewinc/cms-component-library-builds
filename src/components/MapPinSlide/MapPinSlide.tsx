import React, { useId } from 'react';
import {
	ImageType,
	SVComponentWithRef,
	SVSharedCollectionTypeBase,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { WrapLink } from '../Link';
import { Text } from '../Text';
import Rating from '../Rating';
import SlideMedia from '../SlideMedia';
import LineClamp from '../LineClamp';
import styles from './MapPinSlide.module.css';

export type MapPinSlideProps = Pick<
	SVSharedCollectionTypeBase,
	'title' | 'heading' | 'websiteUrl' | 'rating'
> & {
	asset?: ImageType;
	/**
	 * The text to display below the title in a slightly smaller type.
	 */
	subtitle?: string;
	/**
	 * The average rate to display. Should include the currency symbol.
	 */
	averageRate?: string;
} & SVComponentWithRef;

/**
 * MapPinSlide displays data as an image next to text. It is intended for use with the `Map` component.
 */

const MapPinSlide = ({
	title,
	heading = 3,
	subtitle,
	averageRate,
	websiteUrl,
	rating,
	asset,
	className = '',
	ref,
	...otherProps
}: MapPinSlideProps) => {
	const id = useId();
	const classes = getClasses({
		classes: [
			'map-pin-slide',
			...className.trim().split(' '),
			averageRate ? 'booking' : '',
		],
		cssModules: [styles],
	});

	return (
		<div
			className={classes}
			ref={ref}
			aria-labelledby={`${id}_title`}
			{...otherProps}
		>
			<div className={styles.details}>
				<WrapLink
					link={websiteUrl ? { url: websiteUrl } : undefined}
					className={styles['wrap-link']}
				>
					<Text
						className={styles['map-pin-slide-title']}
						id={`${id}_title`}
						as={`h${heading}`}
						variant='textSm'
						weight='semibold'
					>
						{title}
					</Text>
				</WrapLink>
				{averageRate && (
					<p className={styles['meta-text-booking']}>
						<span className={styles['average-price']}>
							${averageRate}
						</span>{' '}
						avg. rate
					</p>
				)}
				{subtitle && (
					<LineClamp maxLine={2}>
						<p className={styles['meta-text']}>
							{subtitle}
						</p>
					</LineClamp>
				)}
				{rating && (
					<Rating
						className={styles.rating}
						rating={rating.rating}
						ratingLink={rating.link}
						ratingType='tripAdvisor'
						tripAdvisorRatingImageUrl={rating.image}
					/>
				)}
			</div>
			{asset && (
				<SlideMedia
					asset={{ ...asset, type: 'image' }}
					aspectRatio={[1, 1]}
				/>
			)}
		</div>
	);
};

export default MapPinSlide;
