import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import Rating from '../../Rating';
import PriceScale from '../../PriceScale';
import styles from '../Card.module.css';

const RestaurantCard = forwardRef<HTMLElement, CardLayoutTemplateProps>(
	function RestaurantCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: [
				'card-restaurant',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.region || !!data.rating || !!data.price;

		return (
			<CardLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				stickerType={data.region ? 'sticker' : 'none'}
				stickerTitle={
					data.subcats?.length
						? data.subcats[0].title
						: undefined
				}
				{...otherProps}
				className={classes}
			>
				{hasDetailList && (
					<>
						{!!data.region && (
							<Text
								className={styles.region}
								variant='textXs'
								weight='medium'
							>
								{data.region.title}
							</Text>
						)}
						{!!data.rating && (
							<Rating
								className={styles.rating}
								rating={data.rating.rating}
								ratingLink={data.rating.link}
								tripAdvisorRatingImageUrl={
									data.rating.image
								}
							/>
						)}

						{!!data.price && (
							<PriceScale
								className={styles['price-scale']}
								variant='textXs'
								weight='medium'
								level={data.price.value}
							/>
						)}
					</>
				)}
			</CardLayoutTemplate>
		);
	},
);

export default RestaurantCard;
