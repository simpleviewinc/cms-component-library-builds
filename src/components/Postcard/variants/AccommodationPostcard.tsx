import React, { forwardRef } from 'react';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import Image from '../../Image';
import styles from '../Postcard.module.css';

export type AccommodationPostcardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const AccommodationPostcard = forwardRef<
	HTMLElement,
	AccommodationPostcardProps
>(function AccommodationPostcard(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'postcard-accommodation',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const hasDetailList = !!data.primary_cat || !!data.rating;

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
					className={`${styles['minor-text']} ${styles.sponsored}`}
				>
					Sponsored
				</Text>
			)}

			<div className={styles['postcard-inner']}>
				<div className={styles.details}>
					<Text
						className={styles['postcard-title']}
						as={`h${heading}`}
						variant='slideMeta'
					>
						<WrapLink link={data.link}>
							{data.title}
						</WrapLink>
					</Text>
					{!!data.region && (
						<Text variant='slideMeta'>
							{data.region.title}
						</Text>
					)}
					{hasDetailList && (
						<>
							{!!data.subcats?.length && (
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
										id='rating-image'
										defaultSource={{
											imageUrl: data.rating.image,
										}}
										alt={`${data.rating.rating} star rating`}
									/>
								</WrapLink>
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

export default AccommodationPostcard;
