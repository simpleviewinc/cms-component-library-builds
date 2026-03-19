import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import Rating from '../../Rating';
import PriceScale from '../../PriceScale';
import Sticker from '../../Sticker';
import styles from '../Card.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface RestaurantCardProps
	extends CardLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'region' | 'rating' | 'category' | 'price'
		> {}

const RestaurantCard = ({
	region,
	rating,
	category,
	price,
	heading = 2,
	favoritesKey = 'listing',
	className = '',
	ref,
	...otherProps
}: RestaurantCardProps) => {
	const classes = getClasses({
		classes: ['card-restaurant', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const hasDetailList = !!region || !!rating || !!price;

	return (
		<CardLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				category && (
					<Sticker
						className={styles['card-tag']}
						colorVariant='brand'
						size='medium'
						title={category.title}
					/>
				)
			}
			favoritesKey={favoritesKey}
			{...otherProps}
			className={classes}
		>
			{hasDetailList && (
				<>
					{!!region && (
						<Text
							className={styles.region}
							variant='textXs'
							weight='medium'
						>
							{region.title}
						</Text>
					)}
					{!!rating && (
						<Rating
							className={styles.rating}
							rating={rating.rating}
							ratingLink={rating.link}
							tripAdvisorRatingImageUrl={rating.image}
						/>
					)}

					{!!price && (
						<PriceScale
							className={styles['price-scale']}
							variant='textXs'
							weight='medium'
							level={price}
						/>
					)}
				</>
			)}
		</CardLayoutTemplate>
	);
};
export default RestaurantCard;
