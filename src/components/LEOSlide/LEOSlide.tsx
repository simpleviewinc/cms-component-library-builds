import React, { forwardRef } from 'react';
import {
	SVComponentWithChildren,
	HeadingType,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import LodgingSlide from './variants/LodgingSlide';
import AttractionSlide from './variants/AttractionSlide';
import EventSlide from './variants/EventSlide';
import OfferSlide from './variants/OfferSlide';
import RestaurantSlide from './variants/RestaurantSlide';
import TourSlide from './variants/TourSlide';
import TrailSlide from './variants/TrailSlide';
import { getVariantType } from '../../utils/utils';
import styles from './LEOSlide.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type LEOSlideProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
	/**
	 * An option to set/override the size of the Slide. Small is column format, large is row format. Large will shift to share the small format when the viewport is mobile. Small will override the Large variant on desktop views.
	 */
	sizeVariant?: 'sm' | 'lg';
	/**
	 * Determines the heading tag in the Cover's content section.
	 */
	heading?: HeadingType;
	/**
	 * The layout type of the slides. The map type will include `View on Map` buttons.
	 */
	pageLayoutType?: 'map' | 'default';
	/**
	 * React state setter for the selected slide to be focused on the map when in the `'map'` `pageLayoutType`.
	 */
	onMapButtonClickHandler?: React.Dispatch<
		React.SetStateAction<string>
	>;
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: DataTypes.CategoryMap;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLElement>;

/**
 * The LEO Slide displays data for LEO layouts with an image with a text
 */

const LEOSlide = forwardRef<HTMLDivElement, LEOSlideProps>(
	function LEOSlide(
		{
			data,
			listingsCategoryMap,
			sizeVariant = 'lg',
			heading = 2,
			pageLayoutType = 'default',
			onMapButtonClickHandler,
			children,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'leo-slide',
				'slide',
				sizeVariant,
				...className.trim().split(' '),
			],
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
			children,
			className: classes,
			ref,
			...otherProps,
		};

		const sharedMapProps = {
			pageLayoutType,
			onMapButtonClickHandler,
		};

		switch (dataType) {
			case 'accommodation':
				return (
					<ErrorBoundary name='Lodging LEO Slide'>
						<LodgingSlide
							{...sharedProps}
							{...sharedMapProps}
						/>
					</ErrorBoundary>
				);
			case 'restaurant':
				return (
					<ErrorBoundary name='Restaurant LEO Slide'>
						<RestaurantSlide
							{...sharedProps}
							{...sharedMapProps}
							imageAspectRatio={[332, 234]}
						/>
					</ErrorBoundary>
				);
			case 'event':
				return (
					<ErrorBoundary name='Event LEO Slide'>
						<EventSlide {...sharedProps} />
					</ErrorBoundary>
				);
			case 'tour':
				return (
					<ErrorBoundary name='Tour LEO Slide'>
						<TourSlide
							{...sharedProps}
							{...sharedMapProps}
						/>
					</ErrorBoundary>
				);
			case 'attraction':
				return (
					<ErrorBoundary name='Attraction LEO Slide'>
						<AttractionSlide
							{...sharedProps}
							{...sharedMapProps}
						/>
					</ErrorBoundary>
				);
			case 'trail':
				return (
					<ErrorBoundary name='Trail LEO Slide'>
						<TrailSlide {...sharedProps} />
					</ErrorBoundary>
				);
			case 'offer':
				return (
					<ErrorBoundary name='Offer LEO Slide'>
						<OfferSlide {...sharedProps} />
					</ErrorBoundary>
				);
			// case 'viator':
			// 	return (
			// 		<ErrorBoundary name='Viator LEO Slide'>
			// 			<OfferSlide imageAspectRatio={[332, 225]} {...sharedProps} />
			// 		</ErrorBoundary>
			// 	);
			default:
				return <ErrorBoundary name='LEO Slide' />;
		}
	},
);

export default LEOSlide;
