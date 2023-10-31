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
import ErrorBoundary from '../ErrorBoundary';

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
				<ErrorBoundary name='Accommodation Cover'>
					<AccommodationCover
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'restaurant':
			return (
				<ErrorBoundary name='Restaurant Cover'>
					<RestaurantCover
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'attraction':
			return (
				<ErrorBoundary name='Attraction Cover'>
					<AttractionCover
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'tour':
			return (
				<ErrorBoundary name='Tour Cover'>
					<TourCover
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'trail':
			return (
				<ErrorBoundary name='Trail Cover'>
					<TrailCover
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'event':
			return (
				<ErrorBoundary name='Event Cover'>
					<EventCover
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'blog':
			return (
				<ErrorBoundary name='Blog Cover'>
					<BlogCover
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'offer':
			return (
				<ErrorBoundary name='Offer Cover'>
					<OfferCover
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'mediagallery':
			return (
				<ErrorBoundary name='Media Gallery Cover'>
					<MediaGalleryCover
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'navItem':
			return (
				<ErrorBoundary name='Nav Item Cover'>
					<NavItemCover
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		default:
			return (
				<ErrorBoundary name='Slide Cover'>
					<SlideCover
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
	}
});

export default Cover;
