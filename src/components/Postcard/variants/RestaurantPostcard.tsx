import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Rating from '../../Rating';
import PriceScale from '../../PriceScale';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from './RestaurantPostcard.module.css';

export interface RestaurantPostcardProps
	extends PostcardLayoutProps,
		Pick<
			SVSharedCollectionTypeBase,
			'category' | 'region' | 'rating' | 'price'
		> {}

const RestaurantPostcard = ({
	heading,
	className = '',
	favoritesKey = 'listing',
	category,
	region,
	rating,
	price,
	ref,
	...otherProps
}: RestaurantPostcardProps) => {
	const classes = getClasses({
		classes: [
			'restaurant',
			'postcard-restaurant',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			heading={heading}
			favoritesKey={favoritesKey}
			{...otherProps}
		>
			<div className={styles['text-content']}>
				{category && (
					<Text
						variant='textSm'
						className={styles.subcat}
					>
						{category.title}
					</Text>
				)}
				{region && (
					<Text
						variant='textSm'
						className={styles.region}
					>
						{region.title}
					</Text>
				)}
				{rating && (
					<Rating
						className={styles.rating}
						rating={rating.rating}
						tripAdvisorRatingImageUrl={rating.image}
						ratingLink={rating.link}
					/>
				)}
				{price && (
					<Text
						variant='textSm'
						className={styles['price-scale']}
					>
						<PriceScale level={price} />
					</Text>
				)}
			</div>
		</PostcardLayout>
	);
};

export default RestaurantPostcard;
