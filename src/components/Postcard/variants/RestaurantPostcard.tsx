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
import { PostcardVariants, aspectRatios } from '../Postcard.types';

export type RestaurantPostcardProps = {
	data: DataType;
	heading?: HeadingType;
	variant: keyof typeof PostcardVariants;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const RestaurantPostcard = forwardRef<
	HTMLElement,
	RestaurantPostcardProps
>(function RestaurantPostcard(
	{ data, heading = 2, className = '', variant, ...otherProps },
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
						defaultSource: {
							imageUrl: data.asset.thumbnail,
						},
					}}
					type={data.asset.type}
					link={data.link}
					hasTripBuilder={data.hasTripBuilder}
					aspectRatio={aspectRatios[variant]}
				/>
			</div>
		</article>
	);
});

export default RestaurantPostcard;
