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
import styles from '../Card.module.css';

export type AccommodationCardProps = {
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
	};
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
		classes: ['card', 'slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const hasDetailList = [
		!!data.primaryCategory,
		!!data.yelpRating,
		!!data.tripadvisorRating,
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
					{!!data.region && (
						<Tag
							className={styles['card-tag']}
							title={data.region}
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
							{!!data.primaryCategory && (
								<ListItem
									className={styles['minor-text']}
								>
									{data.primaryCategory.name}
								</ListItem>
							)}

							{!!data.yelpRating && (
								<ListItem
									className={styles['yelp-rating']}
								>
									<WrapLink
										link={{
											url: data.yelpRating.url,
											target: '_blank',
										}}
									>
										<Image
											defaultSource={{
												imageUrl:
													data.yelpRating
														.image,
											}}
											alt={data.yelpRating.alt}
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
											url: data.tripadvisorRating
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
												data.tripadvisorRating
													.alt
											}
										/>
									</WrapLink>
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
});

export default AccommodationCard;
