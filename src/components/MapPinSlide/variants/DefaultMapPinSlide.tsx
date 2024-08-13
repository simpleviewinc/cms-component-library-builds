import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import MapPinSlideLayoutTemplate, {
	MapPinSlideLayoutTemplateProps,
} from './MapPinSlideLayoutTemplate';
import LineClamp from '../../LineClamp';
import styles from '../MapPinSlide.module.css';

export type DefaultMapPinSlideProps = {
	defaultContent?: string;
} & MapPinSlideLayoutTemplateProps;
const DefaultMapPinSlide = forwardRef<
	HTMLDivElement,
	DefaultMapPinSlideProps
>(function DefaultMapPinSlide(
	{
		data,
		heading = 2,
		defaultContent,
		className = '',
		showRating = false,
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'map-pin-slide-default',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<MapPinSlideLayoutTemplate
			ref={ref}
			className={classes}
			data={data}
			heading={heading}
			showRating={showRating}
			{...otherProps}
		>
			{!!defaultContent && (
				<LineClamp maxLine={2}>
					<p className={styles['meta-text']}>
						{defaultContent}
					</p>
				</LineClamp>
			)}
		</MapPinSlideLayoutTemplate>
	);
});

export default DefaultMapPinSlide;
