import React, { forwardRef, useState } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import { Text } from '../Text';
import { WrapLink, LinkAsset } from '../Link';
import Image, { ImageType } from '../Image';
import Tag from '../Tag';
import TagList from '../TagList';
import PriceScale, { PriceRatingType } from '../PriceScale';
import Date from '../Date';
import DateRange from '../DateRange';
import { List, ListItem } from '../List';
import Icon from '../Icon';
import OfferDateValid from '../OfferDateValid';
import IconButton from '../IconButton';
import Difficulty, { DifficultyLevel } from '../Difficulty';
import styles from './Card.module.css';

/**
 * Each CategoryMap property is a macro-category, and takes an array of category IDs that can be grouped into that macro-category.
 */
export type CategoryMap = {
	accommodation: number[];
	restaurant: number[];
	attraction: number[];
	tour: number[];
};

export type CategoryType = {
	id: number;
	name: string;
};

export type HeadingType = 1 | 2 | 3 | 4 | 5 | 6;

export type CardProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: {
		[index: string]: any;
		title: string;
		asset: ImageType & {
			credits?: string;
			isVideo?: boolean;
			aspectRatio?: [number, number];
		};
		link?: LinkAsset;
		description?: string;
		primaryCategory?: CategoryType;
		categories?: CategoryType[];
		region?: string;
		recid?: string | number;
		priceLevel?: PriceRatingType;
		startDate?: Date;
		endDate?: Date;
		nextDate?: Date;
		publishDate?: Date;
		location?: string;
		timeRange?: number | string;
		difficulty?: keyof typeof DifficultyLevel;
		distance?: number | string;
		feedType?:
			| 'listings'
			| 'events'
			| 'offers'
			| 'trails'
			| 'blogs'
			| 'mediagallery';
		sponsored?: boolean;
		hasTripBuilder?: boolean;
		hasYelp?: boolean;
		hasTripadvisor?: boolean;
		yelpRating?: {
			alt: string;
			image: string | JSX.Element;
			url: string;
		};
		tripadvisorRating?: {
			alt: string;
			image: string | JSX.Element;
			url: string;
		};
	};
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: CategoryMap;
	/**
	 * Determines the heading tag in the card's content section.
	 */
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const Card = forwardRef<HTMLElement, CardProps>(function Card(
	{
		data,
		listingsCategoryMap,
		heading = 2,
		className = '',
		...otherProps
	},
	ref,
) {
	const [addedToTrip, setAddedToTrip] = useState(false);
	const isOfType: {
		[Property in keyof CategoryMap]: boolean;
	} = {
		accommodation: false,
		restaurant: false,
		attraction: false,
		tour: false,
	};
	const classesArr: string[] = [
		'card',
		'slide',
		...className.trim().split(' '),
	];
	const hasTripBuilder =
		!!data.hasTripBuilder &&
		(data.feedType === 'listings' ||
			data.feedType === 'events' ||
			data.feedType === 'offers');

	if (data.primaryCategory) {
		Object.keys(listingsCategoryMap).forEach((k) => {
			const key = k as keyof CategoryMap;

			if (
				listingsCategoryMap[key].some(
					(cat) => cat === data.primaryCategory?.id,
				)
			) {
				isOfType[key] = true;
			}
		});
	}

	const classes = getClasses({
		classes: classesArr,
		cssModules: [styles],
	});
	const detailList = {
		primaryCategory: isOfType.accommodation && data.primaryCategory,
		region:
			!isOfType.accommodation &&
			!!data.region?.trim().length &&
			data.region.trim(),
		location:
			!isOfType.accommodation &&
			!!data.location?.trim().length &&
			data.location.trim(),
		yelpRating:
			['listings', 'events', 'offers'].some(
				(feed) => data.feedType === feed,
			) &&
			!!data.hasYelp &&
			!!data.yelpRating &&
			(typeof data.yelpRating?.image === 'string' ? (
				<Image
					defaultSource={{
						imageUrl: data.yelpRating.image,
					}}
					alt={data.yelpRating.alt}
				/>
			) : (
				data.yelpRating.image
			)),
		tripadvisorRating:
			['listings', 'events', 'offers'].some(
				(feed) => data.feedType === feed,
			) &&
			!!data.hasTripadvisor &&
			!!data.tripadvisorRating &&
			(typeof data.tripadvisorRating?.image === 'string' ? (
				<Image
					defaultSource={{
						imageUrl: data.tripadvisorRating.image,
					}}
					alt={data.tripadvisorRating.alt}
				/>
			) : (
				data.tripadvisorRating.image
			)),
		priceLevel: isOfType.restaurant && data.priceLevel,
		dateRange: data.feedType === 'events' && {
			start: data.startDate,
			end: data.endDate,
		},
		categories:
			!isOfType.accommodation &&
			!isOfType.restaurant &&
			(data.feedType === 'listings' ||
				data.feedType === 'trails') &&
			!!data.categories?.length &&
			data.categories,
		publishDate: data.publishDate,
		timeRange:
			!!data.timeRange &&
			(typeof data.timeRange === 'string'
				? data.timeRange.trim()
				: `${Math.floor(data.timeRange)} Hours${
					data.timeRange - Math.floor(data.timeRange) >
							0 &&
						` ${Math.round(
							(data.timeRange -
								Math.floor(data.timeRange)) *
								60,
						)} Mins.`
				  }`),
		distance:
			!!data.distance &&
			(typeof data.distance === 'string'
				? data.distance.trim()
				: `${data.distance} Miles`),
		validDate: data.feedType === 'offers' && {
			start: data.startDate,
			end: data.endDate,
		},
	};
	const showDetailList =
		!!detailList.primaryCategory ||
		!!detailList.region ||
		!!detailList.location ||
		!!detailList.yelpRating ||
		!!detailList.tripadvisorRating ||
		!!detailList.priceLevel ||
		(!!detailList.dateRange &&
			(!!detailList.dateRange.start ||
				!!detailList.dateRange.end)) ||
		(!!detailList.categories && !!detailList.categories?.length) ||
		!!detailList.publishDate ||
		!!detailList.timeRange ||
		!!detailList.distance ||
		(!!detailList.validDate &&
			(!!detailList.validDate.start ||
				!!detailList.validDate.end));

	return (
		<article
			className={classes}
			ref={ref}
			data-recid={data.recid}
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
				<div className={styles['content-section']}>
					{/* accommodation region */}
					{isOfType.accommodation && !!data.region && (
						<Tag
							className={styles['card-tag']}
							title={data.region}
						/>
					)}

					{/* restaurant category */}
					{isOfType.restaurant && !!data.primaryCategory && (
						<Tag
							className={styles['card-tag']}
							title={data.primaryCategory.name}
						/>
					)}

					{/* trail difficulty */}
					{!!data.difficulty && (
						<Difficulty
							className={`${styles['card-difficulty']} ${
								styles.difficulty
							} ${styles[data.difficulty.toLowerCase()]}`}
							level={data.difficulty}
						/>
					)}

					{/* event date */}
					{!!data.nextDate && (
						<Date
							className={styles['date-box']}
							variant='mini'
							date={data.nextDate}
						/>
					)}

					{/* blog category */}
					{!!data.primaryCategory &&
						data.feedType === 'blogs' && (
						<Text
							as='span'
							className={styles['minor-text']}
						>
							{data.primaryCategory.name}
						</Text>
					)}

					{/* title */}
					<Text
						className={styles.title}
						as={`h${heading}`}
						variant={`heading${heading}`}
					>
						<WrapLink link={data.link}>
							{data.title}
						</WrapLink>
					</Text>

					{showDetailList && (
						<List className={styles['detail-list']}>
							{/* accommodation category */}
							{!!detailList.primaryCategory && (
								<ListItem
									className={styles['minor-text']}
								>
									{detailList.primaryCategory.name.trim()}
								</ListItem>
							)}

							{/* region */}
							{!!detailList.region && (
								<ListItem
									className={styles['minor-text']}
								>
									{detailList.region}
								</ListItem>
							)}

							{/* location */}
							{!!detailList.location && (
								<ListItem
									className={styles['minor-text']}
								>
									{detailList.location}
								</ListItem>
							)}

							{/* categories list */}
							{!!detailList.categories && (
								<ListItem className={styles.categories}>
									<TagList
										tags={detailList.categories.map(
											(cat) => ({
												title: cat.name.trim(),
											}),
										)}
									/>
								</ListItem>
							)}

							{/* tour time range */}
							{!!detailList.timeRange && (
								<ListItem
									className={`${styles['minor-text']} ${styles['icon-item']}`}
								>
									<Icon
										name='clock'
										appearance='regular'
									/>
									{detailList.timeRange}
								</ListItem>
							)}

							{/* Yelp rating */}
							{!!detailList.yelpRating && (
								<ListItem
									className={styles['yelp-rating']}
								>
									{detailList.yelpRating}
								</ListItem>
							)}

							{/* Tripadvisor rating */}
							{!!detailList.tripadvisorRating && (
								<ListItem
									className={styles['ta-rating']}
								>
									{detailList.tripadvisorRating}
								</ListItem>
							)}

							{/* restaurant price level */}
							{!!detailList.priceLevel && (
								<ListItem>
									<PriceScale
										level={detailList.priceLevel}
									/>
								</ListItem>
							)}

							{/* event date range */}
							{!!detailList.dateRange && (
								<ListItem
									className={styles['minor-text']}
								>
									<DateRange
										startDate={
											detailList.dateRange.start
										}
										endDate={
											detailList.dateRange.end
										}
									/>
								</ListItem>
							)}

							{/* distance */}
							{!!detailList.distance && (
								<ListItem
									className={`${styles['minor-text']} ${styles['icon-item']}`}
								>
									<Icon name='person-hiking' />
									{detailList.distance}
								</ListItem>
							)}

							{/* publish date */}
							{!!detailList.publishDate && (
								<ListItem
									className={styles['minor-text']}
								>
									<Date
										date={detailList.publishDate}
										format='MMM d yyyy'
									/>
								</ListItem>
							)}

							{/* offer valid date */}
							{!!detailList.validDate && (
								<ListItem
									className={styles['minor-text']}
								>
									<OfferDateValid
										startDate={
											detailList.validDate.start
										}
										endDate={
											detailList.validDate.end
										}
									/>
								</ListItem>
							)}
						</List>
					)}

					{/* description (doesn't appear on any of the macro-categories) */}
					{Object.values(isOfType).every((val) => !val) &&
						!!data.description && (
						<Text className={styles.description}>
							{data.description}
						</Text>
					)}

					{/* photo credit */}
					{data.feedType === 'mediagallery' &&
						!!data.asset.credits?.trim().length && (
						<Text
							as='span'
							className={styles['minor-text']}
						>
								Photo Credit:{' '}
							{data.asset.credits.trim()}
						</Text>
					)}
				</div>

				{/* slide asset */}
				<div
					className={styles['img-cont']}
					style={{
						aspectRatio: data.asset.aspectRatio
							? `${data.asset.aspectRatio[0]} / ${data.asset.aspectRatio[1]}`
							: '3 / 2',
					}}
				>
					<WrapLink link={data.link}>
						<Image
							className={styles['card-image']}
							sources={data.asset.sources}
							defaultSource={data.asset.defaultSource}
							altText={data.asset.altText}
							loading={data.asset.loading}
						/>
					</WrapLink>

					{!!data.asset.isVideo && (
						<IconButton
							className={styles['play-button']}
							iconName='play'
							iconAppearance='solid'
							label='play video'
						/>
					)}

					{!!hasTripBuilder && (
						<IconButton
							className={styles['tb-button']}
							iconName='heart'
							label={`${
								addedToTrip ? 'remove from' : 'add to'
							} your trip`}
							iconAppearance={
								addedToTrip ? 'solid' : 'regular'
							}
							onClick={() =>
								setAddedToTrip((prev) => !prev)
							}
						/>
					)}
				</div>
			</div>
		</article>
	);
});

export default Card;
