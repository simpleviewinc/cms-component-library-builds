import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import LodgingMapPinSlide from './variants/LodgingMapPinSlide';
import AttractionMapPinSlide from './variants/AttractionMapPinSlide';
import RestaurantMapPinSlide from './variants/RestaurantMapPinSlide';
import DefaultMapPinSlide from './variants/DefaultMapPinSlide';
import { getVariantType } from '../../utils/utils';
import styles from './MapPinSlide.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type MapPinSlideProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: DataTypes.CategoryMap;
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
 * MapPinSlide displays data as an image with a text overlay and features a zoom effect when hovered. If needed to handle specific breakpoints, using the CSS: `.MapPinSlide {max-width: 100%}` will allow the component to grow to 100% of the parent.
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
		const dataType = getVariantType({
			type: data.type,
			listingsCategoryMap,
			primaryCategory: data.primary_cat,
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
