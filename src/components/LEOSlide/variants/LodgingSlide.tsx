import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideMapLayoutProps,
} from '../layout/LEOSlideLayout';
import LEOSlideMapButton from './LEOSlideMapButton';
import AmenityLabel from '../../AmenityLabel';
import { Text } from '../../Text';
import Rating from '../../Rating';
import slideStyles from '../LEOSlide.module.css';
import { ListingType } from '../../../types/LEO/ListingType';
import styles from './LodgingSlide.module.css';

const LodgingSlide = forwardRef<
	HTMLDivElement,
	Omit<LEOSlideMapLayoutProps, 'leoType'>
>(function LodgingSlide(
	{
		data,
		heading,
		imageAspectRatio,
		pageLayoutType,
		onMapButtonClickHandler,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'leo-slide-lodging',
			'lodging',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const listingData = data as ListingType;
	return (
		<LEOSlideLayout
			ref={ref}
			data={listingData}
			leoType='lodging'
			imageAspectRatio={imageAspectRatio}
			heading={heading}
			{...otherProps}
			className={classes}
		>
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

			{listingData.tripadvisor &&
				listingData.tripadvisor.rating && (
					<Rating
						className={slideStyles.rating}
						rating={listingData.tripadvisor.rating}
						ratingLink={listingData.tripadvisor.taurl}
						tripadvisorRatingImageUrl={
							listingData.tripadvisor.ratingimage
						}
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
									// icon={amenity.icon ? amenity.icon : undefined}
								/>
							),
					)}
				</div>
			)}
		</LEOSlideLayout>
	);
});

export default LodgingSlide;
