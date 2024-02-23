import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import { getVariantType } from '../../utils/utils';
import styles from './Tidbit.module.css';
import LodgingTidbit from './variants/LodgingTidbit';
import AttractionTidbit from './variants/AttractionTidbit';
import BlogTidbit from './variants/BlogTidbit';
import EventTidbit from './variants/EventTidbit';
import OfferTidbit from './variants/OfferTidbit';
import RestaurantTidbit from './variants/RestaurantTidbit';
import DefaultTidbit from './variants/DefaultTidbit';
import TourTidbit from './variants/TourTidbit';
import TrailTidbit from './variants/TrailTidbit';
import ErrorBoundary from '../ErrorBoundary';

export type TidbitProps = {
	data: DataTypes.DataType;
	listingsCategoryMap: DataTypes.CategoryMap;
	heading?: HeadingType;
	sizeVariant?: 'sm' | 'md'
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const Tidbit = forwardRef<HTMLElement, TidbitProps>(function Tidbit(
	{ data, listingsCategoryMap, heading = 3, sizeVariant = 'sm', className = '', ...otherProps },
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
				<ErrorBoundary name='Lodging Tidbit'>
					<LodgingTidbit
						data={data}
						sizeVariant={sizeVariant}
						heading={heading}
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
						sizeVariant={sizeVariant}
						heading={heading}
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
						sizeVariant={sizeVariant}
						heading={heading}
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
						sizeVariant={sizeVariant}
						heading={heading}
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
						sizeVariant={sizeVariant}
						heading={heading}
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
						sizeVariant={sizeVariant}
						heading={heading}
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
						sizeVariant={sizeVariant}
						heading={heading}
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
						sizeVariant={sizeVariant}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		default:
			return (
				<ErrorBoundary name='Slide Tidbit'>
					<DefaultTidbit
						data={data}
						sizeVariant={sizeVariant}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
	}
});

export default Tidbit;
