import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent } from '../../../types/shared';
import { Text } from '../../Text';
import Rating from '../../Rating';
import PriceScale from '../../PriceScale';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import styles from './RestaurantPostcard.module.css';

export type RestaurantPostcardProps = SVComponent &
	Omit<PostcardLayoutProps, 'slideType'> &
	React.HTMLAttributes<HTMLElement>;

const RestaurantPostcard = forwardRef<
	HTMLDivElement,
	RestaurantPostcardProps
>(function RestaurantPostcard(
	{ data, heading, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'postcard-restaurant',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			data={data}
			slideType='restaurant'
			heading={heading}
			{...otherProps}
		>
			<div className={styles['text-content']}>
				{!!data?.subcats?.[0]?.title && (
					<Text
						variant='textSm'
						className={styles.subcat}
					>
						{data.subcats[0].title}
					</Text>
				)}
				{!!data?.region?.title && (
					<Text
						variant='textSm'
						className={styles.region}
					>
						{data.region.title}
					</Text>
				)}
				{data?.rating?.rating !== undefined && (
					<Rating
						className={styles.rating}
						rating={data.rating.rating}
						tripAdvisorRatingImageUrl={data.rating.image}
						ratingLink={data.rating.link}
					/>
				)}
				{!!data.price?.value && (
					<Text
						variant='textSm'
						className={styles['price-scale']}
					>
						<PriceScale level={data.price.value} />
					</Text>
				)}
			</div>
		</PostcardLayout>
	);
});

export default RestaurantPostcard;
