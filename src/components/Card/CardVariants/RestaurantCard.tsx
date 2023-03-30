import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import { DataType } from '../../../types/data-types';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import Tag from '../../Tag';
import { List, ListItem } from '../../List';
import Image from '../../Image';
import PriceScale from '../../PriceScale';
import styles from '../Card.module.css';

export type RestaurantCardProps = {
	data: DataType;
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
		const hasDetailList =
			!!data.region || !!data.rating || !!data.price;

		return (
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				{!!data.isDTN && (
					<Text
						as='span'
						className={`${styles['minor-text']} ${styles.sponsored}`}
					>
						Sponsored
					</Text>
				)}

				<div className={styles['card-inner']}>
					<div className={styles.details}>
						{!!data.primary_cat && (
							<Tag
								className={styles['card-tag']}
								title={data.primary_cat.title}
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
								{!!data.region && (
									<ListItem
										className={styles['minor-text']}
									>
										{data.region.title}
									</ListItem>
								)}

								{!!data.rating && (
									<ListItem className={styles.rating}>
										<WrapLink
											link={{
												url: data.rating.link,
												target: '_blank',
											}}
										>
											<Image
												defaultSource={{
													imageUrl:
														data.rating
															.image,
												}}
												alt={`${data.rating.rating} star rating`}
											/>
										</WrapLink>
									</ListItem>
								)}

								{!!data.price && (
									<ListItem>
										<PriceScale
											level={data.price.value}
										/>
									</ListItem>
								)}
							</List>
						)}
					</div>

					<SlideMedia
						asset={{
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
						}}
						type={data.asset.type}
						link={data.link}
						hasTripBuilder={data.hasTripBuilder}
					/>
				</div>
			</article>
		);
	},
);

export default RestaurantCard;
