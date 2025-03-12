import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideMapLayoutProps,
} from '../layout/LEOSlideLayout';
import LEOSlideMapButton from './LEOSlideMapButton';
import AmenityLabel from '../../AmenityLabel';
import { Text } from '../../Text';
import Rating from '../../Rating';
import PriceScale from '../../PriceScale';
import slideStyles from '../LEOSlide.module.css';
import { ListingType } from '../../../types/LEO/ListingType';
import styles from './RestaurantSlide.module.css';

const RestaurantSlide = forwardRef<
	HTMLDivElement,
	Omit<LEOSlideMapLayoutProps, 'leoType'>
>(function RestaurantSlide(
	{
		data,
		heading,
		imageAspectRatio,
		pageLayoutType,
		onMapButtonClickHandler,
		onMapButtonClickCallback,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'leo-slide-restaurant',
			'restaurant',
			...className.trim().split(' '),
		],
		cssModules: [styles, slideStyles],
	});
	const listingData = data as ListingType;

	return (
		<LEOSlideLayout
			ref={ref}
			data={listingData}
			leoType='restaurant'
			imageAspectRatio={imageAspectRatio}
			heading={heading}
			{...otherProps}
			className={classes}
		>
			{listingData.primary_category && (
				<Text
					className={slideStyles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{listingData.primary_category.subcatname}
				</Text>
			)}
			{listingData.region && (
				<Text
					className={slideStyles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{listingData.region}
				</Text>
			)}
			{listingData.tripadvisor &&
				listingData.tripadvisor.rating && (
					<Rating
						className={slideStyles.rating}
						rating={listingData.tripadvisor.rating}
						ratingLink={listingData.tripadvisor.taurl}
						tripAdvisorRatingImageUrl={
							listingData.tripadvisor.ratingimage
						}
					/>
				)}
			{!!listingData.custom?.price !== undefined && (
				<PriceScale
					level={listingData.custom?.price.value}
					variant='textSm'
					weight='medium'
				/>
			)}
			{listingData.recid &&
				pageLayoutType === 'map' &&
				onMapButtonClickHandler && (
					<LEOSlideMapButton
						slideId={`${listingData.recid}`}
						onMapButtonClickHandler={
							onMapButtonClickHandler
						}
						onMapButtonClickCallback={
							onMapButtonClickCallback
						}
					/>
				)}
			{listingData.amenities && (
				<div className={styles.amenities}>
					{listingData.amenities.slice(0, 3).map(
						(amenity) =>
							amenity.label && (
								<AmenityLabel
									aria-hidden='false'
									key={amenity.fieldid}
									title={amenity.label}
									// icon={
									// 	amenity.icon
									// 		? amenity.icon
									// 		: undefined
									// }
								/>
							),
					)}
				</div>
			)}
		</LEOSlideLayout>
	);
});

export default RestaurantSlide;
