import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import AccommodationCover from './variants/AccommodationCover';
import AttractionCover from './variants/AttractionCover';
import BlogCover from './variants/BlogCover';
import EventCover from './variants/EventCover';
import MediaGalleryCover from './variants/MediaGalleryCover';
import NavItemCover from './variants/NavItemCover';
import OfferCover from './variants/OfferCover';
import RestaurantCover from './variants/RestaurantCover';
import SlideCover from './variants/SlideCover';
import TourCover from './variants/TourCover';
import TrailCover from './variants/TrailCover';
import { getVariantType } from '../../utils/utils';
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
	const dataType = getVariantType({
		type: data.type,
		listingsCategoryMap,
		primaryCategory: data.primary_cat,
	});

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
