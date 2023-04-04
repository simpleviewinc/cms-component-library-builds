import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import { DataType } from '../../../types/data-types';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import Image from '../../Image';
import PriceScale from '../../PriceScale';
import styles from '../Cover.module.css';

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
			classes: ['cover', 'cover-restaurant', 'slide', ...className.trim().split(' ')],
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

				<div className={styles['cover-inner']}>
					<div className={styles.details}>
						<Text
							className={styles['cover-title']}
							as={`h${heading}`}
							variant='slideTitle'
						>
							<WrapLink link={data.link}>
								{data.title}
							</WrapLink>
						</Text>

						{hasDetailList && (
							<>
								{data.subcats && data.subcats[0] && (
									<Text variant='slideMeta'>
										{data.subcats[0].title}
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
													data.rating
														.image,
											}}
											alt={`${data.rating.rating} star rating`}
										/>
									</WrapLink>
								)}

								{!!data.price && (
									<PriceScale level={data.price.value} />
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
						link={data.link}
						hasTripBuilder={data.hasTripBuilder}
					/>
				</div>
			</article>
		);
	},
);

export default RestaurantCard;
