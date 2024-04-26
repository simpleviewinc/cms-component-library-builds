import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Weather.module.css';

export type WeatherProps = {
	/**
	 * An optional link to an external website.
	 */
	url?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Weather component displays weather information and optionally links to an external website.
 */
const Weather = forwardRef<HTMLDivElement, WeatherProps>(
	function Weather({ className = '', ...args }, ref) {
		const classes = getClasses({
			classes: ['weather', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Weather'>
				<div
					ref={ref}
					className={classes}
					{...args}
				/>
			</ErrorBoundary>
		);
	},
);

export default Weather;
