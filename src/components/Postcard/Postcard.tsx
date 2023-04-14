import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import AccommodationPostcard from './variants/AccommodationPostcard';
import AttractionPostcard from './variants/AttractionPostcard';
import BlogPostcard from './variants/BlogPostcard';
import EventPostcard from './variants/EventPostcard';
import MediaGalleryPostcard from './variants/MediaGalleryPostcard';
import NavItemPostcard from './variants/NavItemPostcard';
import OfferPostcard from './variants/OfferPostcard';
import RestaurantPostcard from './variants/RestaurantPostcard';
import SlidePostcard from './variants/SlidePostcard';
import TourPostcard from './variants/TourPostcard';
import TrailPostcard from './variants/TrailPostcard';
import { getVariantType } from '../../utils/utils';
import styles from './Postcard.module.css';

export type PostcardProps = {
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
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const Postcard = forwardRef<HTMLElement, PostcardProps>(
	function Postcard(
		{
			data,
			listingsCategoryMap,
			heading = 2,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'postcard',
				'slide',
				...className.trim().split(' '),
			],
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
					<AccommodationPostcard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				);
			case 'restaurant':
				return (
					<RestaurantPostcard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				);
			case 'attraction':
				return (
					<AttractionPostcard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				);
			case 'tour':
				return (
					<TourPostcard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				);
			case 'trail':
				return (
					<TrailPostcard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				);
			case 'event':
				return (
					<EventPostcard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				);
			case 'blog':
				return (
					<BlogPostcard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				);
			case 'offer':
				return (
					<OfferPostcard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				);
			case 'mediagallery':
				return (
					<MediaGalleryPostcard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				);
			case 'navItem':
				return (
					<NavItemPostcard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				);
			default:
				return (
					<SlidePostcard
						data={data}
						heading={heading}
						className={classes}
						ref={ref}
						{...otherProps}
					/>
				);
		}
	},
);

export default Postcard;
