import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import AccommodationCover from './CoverVariants/AccommodationCover';
import AttractionCover from './CoverVariants/AttractionCover';
import BlogCover from './CoverVariants/BlogCover';
import EventCover from './CoverVariants/EventCover';
import MediaGalleryCover from './CoverVariants/MediaGalleryCover';
import NavItemCover from './CoverVariants/NavItemCover';
import OfferCover from './CoverVariants/OfferCover';
import RestaurantCover from './CoverVariants/RestaurantCover';
import SlideCover from './CoverVariants/SlideCover';
import TourCover from './CoverVariants/TourCover';
import TrailCover from './CoverVariants/TrailCover';
import styles from './Cover.module.css';

export type CoverProps = {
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

const Cover = forwardRef<HTMLElement, CoverProps>(function Cover(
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
		classes: ['cover', 'slide', ...className.trim().split(' ')],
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
				<AccommodationCover
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'restaurant':
			return (
				<RestaurantCover
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'attraction':
			return (
				<AttractionCover
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'tour':
			return (
				<TourCover
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'trail':
			return (
				<TrailCover
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'event':
			return (
				<EventCover
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'blog':
			return (
				<BlogCover
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'offer':
			return (
				<OfferCover
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'mediagallery':
			return (
				<MediaGalleryCover
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'navItem':
			return (
				<NavItemCover
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		default:
			return (
				<SlideCover
					data={data}
					heading={heading}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
	}
});

export default Cover;
