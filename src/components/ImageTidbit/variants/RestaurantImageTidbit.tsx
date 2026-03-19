import React from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import PriceScale from '../../PriceScale';
import Rating from '../../Rating';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface RestaurantImageTidbitProps
	extends ImageTidbitLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'category' | 'rating' | 'price'
		> {}

const RestaurantImageTidbit = ({
	heading = 2,
	className = '',
	favoritesKey = 'listing',
	category,
	rating,
	price,
	ref,
	...otherProps
}: RestaurantImageTidbitProps) => {
	const classes = getClasses({
		classes: ['restaurant', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ImageTidbitLayoutTemplate
			className={classes}
			heading={heading}
			ref={ref}
			favoritesKey={favoritesKey}
			{...otherProps}
		>
			{category && (
				<Text
					className={`${styles['meta-text']} ${styles.category}`}
					variant='textSm'
					weight='medium'
				>
					{category.title}
				</Text>
			)}
			{price && (
				<PriceScale
					className={styles['price-scale']}
					variant='textSm'
					weight='medium'
					level={price}
				/>
			)}
			{rating && (
				<Rating
					className={styles.rating}
					rating={rating.rating}
					ratingLink={rating.link}
					tripAdvisorRatingImageUrl={rating.image}
				/>
			)}
		</ImageTidbitLayoutTemplate>
	);
};

export default RestaurantImageTidbit;
