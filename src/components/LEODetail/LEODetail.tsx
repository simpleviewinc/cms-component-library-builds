import React, { forwardRef } from 'react';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { ListingCategoryMap } from '../../types/LEO/LEOSharedTypes';
import LodgingDetail from './variants/LodgingDetail';
import AttractionDetail from './variants/AttractionDetail';
import EventDetail from './variants/EventDetail';
import OfferDetail from './variants/OfferDetail';
import RestaurantDetail from './variants/RestaurantDetail';
import TourDetail from './variants/TourDetail';
import { getListingVariantType } from '../../utils/utils';
import ErrorBoundary from '../ErrorBoundary';
import type { ListingType } from '../../types/LEO/ListingType';
import type { EventType } from '../../types/LEO/EventType';
import type { OfferType } from '../../types/LEO/OfferType';
import type { LEODetailLayoutProps } from './layout/LEODetailLayout/LEODetailLayout';
import styles from './LEODetail.module.css';

export type LEODetailProps = {
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: ListingCategoryMap;

} & SVComponentWithChildren &
	Omit<LEODetailLayoutProps, 'leoType'> &
	React.HTMLAttributes<HTMLElement>;

/**
 * The LEO Detail displays data for LEO layouts with an image with a text
 */
const LEODetail = forwardRef<HTMLDivElement, LEODetailProps>(
	function LEODetail(
		{
			data,
			listingsCategoryMap,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'leo-detail',
				'detail',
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
			className: classes,
			ref,
			...otherProps,
		};

		switch (dataType) {
			case 'lodging':
				return (
					<ErrorBoundary name='Lodging LEO Detail'>
						<LodgingDetail
							data={data as ListingType}
							{...sharedProps}
						/>
					</ErrorBoundary>
				);
			case 'restaurant':
				return (
					<ErrorBoundary name='Restaurant LEO Detail'>
						<RestaurantDetail
							data={data as ListingType}
							{...sharedProps}
						/>
					</ErrorBoundary>
				);
			case 'event':
				return (
					<ErrorBoundary name='Event LEO Detail'>
						<EventDetail
							data={data as EventType}
							{...sharedProps}
						/>
					</ErrorBoundary>
				);
			case 'tour':
				return (
					<ErrorBoundary name='Tour LEO Detail'>
						<TourDetail
							data={data as ListingType}
							{...sharedProps}
						/>
					</ErrorBoundary>
				);
			case 'attraction':
				return (
					<ErrorBoundary name='Attraction LEO Detail'>
						<AttractionDetail
							data={data as ListingType}
							{...sharedProps}
						/>
					</ErrorBoundary>
				);
			case 'offer':
				return (
					<ErrorBoundary name='Offer LEO Detail'>
						<OfferDetail
							data={data as OfferType}
							{...sharedProps}
						/>
					</ErrorBoundary>
				);
			default:
				return <ErrorBoundary name='LEO Detail' />;
		}
	},
);

export default LEODetail;
