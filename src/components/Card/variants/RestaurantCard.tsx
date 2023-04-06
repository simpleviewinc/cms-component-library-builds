import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import { DataType } from '../../../types/data-types';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import Tag from '../../Tag';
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
			classes: [
				'card-restaurant',
				...className.trim().split(' '),
			],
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
						variant='slideSponsored'
						className={styles.sponsored}
					>
						Sponsored
					</Text>
				)}

				<div className={styles['card-inner']}>
					<div className={styles.details}>
						{!!data.subcats?.length && (
							<Tag
								className={styles['card-tag']}
								variant='sticker'
								title={data.subcats[0].title}
							/>
						)}

						<Text
							className={styles['card-title']}
							as={`h${heading}`}
							variant='slideTitle'
						>
							<WrapLink
								link={data.link}
								className={styles['card-link']}
							>
								{data.title}
							</WrapLink>
						</Text>

						{hasDetailList && (
							<>
								{!!data.region && (
									<Text variant='slideMeta'>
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
											defaultSource={{
												imageUrl:
													data.rating.image,
											}}
											alt={`${data.rating.rating} star rating`}
										/>
									</WrapLink>
								)}

								{!!data.price && (
									<PriceScale
										level={data.price.value}
									/>
								)}
							</>
						)}
					</div>

					<SlideMedia
						asset={{
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
						}}
						type={data.asset.type}
						hasTripBuilder={data.hasTripBuilder}
					/>
				</div>
			</article>
		);
	},
);

export default RestaurantCard;
