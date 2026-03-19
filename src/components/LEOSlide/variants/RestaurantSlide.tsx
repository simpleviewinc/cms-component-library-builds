import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import LEOSlideMapButton, {
	LEOMapButtonProps,
} from './LEOSlideMapButton';
import { Text } from '../../Text';
import Rating from '../../Rating';
import PriceScale from '../../PriceScale';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import slideStyles from '../LEOSlide.module.css';
import styles from './RestaurantSlide.module.css';
import LEOSlideBulletItems from '../LEOSlideBulletItems/LEOSlideBulletItems';

type RestaurantSlideProps = LEOSlideLayoutProps &
	Partial<Pick<LEOMapButtonProps, 'onViewOnMapClick'>> &
	Pick<
		SVSharedCollectionTypeBase,
		'category' | 'region' | 'tripAdvisor' | 'price' | 'bulletItems'
	>;

const RestaurantSlide = ({
	id,
	category,
	region,
	tripAdvisor,
	price,
	onViewOnMapClick,
	bulletItems,
	className = '',
	...otherProps
}: RestaurantSlideProps) => {
	const classes = getClasses({
		classes: [
			'leo-slide-restaurant',
			'restaurant',
			...className.trim().split(' '),
		],
		cssModules: [styles, slideStyles],
	});

	return (
		<LEOSlideLayout
			id={id}
			favoritesKey='restaurant'
			{...otherProps}
			className={classes}
		>
			{category && (
				<Text
					className={slideStyles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{category.title}
				</Text>
			)}
			{region && (
				<Text
					className={slideStyles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{region.title}
				</Text>
			)}
			{!!tripAdvisor?.rating && (
				<Rating
					className={styles.rating}
					rating={tripAdvisor.rating}
					ratingLink={tripAdvisor.reviewLink}
					tripAdvisorRatingImageUrl={tripAdvisor.ratingImage}
				/>
			)}
			{price && (
				<PriceScale
					level={price}
					variant='textSm'
					weight='medium'
				/>
			)}
			{id && onViewOnMapClick && (
				<LEOSlideMapButton
					id={id}
					onViewOnMapClick={onViewOnMapClick}
				/>
			)}
			{bulletItems && (
				<LEOSlideBulletItems
					bulletItems={bulletItems}
					className={styles.amenities}
				/>
			)}
		</LEOSlideLayout>
	);
};

export default RestaurantSlide;
