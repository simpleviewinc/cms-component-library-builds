import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import MapPinSlideLayoutTemplate, {
	MapPinSlideLayoutTemplateProps,
} from './MapPinSlideLayoutTemplate';
import LineClamp from '../../LineClamp';
import styles from '../MapPinSlide.module.css';

const LodgingMapPinSlide = forwardRef<
	HTMLDivElement,
	MapPinSlideLayoutTemplateProps
>(function LodgingMapPinSlide(
	{ data, heading, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'map-pin-slide-accommodation',
			data.booking && data.booking.booking_price_avg
				? 'booking'
				: '',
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
			{...otherProps}
			className={classes}
		>
			{data.booking && data.booking.booking_price_avg && (
				<p className={styles['meta-text-booking']}>
					<span className={styles['average-price']}>
						${data.booking.booking_price_avg}
					</span>{' '}
					avg. rate
				</p>
			)}
			{data.subcats && data.subcats[0] && (
				<LineClamp maxLine={2}>
					<p className={styles['meta-text']}>
						{data.subcats[0].title}
					</p>
				</LineClamp>
			)}
		</MapPinSlideLayoutTemplate>
	);
});

export default LodgingMapPinSlide;
