import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import LodgingCover from './variants/LodgingCover';
import AttractionCover from './variants/AttractionCover';
import BlogCover from './variants/BlogCover';
import EventCover from './variants/EventCover';
import MediaGalleryCover from './variants/MediaGalleryCover';
import NavItemCover from './variants/NavItemCover';
import OfferCover from './variants/OfferCover';
import RestaurantCover from './variants/RestaurantCover';
import DefaultCover from './variants/DefaultCover';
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
	 * Determines the heading tag in the Cover's content section.
	 */
	heading?: HeadingType;
	/**
	 * Determines the size of the Cover.
	 */
	sizeVariant?: 'sm' | 'md';
	/**
 * Option to display in the photo credit sticker. The photoCredit will not show if no string is passed. Photo credit is only visible in the Default variant.
 */
	photoCredit?: boolean;
	/**
	 * Option to show or hide the camera icon when using the photoCredit. Photo credit is only visible in the Default variant.
	 */
	hidePhotoCreditIcon?: boolean;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

	/**
	 * Cover displays data as an image with a text overlay and features a zoom effect when hovered. If needed to handle specific breakpoints, using the CSS: `.cover {max-width: 100%}` will allow the component to grow to 100% of the parent.
	 */

const Cover = forwardRef<HTMLElement, CoverProps>(function Cover(
	{
		data,
		listingsCategoryMap,
		sizeVariant = 'md',
		heading = 2,
		photoCredit = false,
		hidePhotoCreditIcon = false,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: ['cover', 'slide', sizeVariant, ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const dataType = getVariantType({
		type: data.type,
		listingsCategoryMap,
		primaryCategory: data.primary_cat,
	});

	const sharedProps = {
		data,
		sizeVariant,
		heading,
		className: classes,
		ref,
		...otherProps,
	};

	switch (dataType) {
		case 'accommodation':
			return (
				<ErrorBoundary name='Accommodation Cover'>
					<LodgingCover
						{...sharedProps}
					/>
				</ErrorBoundary>
			);
		case 'restaurant':
			return (
				<ErrorBoundary name='Restaurant Cover'>
					<RestaurantCover
						{...sharedProps}
					/>
				</ErrorBoundary>
			);
		case 'attraction':
			return (
				<ErrorBoundary name='Attraction Cover'>
					<AttractionCover
						{...sharedProps}
					/>
				</ErrorBoundary>
			);
		case 'tour':
			return (
				<ErrorBoundary name='Tour Cover'>
					<TourCover
						{...sharedProps}
					/>
				</ErrorBoundary>
			);
		case 'trail':
			return (
				<ErrorBoundary name='Trail Cover'>
					<TrailCover
						{...sharedProps}
					/>
				</ErrorBoundary>
			);
		case 'event':
			return (
				<ErrorBoundary name='Event Cover'>
					<EventCover
						{...sharedProps}
					/>
				</ErrorBoundary>
			);
		case 'blog':
			return (
				<ErrorBoundary name='Blog Cover'>
					<BlogCover
						{...sharedProps}
					/>
				</ErrorBoundary>
			);
		case 'offer':
			return (
				<ErrorBoundary name='Offer Cover'>
					<OfferCover
						{...sharedProps}
					/>
				</ErrorBoundary>
			);
		case 'mediagallery':
			return (
				<ErrorBoundary name='Media Gallery Cover'>
					<MediaGalleryCover
						{...sharedProps}
					/>
				</ErrorBoundary>
			);
		case 'navItem':
			return (
				<ErrorBoundary name='Nav Item Cover'>
					<NavItemCover
						{...sharedProps}
					/>
				</ErrorBoundary>
			);
		default:
			return (
				<ErrorBoundary name='Slide Cover'>
					<DefaultCover
						photoCredit={photoCredit}
						hidePhotoCreditIcon={hidePhotoCreditIcon}
						{...sharedProps}
					/>
				</ErrorBoundary>
			);
	}
});

export default Cover;
