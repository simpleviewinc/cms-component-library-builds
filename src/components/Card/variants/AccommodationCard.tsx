import React, { forwardRef } from 'react';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import Tag from '../../Tag';
import Image from '../../Image';
import styles from '../Card.module.css';

export type AccommodationCardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const AccommodationCard = forwardRef<
	HTMLElement,
	AccommodationCardProps
>(function AccommodationCard(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['card-accommodation', ...className.trim().split(' ')],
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
					className={styles.sponsored}
				>
					Sponsored
				</Text>
			)}

			<div className={styles['card-inner']}>
				<div className={styles.details}>
					{!!data.region && (
						<Tag
							className={styles['card-tag']}
							variant='sticker'
							title={data.region.title}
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
							{data?.subcats?.length &&
								data.subcats.length > 0 && (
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
});

export default AccommodationCard;
