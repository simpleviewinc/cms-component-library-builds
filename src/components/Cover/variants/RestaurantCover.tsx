import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import Rating from '../../Rating';
import { Text } from '../../Text';
import PriceScale from '../../PriceScale';
import styles from '../Cover.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import Sticker from '../../Sticker';

export interface RestaurantCoverProps
	extends CoverLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'category' | 'region' | 'rating' | 'price'
		> {}

const RestaurantCover = ({
	heading = 2,
	className = '',
	favoritesKey = 'listing',
	category,
	region,
	rating,
	price,
	ref,
	...otherProps
}: RestaurantCoverProps) => {
	const classes = getClasses({
		classes: ['cover-restaurant', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CoverLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				category && (
					<Sticker
						className={styles['cover-tag']}
						colorVariant='brand'
						size='small'
						title={category.title}
					/>
				)
			}
			className={classes}
			favoritesKey={favoritesKey}
			{...otherProps}
		>
			{region?.title && (
				<Text
					as='p'
					variant='textXs'
					weight='medium'
				>
					{region.title}
				</Text>
			)}
			{rating && (
				<Rating
					className={styles['cover-rating']}
					rating={rating.rating}
					colorVariant='white'
					tripAdvisorRatingImageUrl={rating.image}
					ratingLink={rating.link}
				/>
			)}
			{price && (
				<PriceScale
					className={styles['cover-price']}
					level={price}
					variant='textXs'
					weight='medium'
				/>
			)}
		</CoverLayoutTemplate>
	);
};
export default RestaurantCover;
