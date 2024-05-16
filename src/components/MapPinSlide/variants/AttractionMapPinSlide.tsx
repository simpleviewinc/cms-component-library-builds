import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import MapPinSlideLayoutTemplate, {
	MapPinSlideLayoutTemplateProps,
} from './MapPinSlideLayoutTemplate';
import LineClamp from '../../LineClamp';
import styles from '../MapPinSlide.module.css';

const AttractionMapPinSlide = forwardRef<
	HTMLDivElement,
	MapPinSlideLayoutTemplateProps
>(function AttractionSlide(
	{ data, heading, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'map-pin-slide-attraction',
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
			{!!data.region && (
				<LineClamp maxLine={2}>
					<p className={styles['meta-text']}>
						{data.region.title}
					</p>
				</LineClamp>
			)}
		</MapPinSlideLayoutTemplate>
	);
});

export default AttractionMapPinSlide;
