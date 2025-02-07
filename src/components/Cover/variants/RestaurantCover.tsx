import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import Rating from '../../Rating';
import { Text } from '../../Text';
import PriceScale from '../../PriceScale';
import styles from '../Cover.module.css';

const RestaurantCover = forwardRef<
	HTMLElement,
	CoverLayoutTemplateProps
>(function RestaurantCover(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['cover-restaurant', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CoverLayoutTemplate
			ref={ref}
			data={data}
			heading={heading}
			stickerTitle={data.subcats && data.subcats[0].title}
			stickerType='sticker'
			className={classes}
			{...otherProps}
		>
			{!!data.region && data.region.title && (
				<Text
					as='p'
					variant='textXs'
					weight='medium'
				>
					{data.region.title}
				</Text>
			)}
			{!!data.rating && (
				<Rating
					className={styles['cover-rating']}
					rating={data.rating.rating}
					colorVariant='white'
					tripAdvisorRatingImageUrl={data.rating.image}
					ratingLink={data.rating.link}
				/>
			)}

			{!!data.price && (
				<PriceScale
					className={styles['cover-price']}
					level={data.price.value}
					variant='textXs'
					weight='medium'
				/>
			)}
		</CoverLayoutTemplate>
	);
});

export default RestaurantCover;
