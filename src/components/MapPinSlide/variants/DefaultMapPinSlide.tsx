import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import MapPinSlideLayoutTemplate, {
	MapPinSlideLayoutTemplateProps,
} from './MapPinSlideLayoutTemplate';
import styles from '../MapPinSlide.module.css';

export type DefaultMapPinSlideProps = {
	defaultContent?: string;
} & MapPinSlideLayoutTemplateProps;
const DefaultMapPinSlide = forwardRef<HTMLDivElement, DefaultMapPinSlideProps>(
	function DefaultMapPinSlide(
		{
			data,
			heading = 2,
			defaultContent,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['map-pin-slide-default', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<MapPinSlideLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				{...otherProps}
				className={classes}
			>
				{defaultContent && (
					<p className={styles['meta-text']}>
						{defaultContent}
					</p>
				)}
			</MapPinSlideLayoutTemplate>
		);
	},
);

export default DefaultMapPinSlide;
