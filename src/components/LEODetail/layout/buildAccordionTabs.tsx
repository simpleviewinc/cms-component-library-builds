import React from 'react';
import type { ListingDetailType } from '../../../types/LEO/detail/ListingDetailType';
import type { EventType } from '../../../types/LEO/EventType';
import type { OfferType } from '../../../types/LEO/OfferType';
import type { CategoryMap } from '../../../types/data-types';
import type { ListingCategoryMap } from '../../../types/LEO/LEOSharedTypes';
import Amenities from './Amenities';
import Map, { MapProviders } from '../../Map';
import Postcard from '../../Postcard';
import styles from '../LEODetail.module.css';

const buildAccordionTabs = (
	listingData: ListingDetailType,
	listingsCategoryMap: ListingCategoryMap,
	nonLEOListingCategoryMap?: CategoryMap, // this should be able to be removed once the slide types are updated to have one consolidated map and data type
) => {
	const accordionTabEls = [];
	if (listingData.description !== undefined) {
		accordionTabEls.push({
			id: 'overview',
			label: 'Overview',
			children: (
				<span
					data-inner-html
					// eslint-disable-next-line react/no-danger
					dangerouslySetInnerHTML={{
						__html: listingData.description,
					}}
				/>
			),
		});
	}
	if (listingData.longitude && listingData.latitude) {
		accordionTabEls.push({
			id: 'map',
			label: 'Map',
			className: styles['map-tab'],
			children: (
				<Map
					provider={MapProviders.google}
					pois={[{ poi: listingData }]}
					zoom={15}
					centerPoint={
						listingData.latitude && listingData.longitude
							? {
									lat: listingData.latitude,
									long: listingData.longitude,
							  }
							: undefined
					}
					listingsCategoryMap={listingsCategoryMap}
					height='400px'
				/>
			),
		});
	}
	if (listingData.amenityTree) {
		accordionTabEls.push({
			id: 'amenities',
			label: 'Amenities',
			children: <Amenities amenities={listingData.amenityTree} />,
		});
	}
	if (listingData.meetingFacilities) {
		accordionTabEls.push({
			id: 'meetingfacility',
			label: 'Meeting Facilities',
			children: (
				<Amenities amenities={listingData.meetingFacilities} />
			),
		});
	}
	if (listingData.similar && nonLEOListingCategoryMap) {
		listingData.similar.forEach((relatedEventsOrOffers) => {
			const eventsOrOffers = relatedEventsOrOffers.data.map(
				(datum) => {
					if (
						(datum as EventType) &&
						(datum as EventType).recid &&
						(datum as EventType).media?.[0] &&
						(datum as EventType).media?.[0].mediaurl
					) {
						return (
							<Postcard
								key={datum.recid}
								data={{
									_id: String(datum.recid),
									recid: Number(datum.recid),
									type: 'event',
									title: datum.title,
									link: datum.url
										? { url: datum.url }
										: undefined,
									asset: {
										_id: (datum as EventType)
											.media?.[0]
											.mediaurl as string,
										type:
											((datum as EventType)
												.media?.[0]
												.mediatype as
												| 'image'
												| 'video') || 'image',
										thumbnail: (datum as EventType)
											.media?.[0]
											.mediaurl as string,
									},
									nextDate: (datum as EventType)
										.nextDate,
									startDate: (datum as EventType)
										.startDate,
									endDate: (datum as EventType)
										.enddate,
									venue: {
										id: Number(
											(datum as EventType).listing
												?._id,
										),
										title: (datum as EventType)
											.listing?.title as string,
										url: (datum as EventType)
											.listing?.url,
									},
									cat: {
										id: (datum as EventType)
											.primarycatid as number,
										title: (datum as EventType)
											.categories?.[0]
											.catName as string,
									},
									hasTripBuilder: true,
								}}
								listingsCategoryMap={
									nonLEOListingCategoryMap
								}
							/>
						);
					}
					if (
						(datum as OfferType) &&
						(datum as OfferType).mediaid &&
						(datum as OfferType).mediaurl !== undefined
					) {
						return (
							<Postcard
								key={(datum as OfferType).recid}
								data={{
									_id: String(
										(datum as OfferType).mediaid,
									),
									recid: Number(datum.recid),
									type: 'offer',
									title: datum.title,
									link: datum.url
										? { url: datum.url }
										: undefined,
									startDate: (datum as OfferType)
										.redeemstart,
									endDate: (datum as OfferType)
										.redeemend,
									asset: {
										_id: String(
											(datum as OfferType)
												.mediaid,
										),
										type:
											((datum as OfferType)
												.mediatype as
												| 'image'
												| 'video') || 'image',
										thumbnail: (datum as OfferType)
											.mediaurl as string,
									},
									listings: [
										{
											id: Number(
												(datum as OfferType)
													.listings?.[0]?._id,
											),
											title: (datum as OfferType)
												.listings?.[0]
												?.title as string,
											url: (datum as OfferType)
												.listings?.[0]?.url,
										},
									],
									hasTripBuilder: true,
								}}
								listingsCategoryMap={
									nonLEOListingCategoryMap
								}
							/>
						);
					}
					return null;
				},
			);
			if (eventsOrOffers.length > 0) {
				accordionTabEls.push({
					id: relatedEventsOrOffers.title,
					label: relatedEventsOrOffers.title,
					children: (
						<div className={styles['events-offers']}>
							{eventsOrOffers}
						</div>
					),
				});
			}
		});
	}

	return accordionTabEls;
};

export default buildAccordionTabs;
