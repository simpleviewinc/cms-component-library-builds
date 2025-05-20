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
		onMapButtonClickCallback,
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
	const category = (() => {
		if (listingData.primary_category)
			return listingData.primary_category;
		if (listingData.categories?.length)
			return (
				listingData.categories.find((cat) => cat.primary) ||
				listingData.categories[0]
			);
		return null;
	})();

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
			{!!category && (
				<Text
					className={`${styles['meta-text']} ${styles.cat}`}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{category.subcatname}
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
						onMapButtonClickCallback={
							onMapButtonClickCallback
						}
					/>
				)}
		</LEOSlideLayout>
	);
});

export default AttractionSlide;
