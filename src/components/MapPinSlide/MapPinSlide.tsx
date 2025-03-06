import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import type { ListingType } from '../../types/LEO/ListingType';
import type { ListingDetailType } from '../../types/LEO/detail/ListingDetailType';
import { ListingCategoryMap } from '../../types/LEO/LEOSharedTypes';
import LodgingMapPinSlide from './variants/LodgingMapPinSlide';
import AttractionMapPinSlide from './variants/AttractionMapPinSlide';
import RestaurantMapPinSlide from './variants/RestaurantMapPinSlide';
import DefaultMapPinSlide from './variants/DefaultMapPinSlide';
import { getListingVariantType } from '../../utils/utils';
import styles from './MapPinSlide.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type MapPinSlideProps = {
	/**
	 * The object representing the data to display. Should be from a listing.
	 */
	data: ListingType | ListingDetailType;
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: ListingCategoryMap;
	/**
	 * Determines the heading tag in the MapPinSlide's content section.
	 */
	heading?: HeadingType;
	/**
	 * The meta text that shows on a default slide variant.
	 */
	defaultContent?: string;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

/**
 * MapPinSlide displays data as an image next to text. It is intended for use with the `Map` component.
 */

const MapPinSlide = forwardRef<HTMLDivElement, MapPinSlideProps>(
	function MapPinSlide(
		{
			data,
			listingsCategoryMap,
			heading = 3,
			defaultContent,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['map-pin-slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const dataType = getListingVariantType({
			isListing: true,
			isEvent: false,
			isOffer: false,
			listingsCategoryMap,
			primaryCategory:
				(data as ListingType).primary_category?.catid ||
				(data as ListingDetailType).primaryCategory?.catid,
		});

		const sharedProps = {
			data,
			heading,
			className: classes,
			ref,
			...otherProps,
		};

		switch (dataType) {
			case 'lodging':
				return (
					<ErrorBoundary name='Lodging Map Pin Slide'>
						<LodgingMapPinSlide {...sharedProps} />
					</ErrorBoundary>
				);
			case 'restaurant':
				return (
					<ErrorBoundary name='Restaurant Map Pin Slide'>
						<RestaurantMapPinSlide {...sharedProps} />
					</ErrorBoundary>
				);
			case 'attraction':
				return (
					<ErrorBoundary name='Attraction Map Pin Slide'>
						<AttractionMapPinSlide {...sharedProps} />
					</ErrorBoundary>
				);
			default:
				return (
					<ErrorBoundary name='Slide Map Pin Slide'>
						<DefaultMapPinSlide
							defaultContent={defaultContent}
							{...sharedProps}
						/>
					</ErrorBoundary>
				);
		}
	},
);

export default MapPinSlide;
