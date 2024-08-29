import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import { DataType } from '../../../types/data-types';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import Image from '../../Image';
import PriceScale from '../../PriceScale';
import styles from '../Postcard.module.css';

export type RestaurantPostcardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const RestaurantPostcard = forwardRef<
	HTMLElement,
	RestaurantPostcardProps
>(function RestaurantPostcard(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'postcard-restaurant',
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

			<div className={styles['postcard-inner']}>
				<div className={styles.details}>
					<Text
						className={styles['postcard-title']}
						as={`h${heading}`}
						variant={`heading${heading}`}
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
										id='rating-image'
										defaultSource={{
											imageUrl: data.rating.image,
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
						id: data.asset._id,
						defaultSource: {
							imageUrl: data.asset.thumbnail,
						},
						altText: data.asset.altText || data.title,
					}}
					type={data.asset.type}
					link={data.link}
					hasTripBuilder={data.hasTripBuilder}
					favoritesData={
						data.recid
							? {
									type: data.type,
									id: data.recid,
							  }
							: undefined
					}
				/>
			</div>
		</article>
	);
});

export default RestaurantPostcard;
