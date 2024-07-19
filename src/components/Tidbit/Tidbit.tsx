import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import { getVariantType } from '../../utils/utils';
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
import styles from './Tidbit.module.css';

export type TidbitProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: DataTypes.CategoryMap;
	/**
	 * Determines the heading tag associated with the title.
	 */
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

/**
 * The Tidbit component renders a subtitle, title, and description with a link, along with any pertinent information specific to the data type, such as trail difficulty or tour length.
 */
const Tidbit = forwardRef<HTMLElement, TidbitProps>(function Tidbit(
	{
		data,
		listingsCategoryMap,
		heading = 3,
		className = '',
		...otherProps
	},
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

	const sharedProps = {
		data,
		heading,
		className: classes,
		ref,
		...otherProps,
	};

	switch (dataType) {
		case 'accommodation':
			return (
				<ErrorBoundary name='Lodging Tidbit'>
					<LodgingTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'attraction':
			return (
				<ErrorBoundary name='Attraction Tidbit'>
					<AttractionTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'blog':
			return (
				<ErrorBoundary name='Blog Tidbit'>
					<BlogTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'event':
			return (
				<ErrorBoundary name='Event Tidbit'>
					<EventTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'offer':
			return (
				<ErrorBoundary name='Offer Tidbit'>
					<OfferTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'restaurant':
			return (
				<ErrorBoundary name='Restaurant Tidbit'>
					<RestaurantTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'tour':
			return (
				<ErrorBoundary name='Tour Tidbit'>
					<TourTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'trail':
			return (
				<ErrorBoundary name='Trail Tidbit'>
					<TrailTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		default:
			return (
				<ErrorBoundary name='Slide Tidbit'>
					<DefaultTidbit {...sharedProps} />
				</ErrorBoundary>
			);
	}
});

export default Tidbit;
