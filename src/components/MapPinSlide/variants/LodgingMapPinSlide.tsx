import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import MapPinSlideLayoutTemplate, {
	MapPinSlideLayoutTemplateProps,
} from './MapPinSlideLayoutTemplate';
import LineClamp from '../../LineClamp';
import type { ListingType } from '../../../types/LEO/ListingType';
import type { ListingDetailType } from '../../../types/LEO/detail/ListingDetailType';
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
			(data as ListingType).booking_price_avg ? 'booking' : '',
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
			{!!(data as ListingType).booking_price_avg && (
				<p className={styles['meta-text-booking']}>
					<span className={styles['average-price']}>
						${(data as ListingType).booking_price_avg}
					</span>{' '}
					avg. rate
				</p>
			)}
			{(!!(data as ListingType).primary_category ||
				(data as ListingDetailType).primaryCategory) && (
				<LineClamp maxLine={2}>
					<p className={styles['meta-text']}>
						{(data as ListingType).primary_category
							?.subcatname ||
							(data as ListingDetailType).primaryCategory
								?.subcatname}
					</p>
				</LineClamp>
			)}
		</MapPinSlideLayoutTemplate>
	);
});

export default LodgingMapPinSlide;
