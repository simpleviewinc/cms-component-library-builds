import React, { forwardRef } from 'react';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import type { ListingCategoryMap } from '../../types/LEO/LEOSharedTypes';
import LodgingDetail from './variants/LodgingDetail';
import AttractionDetail from './variants/AttractionDetail';
import EventDetail from './variants/EventDetail';
import OfferDetail from './variants/OfferDetail';
import RestaurantDetail from './variants/RestaurantDetail';
import TourDetail from './variants/TourDetail';
import { getListingVariantType } from '../../utils/utils';
import ErrorBoundary from '../ErrorBoundary';
import type { ListingDetailType } from '../../types/LEO/detail/ListingDetailType';
import type { EventDetailType } from '../../types/LEO/detail/EventDetailType';
import type { OfferDetailType } from '../../types/LEO/detail/OfferDetailType';
import type { LEODetailLayoutProps } from './layout/LEODetailLayout/LEODetailLayout';
import type { CategoryMap } from '../../types/data-types';
import type { ImageType } from '../Image';
import type { LEOHeaderLayoutProps } from './layout/LEOHeaderLayout/LEOHeaderLayout';
import styles from './LEODetail.module.css';

export type LEODetailProps = {
	/**
	 * An object with category IDs grouped into macro-categories for listings data.
	 */
	listingsCategoryMap: ListingCategoryMap;
	/**
	 * An object with category IDs grouped into macro-categories for non-listings data.
	 */
	nonLEOListingCategoryMap?: CategoryMap;
} & SVComponentWithChildren &
	Omit<LEODetailLayoutProps, 'leoType'> &
	React.HTMLAttributes<HTMLElement>;

/**
 * The LEO Detail displays data in set LEO layouts with an image, relevant text and accordion.
 */
const LEODetail = forwardRef<HTMLDivElement, LEODetailProps>(
	function LEODetail(
		{
			data,
			listingsCategoryMap,
			nonLEOListingCategoryMap,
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
			isListing:
				(data as ListingDetailType).primaryCategory !==
				undefined,
			isEvent: (data as EventDetailType).recurrence !== undefined,
			isOffer: (data as OfferDetailType).venue !== undefined,
			listingsCategoryMap,
			primaryCategory: (data as ListingDetailType).primaryCategory
				?.catid,
		});

		const getSliderArray = (array: ImageType[]) => {
			const mappedArray = array.map((media) => ({
				_id: media.id,
				source: media.defaultSource.imageUrl,
				type: media.defaultSource.imageUrl
					? 'image'
					: ('video' as 'image' | 'video'),
				defaultImage: media.defaultSource.imageUrl,
				caption: media.caption,
				credit: media.credit,
			}));
			return mappedArray;
		};

		const sliderArray = data.media
			? getSliderArray(data.media)
			: undefined;
		let sliderMedia: LEOHeaderLayoutProps['sliderMedia'];
		if (sliderArray) {
			sliderMedia = {
				items: sliderArray,
				showDots: false,
				isOpen: true,
			};
		}

		const sharedProps = {
			className: classes,
			ref,
			listingsCategoryMap,
			sliderMedia,
			...otherProps,
		};

		const sharedListingProps = {
			nonLEOListingCategoryMap,
		};

		switch (dataType) {
			case 'lodging':
				return (
					<ErrorBoundary name='Lodging LEO Detail'>
						<LodgingDetail
							data={data as ListingDetailType}
							{...sharedProps}
							{...sharedListingProps}
						/>
					</ErrorBoundary>
				);
			case 'restaurant':
				return (
					<ErrorBoundary name='Restaurant LEO Detail'>
						<RestaurantDetail
							data={data as ListingDetailType}
							{...sharedProps}
							{...sharedListingProps}
						/>
					</ErrorBoundary>
				);
			case 'event':
				return (
					<ErrorBoundary name='Event LEO Detail'>
						<EventDetail
							data={data as EventDetailType}
							{...sharedProps}
						/>
					</ErrorBoundary>
				);
			case 'tour':
				return (
					<ErrorBoundary name='Tour LEO Detail'>
						<TourDetail
							data={data as ListingDetailType}
							{...sharedProps}
							{...sharedListingProps}
						/>
					</ErrorBoundary>
				);
			case 'attraction':
				return (
					<ErrorBoundary name='Attraction LEO Detail'>
						<AttractionDetail
							data={data as ListingDetailType}
							{...sharedProps}
							{...sharedListingProps}
						/>
					</ErrorBoundary>
				);
			case 'offer':
				return (
					<ErrorBoundary name='Offer LEO Detail'>
						<OfferDetail
							data={data as OfferDetailType}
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
