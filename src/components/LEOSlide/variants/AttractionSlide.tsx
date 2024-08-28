import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideMapLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import Rating from '../../Rating';
import LEOSlideMapButton from './LEOSlideMapButton';
import { ListingType } from '../../../types/LEO/ListingType';
import styles from '../LEOSlide.module.css';

const AttractionSlide = forwardRef<
	HTMLDivElement,
	Omit<LEOSlideMapLayoutProps, 'leoType'>
>(function AttractionSlide(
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
			'leo-slide-attraction',
			'attraction',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const listingData = data as ListingType;

	return (
		<LEOSlideLayout
			ref={ref}
			data={listingData}
			imageAspectRatio={imageAspectRatio}
			heading={heading}
			leoType='attraction'
			{...otherProps}
			className={classes}
		>
			{listingData.region && (
				<Text
					className={styles['meta-text']}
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
						className={styles.rating}
						rating={listingData.tripadvisor.rating}
						ratingLink={listingData.tripadvisor.taurl}
						tripAdvisorRatingImageUrl={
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
		</LEOSlideLayout>
	);
});

export default AttractionSlide;
