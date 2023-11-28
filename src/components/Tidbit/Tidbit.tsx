import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import { getVariantType } from '../../utils/utils';
import styles from './Tidbit.module.css';
import AccommodationTidbit from './variants/AccommodationTidbit';
import AttractionTidbit from './variants/AttractionTidbit';
import BlogTidbit from './variants/BlogTidbit';
import EventTidbit from './variants/EventTidbit';
import MediaGalleryTidbit from './variants/MediaGalleryTidbit';
import NavItemTidbit from './variants/NavItemTidbit';
import OfferTidbit from './variants/OfferTidbit';
import RestaurantTidbit from './variants/RestaurantTidbit';
import SlideTidbit from './variants/SlideTidbit';
import TourTidbit from './variants/TourTidbit';
import TrailTidbit from './variants/TrailTidbit';
import ErrorBoundary from '../ErrorBoundary';

export type TidbitProps = {
	data: DataTypes.DataType;
	listingsCategoryMap: DataTypes.CategoryMap;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const Tidbit = forwardRef<HTMLElement, TidbitProps>(function Tidbit(
	{ data, listingsCategoryMap, className = '', ...otherProps },
	ref,
) {
	const dataType = getVariantType({
		type: data.type,
		listingsCategoryMap,
		primaryCategory: data.primary_cat,
	});
	const classes = getClasses({
		classes: ['tidbit', 'slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	switch (dataType) {
		case 'accommodation':
			return (
				<ErrorBoundary name='Accommodation Tidbit'>
					<AccommodationTidbit
						data={data}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'attraction':
			return (
				<ErrorBoundary name='Attraction Tidbit'>
					<AttractionTidbit
						data={data}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'blog':
			return (
				<ErrorBoundary name='Blog Tidbit'>
					<BlogTidbit
						data={data}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'event':
			return (
				<ErrorBoundary name='Event Tidbit'>
					<EventTidbit
						data={data}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'mediagallery':
			return (
				<ErrorBoundary name='Media Gallery Tidbit'>
					<MediaGalleryTidbit
						data={data}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'navItem':
			return (
				<ErrorBoundary name='Nav Item Tidbit'>
					<NavItemTidbit
						data={data}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'offer':
			return (
				<ErrorBoundary name='Offer Tidbit'>
					<OfferTidbit
						data={data}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'restaurant':
			return (
				<ErrorBoundary name='Restaurant Tidbit'>
					<RestaurantTidbit
						data={data}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'tour':
			return (
				<ErrorBoundary name='Tour Tidbit'>
					<TourTidbit
						data={data}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'trail':
			return (
				<ErrorBoundary name='Trail Tidbit'>
					<TrailTidbit
						data={data}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		default:
			return (
				<ErrorBoundary name='Slide Tidbit'>
					<SlideTidbit
						data={data}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
	}
});

export default Tidbit;
