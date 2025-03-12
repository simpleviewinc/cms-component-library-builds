import React, { forwardRef } from 'react';
import {
	SVComponentWithChildren,
	HeadingType,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { ListingType } from '../../types/LEO/ListingType';
import { EventType } from '../../types/LEO/EventType';
import { OfferType } from '../../types/LEO/OfferType';
import { ListingCategoryMap } from '../../types/LEO/LEOSharedTypes';
import LodgingSlide from './variants/LodgingSlide';
import AttractionSlide from './variants/AttractionSlide';
import EventSlide from './variants/EventSlide';
import OfferSlide from './variants/OfferSlide';
import RestaurantSlide from './variants/RestaurantSlide';
import TourSlide from './variants/TourSlide';
import { getListingVariantType } from '../../utils/utils';
import ErrorBoundary from '../ErrorBoundary';
import { LEOSlideLayoutProps } from './layout/LEOSlideLayout';
import { POI } from '../Map/types';
import styles from './LEOSlide.module.css';

export type LEOSlideProps = {
	/**
	 * An option to set/override the size of the Slide. Small is column format, large is row format. Large will shift to share the small format when the viewport is mobile. Small will override the Large variant on desktop views.
	 */
	sizeVariant?: 'sm' | 'md' | 'lg';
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
		React.SetStateAction<POI['recid']>
	>;
	/**
	 * Callback function to run when the "view on map" button is pressed
	 */
	onMapButtonClickCallback?: () => void;
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: ListingCategoryMap;
	/**
	 * Option to add custom label to "Buy Tickets" button
	 */
	buyTicketsLabel?: string;
	/**
	 * Optional link to purchase event ticket upgrades
	 */
	ticketUpgradesUrl?: string;
	/**
	 * Option to add custom label to "Ticket Upgrades" button
	 */
	ticketUpgradesLabel?: string;
	/**
	 * Only used in lodging variants that have booking data. Option to set the "Starting At" rate label text
	 */
	rateLabel?: string;
	/**
	 * Only used in lodging variants that have booking data. Option to set the number of deals on the "Deals" sticker
	 */
	numberOfDeals?: number;
} & SVComponentWithChildren &
	Omit<LEOSlideLayoutProps, 'leoType' | 'asset' | 'heading'> &
	React.HTMLAttributes<HTMLElement>;

/**
 * The LEO Slide displays data for LEO layouts with an image with a text
 */
const LEOSlide = forwardRef<HTMLDivElement, LEOSlideProps>(
	function LEOSlide(
		{
			data,
			assetFormat,
			listingsCategoryMap,
			sizeVariant = 'lg',
			heading = 2,
			pageLayoutType = 'default',
			hasTripBuilder = false,
			onMapButtonClickHandler,
			onMapButtonClickCallback,
			rateLabel = 'Starting At',
			numberOfDeals = 0,
			children,
			buyTicketsLabel = 'Buy Tickets',
			ticketUpgradesUrl = undefined,
			ticketUpgradesLabel = 'Ticket Upgrades',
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

		const dataType = getListingVariantType({
			isListing: (data as ListingType).isListing ?? false,
			isEvent: (data as EventType).eventid !== undefined,
			isOffer: (data as OfferType).couponid !== undefined,
			listingsCategoryMap,
			primaryCategory:
				(data as ListingType).primary_category?.catid ||
				(data as EventType).categories?.[0]?.catid ||
				(data as OfferType).categories?.[0]?.categoryid,
		});

		const sharedProps = {
			heading,
			children,
			hasTripBuilder,
			assetFormat,
			className: classes,
			ref,
			...otherProps,
		};

		const sharedMapProps = {
			pageLayoutType,
			onMapButtonClickHandler,
			onMapButtonClickCallback,
		};

		switch (dataType) {
			case 'lodging':
				return (
					<ErrorBoundary name='Lodging LEO Slide'>
						<LodgingSlide
							data={data as ListingType}
							rateLabel={rateLabel}
							numberOfDeals={numberOfDeals}
							{...sharedProps}
							{...sharedMapProps}
						/>
					</ErrorBoundary>
				);
			case 'restaurant':
				return (
					<ErrorBoundary name='Restaurant LEO Slide'>
						<RestaurantSlide
							data={data as ListingType}
							{...sharedProps}
							{...sharedMapProps}
							imageAspectRatio={[332, 234]}
						/>
					</ErrorBoundary>
				);
			case 'event':
				return (
					<ErrorBoundary name='Event LEO Slide'>
						<EventSlide
							data={data as EventType}
							buyTicketsLabel={buyTicketsLabel}
							ticketUpgradesUrl={ticketUpgradesUrl}
							ticketUpgradesLabel={ticketUpgradesLabel}
							{...sharedProps}
						/>
					</ErrorBoundary>
				);
			case 'tour':
				return (
					<ErrorBoundary name='Tour LEO Slide'>
						<TourSlide
							data={data as ListingType}
							{...sharedProps}
						/>
					</ErrorBoundary>
				);
			case 'attraction':
				return (
					<ErrorBoundary name='Attraction LEO Slide'>
						<AttractionSlide
							data={data as ListingType}
							{...sharedProps}
							{...sharedMapProps}
						/>
					</ErrorBoundary>
				);
			// case 'trail':
			// 	return (
			// 		<ErrorBoundary name='Trail LEO Slide'>
			// 			<TrailSlide
			// 				data={data as ListingType}
			// 				{...sharedProps}
			// 			/>
			// 		</ErrorBoundary>
			// 	);
			case 'offer':
				return (
					<ErrorBoundary name='Offer LEO Slide'>
						<OfferSlide
							data={data as OfferType}
							{...sharedProps}
						/>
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
