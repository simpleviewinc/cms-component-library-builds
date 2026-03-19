import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { WeatherAPIResponseDay } from '../../types/weather';
import { LinkAsset, WrapLink } from '../Link';
import styles from './Weather.module.css';

export type WeatherProps = {
	/**
	 * An optional link to an external website.
	 */
	link?: LinkAsset;
	/**
	 * Weather data from the API (`data.current`)
	 */
	currentWeather?: WeatherAPIResponseDay;
} & SVComponentWithRef;

/**
 * The Weather component displays weather information and optionally links to an external website.
 */
const Weather = ({
	link,
	currentWeather,
	className = '',
	ref,
	...args
}: WeatherProps) => {
	const classes = getClasses({
		classes: ['weather', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	if (!currentWeather) {
		if (
			typeof process !== 'undefined' &&
			process?.env?.NODE_ENV !== 'production'
		) {
			/* eslint-disable-next-line no-console */
			console.error('Weather: No weather data provided');
		}
		return null;
	}

	return (
		<ErrorBoundary fallback={<div />}>
			<div
				ref={ref}
				className={classes}
				{...args}
			>
				<WrapLink
					className={styles.inner}
					link={link}
				>
					<img
						className={styles.icon}
						src={currentWeather?.icon}
						alt=''
						aria-hidden='true'
					/>
					<span className={styles.text}>
						<span className='sr-only'>
							Weather, currently{' '}
						</span>
						{currentWeather?.temp}°
						<span className='sr-only'>
							, {currentWeather?.condition?.text}
						</span>
					</span>
				</WrapLink>
			</div>
		</ErrorBoundary>
	);
};
export default Weather;
