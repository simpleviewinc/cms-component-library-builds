import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import Image from '../../Image';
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
								variant='textSm'
								weight='medium'
							>
								{data.region.title}
							</Text>
						)}
						{!!data.rating && (
							<WrapLink
								className={styles.rating}
								link={{
									url: data.rating.link,
									target: '_blank',
								}}
							>
								<Image
									id='rating-image'
									defaultSource={{
										imageUrl: data.rating.image,
									}}
									alt={`${data.rating.rating} star rating`}
								/>
							</WrapLink>
						)}

						{!!data.price && (
							<PriceScale
								className={styles['price-scale']}
								variant='textSm'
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
