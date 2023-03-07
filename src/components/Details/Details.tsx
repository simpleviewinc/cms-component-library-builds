/* eslint-disable react/no-unstable-nested-components */
import React, { forwardRef, Fragment } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image';
import Tag from '../Tag';
import TagList from '../TagList';
import PriceScale, { PriceRatingType } from '../PriceScale';
import Date from '../Date';
import DateRange from '../DateRange';
import { List, ListItem } from '../List';
import { WrapLink, LinkAsset, ExternalLinkUrl } from '../Link';
import { Text } from '../Text';
import Icon from '../Icon';
import OfferDateValid from '../OfferDateValid';
import IconButton from '../IconButton';
import Difficulty, { DifficultyLevel } from '../Difficulty';
import { CategoryType, HeadingType } from '../Card';
import styles from './Details.module.css';

export type CardTypes = 'accommodation' | 'restaurant' | 'attraction' | 'tour' | 'trails' | 'events' | 'blogs' | 'offers' | 'mediagallery' | 'navitem';

export type DetailsProps = {
	details: {
		title: string;
		heading: HeadingType;
		credits: string;
		link?: LinkAsset;
		description?: string;
		primaryCategory?: CategoryType;
		categories?: CategoryType[];
		region?: string;
		priceLevel?: PriceRatingType;
		startDate?: Date;
		endDate?: Date;
		nextDate?: Date;
		publishDate?: Date;
		location?: string;
		timeRange?: number | string;
		difficulty?: keyof typeof DifficultyLevel;
		distance?: number | string;
		hasYelp?: boolean;
		hasTripadvisor?: boolean;
		yelpRating?: {
			alt: string;
			image: string | JSX.Element;
			url: ExternalLinkUrl;
		};
		tripadvisorRating?: {
			alt: string;
			image: string | JSX.Element;
			url: ExternalLinkUrl;
		};
	};
	type: CardTypes;
} & SVComponent & React.HTMLAttributes<HTMLDivElement>;

const Details = forwardRef<HTMLDivElement, DetailsProps>(
	function Details(
		{
			details,
			type,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'details',
				...className.trim().split(' ')
			],
			cssModules: [styles]
		});
		const detailList = {
			get primaryCategory() {
				return !!details.primaryCategory && !!Object.values(details.primaryCategory).length && !!details.primaryCategory?.name && {
					id: details.primaryCategory.id,
					name: details.primaryCategory.name.trim()
				};
			},
			get region() {
				return !!details.region?.trim().length && details.region.trim();
			},
			get location() {
				return !!details.location?.trim().length && details.location.trim();
			},
			get yelpRating() {
				return !!details.hasYelp && !!details.yelpRating && !!Object.values(details.yelpRating).length && !!details.yelpRating?.image && (
					typeof details.yelpRating?.image === 'string' ? (
						<WrapLink link={{
							url: details.yelpRating.url,
							target: '_blank'
						}}>
							<Image
								defaultSource={{
									imageUrl: details.yelpRating.image,
								}}
								alt={details.yelpRating.alt || ''}
							/>
						</WrapLink>
					) : (
						<WrapLink link={{
							url: details.yelpRating.url,
							target: '_blank'
						}}>
							{details.yelpRating.image}
						</WrapLink>
					)
				);
			},
			get tripadvisorRating() {
				return !!details.hasTripadvisor && !!details.tripadvisorRating && !!Object.values(details.tripadvisorRating).length && !!details.tripadvisorRating?.image && (
					typeof details.tripadvisorRating?.image === 'string' ? (
						<WrapLink link={{
							url: details.tripadvisorRating.url,
							target: '_blank'
						}}>
							<Image
								defaultSource={{
									imageUrl: details.tripadvisorRating.image,
								}}
								alt={details.tripadvisorRating.alt || ''}
							/>
						</WrapLink>
					) : (
						<WrapLink link={{
							url: details.tripadvisorRating.url,
							target: '_blank'
						}}>
							{details.tripadvisorRating.image}
						</WrapLink>
					)
				);
			},
			get priceLevel() {
				return !!details.priceLevel && details.priceLevel;
			},
			get dateRange() {
				return (!!details.startDate || !!details.endDate) && {
					start: details.startDate,
					end: details.endDate
				};
			},
			get categories() {
				return !!details.categories?.length && details.categories;
			},
			get publishDate() {
				return !!details.publishDate && details.publishDate;
			},
			get timeRange() {
				return !!details.timeRange && (typeof details.timeRange === 'string'
					? details.timeRange.trim()
					: `${Math.floor(details.timeRange)} Hours${
						details.timeRange - Math.floor(details.timeRange) >
							0 &&
						` ${Math.round(
							(details.timeRange -
								Math.floor(details.timeRange)) *
								60,
						)} Mins.`
				  }`);
			},
			get distance() {
				return !!details.distance && (typeof details.distance === 'string'
					? details.distance.trim()
					: `${details.distance} Miles`);
			},
			get validDate() {
				return (!!details.startDate || !!details.endDate) && {
					start: details.startDate,
					end: details.endDate,
				};
			}
		};
		const listContents: {
			[Property in Exclude<CardTypes, 'mediagallery' | 'navitem'>]: any[];
		} = {
			accommodation: [
				detailList.primaryCategory,
				detailList.yelpRating,
				detailList.tripadvisorRating,
			],
			restaurant: [
				detailList.region,
				detailList.yelpRating,
				detailList.tripadvisorRating,
				detailList.priceLevel,
			],
			events: [
				detailList.location,
				detailList.dateRange
			],
			tour: [
				detailList.region,
				detailList.categories,
				detailList.timeRange,
				detailList.yelpRating,
				detailList.tripadvisorRating
			],
			trails: [
				detailList.region,
				detailList.categories,
				detailList.distance,
			],
			attraction: [
				detailList.region,
				detailList.categories,
				detailList.yelpRating,
				detailList.tripadvisorRating,
			],
			blogs: [
				detailList.publishDate
			],
			offers: [
				detailList.location,
				detailList.validDate
			],
		};
		const title = <Text className={styles['detail-title']} as={`h${details.heading}`} variant={`heading${details.heading}`}>
			<WrapLink link={details.link}>
				{details.title}
			</WrapLink>
		</Text>;

		return (
			<div className={classes} ref={ref} {...otherProps}>
				{/* accommodation details */}
				{type === 'accommodation' && (
					<>
						{detailList.region && (
							<Tag
								className={styles['detail-tag']}
								title={detailList.region}
							/>)}

						{title}

						{
							!!listContents.accommodation.filter(li => li).length &&
							<List className={styles['detail-list']}>
								{/* primary category */}
								{detailList.primaryCategory && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.primaryCategory.name}
									</ListItem>
								)}

								{/* yelp rating */}
								{detailList.yelpRating && (
									<ListItem className={styles['yelp-rating']}>
										{detailList.yelpRating}
									</ListItem>
								)}

								{/* tripadvisor rating */}
								{detailList.tripadvisorRating && (
									<ListItem className={styles['ta-rating']}>
										{detailList.tripadvisorRating}
									</ListItem>
								)}
							</List>
						}
					</>
				)}

				{/* restaurant details */}
				{type === 'restaurant' && (
					<>
						{detailList.primaryCategory && (
							<Tag
								className={styles['detail-tag']}
								title={detailList.primaryCategory.name}
							/>
						)}

						{title}

						{!!listContents.restaurant.filter(li => li).length && (
							<List className={styles['detail-list']}>
								{/* region */}
								{detailList.region && (
									<ListItem className={styles['minor-text']}>
										{detailList.region}
									</ListItem>
								)}

								{/* yelp rating */}
								{detailList.yelpRating && (
									<ListItem className={styles['yelp-rating']}>
										{detailList.yelpRating}
									</ListItem>
								)}

								{/* tripadvisor rating */}
								{detailList.tripadvisorRating && (
									<ListItem className={styles['ta-rating']}>
										{detailList.tripadvisorRating}
									</ListItem>
								)}

								{/* price scale */}
								{detailList.priceLevel && (
									<ListItem>
										<PriceScale level={detailList.priceLevel} />
									</ListItem>
								)}
							</List>
						)}
					</>
				)}
			</div>
		);
	}
);

export default Details;