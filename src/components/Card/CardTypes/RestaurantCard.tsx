import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import { CategoryType, RatingType } from '../types';
import SlideMedia, { AssetType } from '../../SlideMedia';
import { WrapLink, LinkAsset } from '../../Link';
import Tag from '../../Tag';
import { List, ListItem } from '../../List';
import Image from '../../Image';
import PriceScale, { PriceRatingType } from '../../PriceScale';
import styles from '../Card.module.css';

export type RestaurantCardProps = {
	data: {
		asset: AssetType;
		title: string;
		hasTripBuilder?: boolean;
		link?: LinkAsset;
		sponsored?: boolean;
		region?: string;
		primaryCategory?: CategoryType;
		yelpRating?: RatingType;
		tripadvisorRating?: RatingType;
		priceLevel?: PriceRatingType;
	};
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const RestaurantCard = forwardRef<HTMLElement, RestaurantCardProps>(
	function RestaurantCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['card', 'slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList = [
			!!data.region?.trim().length,
			!!data.yelpRating,
			!!data.tripadvisorRating,
			!!data.priceLevel,
		].some((item) => item);

		return (
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				{!!data.sponsored && (
					<Text
						as='span'
						className={`${styles['minor-text']} ${styles.sponsored}`}
					>
						Sponsored
					</Text>
				)}

				<div className={styles['card-inner']}>
					<div className={styles.details}>
						{!!data.primaryCategory && (
							<Tag
								className={styles['card-tag']}
								title={data.primaryCategory.name}
							/>
						)}

						<Text
							className={styles['card-title']}
							as={`h${heading}`}
							variant={`heading${heading}`}
						>
							<WrapLink link={data.link}>
								{data.title}
							</WrapLink>
						</Text>

						{hasDetailList && (
							<List className={styles['card-list']}>
								{!!data.region?.trim().length && (
									<ListItem
										className={styles['minor-text']}
									>
										{data.region}
									</ListItem>
								)}

								{!!data.yelpRating && (
									<ListItem
										className={
											styles['yelp-rating']
										}
									>
										<WrapLink
											link={{
												url: data.yelpRating
													.url,
												target: '_blank',
											}}
										>
											<Image
												defaultSource={{
													imageUrl:
														data.yelpRating
															.image,
												}}
												alt={
													data.yelpRating.alt
												}
											/>
										</WrapLink>
									</ListItem>
								)}

								{!!data.tripadvisorRating && (
									<ListItem
										className={styles['ta-rating']}
									>
										<WrapLink
											link={{
												url: data
													.tripadvisorRating
													.url,
												target: '_blank',
											}}
										>
											<Image
												defaultSource={{
													imageUrl:
														data
															.tripadvisorRating
															.image,
												}}
												alt={
													data
														.tripadvisorRating
														.alt
												}
											/>
										</WrapLink>
									</ListItem>
								)}

								{!!data.priceLevel && (
									<ListItem>
										<PriceScale
											level={data.priceLevel}
										/>
									</ListItem>
								)}
							</List>
						)}
					</div>

					<SlideMedia
						asset={data.asset}
						link={data.link}
						hasTripBuilder={data.hasTripBuilder}
					/>
				</div>
			</article>
		);
	},
);

export default RestaurantCard;
