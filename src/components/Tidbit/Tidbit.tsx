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

export type TidbitProps = {
	data: DataTypes.DataType;
	listingsCategoryMap: DataTypes.CategoryMap;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const Tidbit = forwardRef<HTMLElement, TidbitProps>(function Tidbit(
	{ data, listingsCategoryMap, className = "", ...otherProps },
	ref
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
				<AccommodationTidbit
					data={data}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'attraction':
			return (
				<AttractionTidbit
					data={data}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'blog':
			return (
				<BlogTidbit
					data={data}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'event':
			return (
				<EventTidbit
					data={data}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'mediagallery':
			return (
				<MediaGalleryTidbit
					data={data}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'navItem':
			return (
				<NavItemTidbit
					data={data}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'offer':
			return (
				<OfferTidbit
					data={data}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'restaurant':
			return (
				<RestaurantTidbit
					data={data}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'tour':
			return (
				<TourTidbit
					data={data}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		case 'trail':
			return (
				<TrailTidbit
					data={data}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
		default:
			return (
				<SlideTidbit
					data={data}
					className={classes}
					ref={ref}
					{...otherProps}
				/>
			);
	};
});

export default Tidbit;
