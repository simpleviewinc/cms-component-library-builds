import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import MapPinSlideLayoutTemplate, {
	MapPinSlideLayoutTemplateProps,
} from './MapPinSlideLayoutTemplate';
import LineClamp from '../../LineClamp';
import styles from '../MapPinSlide.module.css';

const RestaurantMapPinSlide = forwardRef<
	HTMLDivElement,
	MapPinSlideLayoutTemplateProps
>(function RestaurantMapPinSlide(
	{ data, heading, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'map-pin-slide-restaurant',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<MapPinSlideLayoutTemplate
			ref={ref}
			data={data}
			heading={heading}
			showRating
			className={classes}
			{...otherProps}
		>
			{!!data.primary_category && (
				<LineClamp maxLine={2}>
					<p className={styles['meta-text']}>
						{data.primary_category.subcatname}
					</p>
				</LineClamp>
			)}
		</MapPinSlideLayoutTemplate>
	);
});

export default RestaurantMapPinSlide;
