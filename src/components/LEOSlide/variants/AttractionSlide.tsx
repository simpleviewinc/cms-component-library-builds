import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideMapLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import Rating from '../../Rating';
import LEOSlideMapButton from './LEOSlideMapButton';
import styles from '../LEOSlide.module.css';

const AttractionSlide = forwardRef<
	HTMLDivElement,
	LEOSlideMapLayoutProps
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
	return (
		<LEOSlideLayout
			ref={ref}
			data={data}
			imageAspectRatio={imageAspectRatio}
			heading={heading}
			{...otherProps}
			className={classes}
		>
			{data.region && (
				<Text
					className={styles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{data.region.title}
				</Text>
			)}
			{data.rating && (
				<Rating
					className={styles.rating}
					rating={data.rating.rating}
					ratingLink={data.rating.link}
				/>
			)}
			{pageLayoutType === 'map' && onMapButtonClickHandler && (
				<LEOSlideMapButton
					slideId={data._id}
					onMapButtonClickHandler={onMapButtonClickHandler}
				/>
			)}
		</LEOSlideLayout>
	);
});

export default AttractionSlide;
