import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import { getVariantType } from '../../utils/utils';
import LodgingImageTidbit from './variants/LodgingImageTidbit';
import AttractionImageTidbit from './variants/AttractionImageTidbit';
import BlogImageTidbit from './variants/BlogImageTidbit';
import EventImageTidbit from './variants/EventImageTidbit';
import OfferImageTidbit from './variants/OfferImageTidbit';
import RestaurantImageTidbit from './variants/RestaurantImageTidbit';
import DefaultImageTidbit from './variants/DefaultImageTidbit';
import TourImageTidbit from './variants/TourImageTidbit';
import TrailImageTidbit from './variants/TrailImageTidbit';
import NavImageTidbit from './variants/NavImageTidbit';
import MediaGalleryImageTidbit from './variants/MediaGalleryImageTidbit';
import ErrorBoundary from '../ErrorBoundary';
import styles from './ImageTidbit.module.css';

export type ImageTidbitProps = {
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
	/**
	 * Determines the the size of the Image Tidbit.
	 */
	sizeVariant?: 'sm' | 'md';
	/**
	 * An option to hide or display the photo credit for the Default slide variant only.
	 */
	hidePhotoCredit?: boolean;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;
/**
 * Image tidbits are used to display a small amount of information with an image.
 */

const ImageTidbit = forwardRef<HTMLElement, ImageTidbitProps>(function ImageTidbit(
	{
		data,
		listingsCategoryMap,
		heading = 3,
		sizeVariant = 'sm',
		className = '',
		hidePhotoCredit,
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
		classes: ['image-tidbit', dataType, ...className.trim().split(' ')],
		cssModules: [styles],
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
				<ErrorBoundary name='Lodging ImageTidbit'>
					<LodgingImageTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'attraction':
			return (
				<ErrorBoundary name='Attraction ImageTidbit'>
					<AttractionImageTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'blog':
			return (
				<ErrorBoundary name='Blog ImageTidbit'>
					<BlogImageTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'event':
			return (
				<ErrorBoundary name='Event ImageTidbit'>
					<EventImageTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'mediagallery':
			return (
				<ErrorBoundary name='Media Gallery ImageTidbit'>
					<MediaGalleryImageTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'navItem':
			return (
				<ErrorBoundary name='Nav ImageTidbit'>
					<NavImageTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'offer':
			return (
				<ErrorBoundary name='Offer ImageTidbit'>
					<OfferImageTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'restaurant':
			return (
				<ErrorBoundary name='Restaurant ImageTidbit'>
					<RestaurantImageTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'tour':
			return (
				<ErrorBoundary name='Tour ImageTidbit'>
					<TourImageTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		case 'trail':
			return (
				<ErrorBoundary name='Trail ImageTidbit'>
					<TrailImageTidbit {...sharedProps} />
				</ErrorBoundary>
			);
		default:
			return (
				<ErrorBoundary name='Slide ImageTidbit'>
					<DefaultImageTidbit hidePhotoCredit={hidePhotoCredit} {...sharedProps} />
				</ErrorBoundary>
			);
	}
});

export default ImageTidbit;
