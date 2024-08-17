import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import LodgingPostcard from './variants/LodgingPostcard';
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
import ErrorBoundary from '../ErrorBoundary';
import { GenerateSourcesProps } from '../../hooks';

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
	assetFormat: Omit<GenerateSourcesProps, 'asset'>;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const Postcard = forwardRef<HTMLElement, PostcardProps>(
	function Postcard(
		{
			data,
			listingsCategoryMap,
			heading = 2,
			className = '',
			assetFormat,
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
					<ErrorBoundary name='Lodging Postcard'>
						<LodgingPostcard
							data={data}
							heading={heading}
							assetFormat={assetFormat}
							className={classes}
							ref={ref}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
			case 'restaurant':
				return (
					<ErrorBoundary name='Restaurant Postcard'>
						<RestaurantPostcard
							data={data}
							heading={heading}
							assetFormat={assetFormat}
							className={classes}
							ref={ref}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
			case 'attraction':
				return (
					<ErrorBoundary name='Attraction Postcard'>
						<AttractionPostcard
							data={data}
							heading={heading}
							assetFormat={assetFormat}
							className={classes}
							ref={ref}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
			case 'tour':
				return (
					<ErrorBoundary name='Tour Postcard'>
						<TourPostcard
							data={data}
							heading={heading}
							assetFormat={assetFormat}
							className={classes}
							ref={ref}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
			case 'trail':
				return (
					<ErrorBoundary name='Trail Postcard'>
						<TrailPostcard
							data={data}
							heading={heading}
							assetFormat={assetFormat}
							className={classes}
							ref={ref}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
			case 'event':
				return (
					<ErrorBoundary name='Event Postcard'>
						<EventPostcard
							data={data}
							heading={heading}
							assetFormat={assetFormat}
							className={classes}
							ref={ref}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
			case 'blog':
				return (
					<ErrorBoundary name='Blog Postcard'>
						<BlogPostcard
							data={data}
							heading={heading}
							assetFormat={assetFormat}
							className={classes}
							ref={ref}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
			case 'offer':
				return (
					<ErrorBoundary name='Offer Postcard'>
						<OfferPostcard
							data={data}
							heading={heading}
							assetFormat={assetFormat}
							className={classes}
							ref={ref}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
			case 'mediagallery':
				return (
					<ErrorBoundary name='Media Gallery Postcard'>
						<MediaGalleryPostcard
							data={data}
							heading={heading}
							assetFormat={assetFormat}
							className={classes}
							ref={ref}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
			case 'navItem':
				return (
					<ErrorBoundary name='Nav Item Postcard'>
						<NavItemPostcard
							data={data}
							heading={heading}
							assetFormat={assetFormat}
							className={classes}
							ref={ref}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
			default:
				return (
					<ErrorBoundary name='Slide Postcard'>
						<SlidePostcard
							data={data}
							heading={heading}
							assetFormat={assetFormat}
							className={classes}
							ref={ref}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
		}
	},
);

export default Postcard;
