import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent, HeadingType } from '../../types/shared';
import { LinkAsset } from '../Link';
import { PriceRatingType } from '../PriceScale';
import { DifficultyLevel } from '../Difficulty';
import { AssetType } from '../SlideMedia';
import * as CardTypes from './types';
import AccommodationCard from './CardTypes/AccommodationCard';
import AttractionCard from './CardTypes/AttractionCard';
import BlogCard from './CardTypes/BlogCard';
import EventCard from './CardTypes/EventCard';
import MediaGalleryCard from './CardTypes/MediaGalleryCard';
import NavItemCard from './CardTypes/NavItemCard';
import OfferCard from './CardTypes/OfferCard';
import RestaurantCard from './CardTypes/RestaurantCard';
import SlideCard from './CardTypes/SlideCard';
import TourCard from './CardTypes/TourCard';
import TrailCard from './CardTypes/TrailCard';
import styles from './Card.module.css';

export type CardProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: {
		[index: string]: any;
		title: string;
		asset: AssetType;
		feedType: CardTypes.FeedTypes;
		recid?: string | number;
		sponsored?: boolean;
		link?: LinkAsset;
		description?: string;
		primaryCategory?: CardTypes.CategoryType;
		categories?: CardTypes.CategoryType[];
		region?: string;
		priceLevel?: PriceRatingType;
		startDate?: Date;
		endDate?: Date;
		nextDate?: Date;
		publishDate?: Date;
		location?: string;
		timeRange?: number;
		difficulty?: keyof typeof DifficultyLevel;
		distance?: CardTypes.DistanceType;
		hasTripBuilder?: boolean;
		hasYelp?: boolean;
		hasTripadvisor?: boolean;
		yelpRating?: CardTypes.RatingType;
		tripadvisorRating?: CardTypes.RatingType;
	};
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: CardTypes.CategoryMap;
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
	const cardTags: {
		[Property in CardTypes.CardTypes]:
			| typeof AccommodationCard
			| typeof AttractionCard
			| typeof BlogCard
			| typeof EventCard
			| typeof MediaGalleryCard
			| typeof NavItemCard
			| typeof OfferCard
			| typeof RestaurantCard
			| typeof TourCard
			| typeof TrailCard
			| typeof SlideCard;
	} = {
		accommodation: AccommodationCard,
		attraction: AttractionCard,
		blogs: BlogCard,
		events: EventCard,
		mediagallery: MediaGalleryCard,
		nav: NavItemCard,
		offers: OfferCard,
		restaurant: RestaurantCard,
		tour: TourCard,
		trails: TrailCard,
		slides: SlideCard,
	};
	const isOfType: {
		[Property in CardTypes.CardTypes]: boolean;
	} = {
		accommodation: false,
		restaurant: false,
		attraction: false,
		tour: false,
		trails: false,
		events: false,
		blogs: false,
		offers: false,
		mediagallery: false,
		nav: false,
		slides: false,
	};
	const classes = getClasses({
		classes: ['card', 'slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	let Component = cardTags.slides as React.ElementType;

	if (data.primaryCategory) {
		Object.keys(listingsCategoryMap).forEach((k) => {
			const key = k as keyof CardTypes.CategoryMap;

			if (
				listingsCategoryMap[key].some(
					(cat) => cat === data.primaryCategory?.id,
				)
			) {
				isOfType[key] = true;
			}
		});
	}

	if (
		Object.values(isOfType).every((val) => !val) &&
		data.feedType !== 'listings'
	) {
		isOfType[data.feedType] = true;
	}

	Object.entries(isOfType).forEach(([key, val]) => {
		const k = key as keyof typeof cardTags;

		if (val) {
			Component = cardTags[k] as React.ElementType;
		}
	});

	return (
		<Component
			data={data}
			heading={heading}
			className={classes}
			ref={ref}
			{...otherProps}
		/>
	);
});

export default Card;
