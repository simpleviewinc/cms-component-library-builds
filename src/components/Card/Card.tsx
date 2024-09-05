import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import LodgingCard from './variants/LodgingCard';
import AttractionCard from './variants/AttractionCard';
import BlogCard from './variants/BlogCard';
import EventCard from './variants/EventCard';
import MediaGalleryCard from './variants/MediaGalleryCard';
import NavItemCard from './variants/NavItemCard';
import OfferCard from './variants/OfferCard';
import RestaurantCard from './variants/RestaurantCard';
import DefaultCard from './variants/DefaultCard';
import TourCard from './variants/TourCard';
import TrailCard from './variants/TrailCard';
import { getVariantType } from '../../utils/utils';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Card.module.css';

export type CardProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: DataTypes.CategoryMap;
	/**
	 * Determines the heading tag in the card's content section.
	 */
	heading?: HeadingType;
	/**
	 * The title to display in the photo credit sticker. The photoCredit will not show if no string is passed.
	 */
	photoCredit?: string;
	/**
	 * Option to show or hide the camera icon when using the photoCredit.
	 */
	hidePhotoCreditIcon?: boolean;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

/**
 * The Card component displays data as an image followed by text content. If a link is passed in, the entire card is clickable. If a video is passed in, clicking the video play button will make a video player appear in a lightbox.
 */
const Card = forwardRef<HTMLElement, CardProps>(function Card(
	{
		data,
		listingsCategoryMap,
		heading = 2,
		photoCredit = undefined,
		hidePhotoCreditIcon = true,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: ['card', 'slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const dataType = getVariantType({
		type: data.type,
		listingsCategoryMap,
		primaryCategory: data.primary_cat,
	});

	switch (dataType) {
		case 'accommodation':
			return (
				<ErrorBoundary name='Lodging Card'>
					<LodgingCard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'restaurant':
			return (
				<ErrorBoundary name='Restaurant Card'>
					<RestaurantCard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'attraction':
			return (
				<ErrorBoundary name='Attraction Card'>
					<AttractionCard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'tour':
			return (
				<ErrorBoundary name='Tour Card'>
					<TourCard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'trail':
			return (
				<ErrorBoundary name='Trail Card'>
					<TrailCard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'event':
			return (
				<ErrorBoundary name='Event Card'>
					<EventCard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'blog':
			return (
				<ErrorBoundary name='Blog Card'>
					<BlogCard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'offer':
			return (
				<ErrorBoundary name='Offer Card'>
					<OfferCard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'mediagallery':
			return (
				<ErrorBoundary name='Media Gallery Card'>
					<MediaGalleryCard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'navItem':
			return (
				<ErrorBoundary name='Nav Item Card'>
					<NavItemCard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		default:
			return (
				<ErrorBoundary name='Default Card'>
					<DefaultCard
						data={data}
						photoCredit={photoCredit}
						hidePhotoCreditIcon={hidePhotoCreditIcon}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
	}
});

export default Card;
