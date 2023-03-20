import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent, HeadingType } from '../../types/shared';
import { LinkAsset } from '../Link';
import { PriceRatingType } from '../PriceScale';
import { DifficultyLevel } from '../Difficulty';
import { AssetType } from '../SlideMedia';
import * as CardTypes from './types';
import AccommodationCard from './CardVariants/AccommodationCard';
import AttractionCard from './CardVariants/AttractionCard';
import BlogCard from './CardVariants/BlogCard';
import EventCard from './CardVariants/EventCard';
import MediaGalleryCard from './CardVariants/MediaGalleryCard';
import NavItemCard from './CardVariants/NavItemCard';
import OfferCard from './CardVariants/OfferCard';
import RestaurantCard from './CardVariants/RestaurantCard';
import SlideCard from './CardVariants/SlideCard';
import TourCard from './CardVariants/TourCard';
import TrailCard from './CardVariants/TrailCard';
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
		[Property in CardTypes.CardTypes]: React.ElementType;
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
	const classes = getClasses({
		classes: ['card', 'slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	let Component = cardTags.slides as React.ElementType;

	if (data.feedType !== 'listings') {
		Component = cardTags[data.feedType];
	} else if (data.primaryCategory) {
		Object.keys(listingsCategoryMap).forEach((k) => {
			const key = k as keyof CardTypes.CategoryMap;

			if (
				listingsCategoryMap[key].some(
					(cat) => cat === data.primaryCategory?.id,
				)
			) {
				Component = cardTags[key];
			}
		});
	}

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
