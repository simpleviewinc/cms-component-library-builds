import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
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
	let dataType: DataTypes.VariantTypes = 'slide';

	if (data.type !== 'listing') {
		dataType = data.type as DataTypes.VariantTypes;
	} else if (data.primary_cat) {
		Object.keys(listingsCategoryMap).forEach((k) => {
			const key = k as keyof DataTypes.CategoryMap;

			if (
				listingsCategoryMap[key].some(
					(cat) => cat === data.primary_cat?.id,
				)
			) {
				dataType = key as DataTypes.VariantTypes;
			}
		});
	}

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
