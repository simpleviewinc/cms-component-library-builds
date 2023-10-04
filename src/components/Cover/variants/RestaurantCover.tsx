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
			classes: [
				'cover-restaurant',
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
				aria-labelledby={`${data._id}_title`}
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
					<SlideMedia
						asset={{
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
							altText: data.asset.altText,
						}}
						type={data.asset.type}
						hasTripBuilder={data.hasTripBuilder}
						link={data.link}
					/>

					<div className={styles.details}>
						<Text
							className={styles['cover-title']}
							id={`${data._id}_title`}
							as={`h${heading}`}
							variant='slideTitle'
						>
							{data.title}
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
				</div>
			</article>
		);
	},
);

export default RestaurantCard;
