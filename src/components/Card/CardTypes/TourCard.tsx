import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { CategoryType, RatingType } from '../types';
import { Text } from '../../Text';
import SlideMedia, { AssetType } from '../../SlideMedia';
import { WrapLink, LinkAsset } from '../../Link';
import { List, ListItem } from '../../List';
import TagList from '../../TagList';
import Icon from '../../Icon';
import Image from '../../Image';
import styles from '../Card.module.css';

export type TourCardProps = {
	data: {
		asset: AssetType;
		title: string;
		link?: LinkAsset;
		region?: string;
		categories?: CategoryType[];
		timeRange?: number;
		yelpRating?: RatingType;
		tripadvisorRating?: RatingType;
		hasTripBuilder?: boolean;
		sponsored?: boolean;
	};
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const TourCard = forwardRef<HTMLElement, TourCardProps>(
	function TourCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['card', 'slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList = [
			!!data.region?.trim().length,
			!!data.categories?.length,
			!!data.timeRange,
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

								{!!data.categories?.length && (
									<ListItem>
										<TagList
											tags={data.categories.map(
												(cat) => ({
													title: cat.name,
												}),
											)}
										/>
									</ListItem>
								)}

								{!!data.timeRange && (
									<ListItem
										className={`${styles['minor-text']} ${styles['icon-item']}`}
									>
										<Icon
											name='clock'
											appearance='regular'
										/>
										{`${Math.floor(
											data.timeRange,
										)} Hours${
											data.timeRange -
												Math.floor(
													data.timeRange,
												) >
												0 &&
											` ${Math.round(
												(data.timeRange -
													Math.floor(
														data.timeRange,
													)) *
													60,
											)} Mins.`
										}`}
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

export default TourCard;
