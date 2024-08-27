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
	{
		data,
		heading = 2,
		sizeVariant = 'md',
		className = '',
		...otherProps
	},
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
			sizeVariant={sizeVariant}
			stickerTitle={data.subcats && data.subcats[0].title}
			stickerType='sticker'
			className={classes}
			{...otherProps}
		>
			{!!data.region &&
				data.region.title &&
				sizeVariant === 'md' && (
					<Text
						as='p'
						variant='textMd'
						weight='medium'
					>
						{data.region.title}
					</Text>
				)}
			{!!data.rating && (
				<Rating
					rating={data.rating.rating}
					colorVariant='white'
					tripadvisorRatingImageUrl={data.rating.image}
					ratingLink={data.rating.link}
				/>
			)}

			{!!data.price && (
				<PriceScale
					level={data.price.value}
					variant={sizeVariant === 'sm' ? 'textSm' : 'textMd'}
					weight='medium'
				/>
			)}
		</CoverLayoutTemplate>
	);
});

export default RestaurantCover;
