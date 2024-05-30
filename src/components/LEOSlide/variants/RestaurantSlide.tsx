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
import styles from './RestaurantSlide.module.css';

const RestaurantSlide = forwardRef<
	HTMLDivElement,
	LEOSlideMapLayoutProps
>(function RestaurantSlide(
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
			'leo-slide-restaurant',
			'restaurant',
			...className.trim().split(' '),
		],
		cssModules: [styles, slideStyles],
	});
	return (
		<LEOSlideLayout
			ref={ref}
			data={data}
			imageAspectRatio={imageAspectRatio}
			heading={heading}
			{...otherProps}
			className={classes}
		>
			{data.subcats && (
				<Text
					className={slideStyles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{data.subcats[0].title}
				</Text>
			)}
			{data.region && (
				<Text
					className={slideStyles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{data.region.title}
				</Text>
			)}
			{data.rating && (
				<Rating
					className={slideStyles.rating}
					rating={data.rating.rating}
					ratingLink={data.rating.link}
				/>
			)}
			{data.price && (
				<PriceScale
					level={data.price.value}
					variant='textSm'
					weight='medium'
				/>
			)}
			{pageLayoutType === 'map' && onMapButtonClickHandler && (
				<LEOSlideMapButton
					slideId={data._id}
					onMapButtonClickHandler={onMapButtonClickHandler}
				/>
			)}
			{data.amenities && (
				<div className={styles.amenities}>
					{data.amenities.slice(0, 3).map(
						(amenity) =>
							amenity.label && (
								<AmenityLabel
									aria-hidden="false"
									key={amenity.fieldid}
									title={amenity.label}
									icon={amenity.icon}
								/>
							),
					)}
				</div>
			)}
		</LEOSlideLayout>
	);
});

export default RestaurantSlide;
