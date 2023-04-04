import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import AccommodationCard from './variants/AccommodationCard';
import AttractionCard from './variants/AttractionCard';
import BlogCard from './variants/BlogCard';
import EventCard from './variants/EventCard';
import MediaGalleryCard from './variants/MediaGalleryCard';
import NavItemCard from './variants/NavItemCard';
import OfferCard from './variants/OfferCard';
import RestaurantCard from './variants/RestaurantCard';
import SlideCard from './variants/SlideCard';
import TourCard from './variants/TourCard';
import TrailCard from './variants/TrailCard';
import { getVariantType } from '../../utils/utils';
import styles from './Card.module.css';

export type CardProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: DataTypes.CategoryMap;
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
	const classes = getClasses({
		classes: ['card', 'slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const dataType = getVariantType({
		type: data.type,
		listingsCategoryMap,
		primaryCategory: data.primary_cat,
	});

	switch (dataType) {
		case 'accommodation':
			return (
				<AccommodationCard
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'restaurant':
			return (
				<RestaurantCard
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'attraction':
			return (
				<AttractionCard
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'tour':
			return (
				<TourCard
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'trail':
			return (
				<TrailCard
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'event':
			return (
				<EventCard
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'blog':
			return (
				<BlogCard
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'offer':
			return (
				<OfferCard
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'mediagallery':
			return (
				<MediaGalleryCard
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'navItem':
			return (
				<NavItemCard
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		default:
			return (
				<SlideCard
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
	}
});

export default Card;
