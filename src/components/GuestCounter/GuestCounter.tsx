import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Counter from '../Counter';
import { Text } from '../Text';
import Button from '../Button';
import styles from './GuestCounter.module.css';
import IconButton from '../IconButton';

export type GuestCounterProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The GuestCounter component is a simple counter component that displays a number and allows the user to increment or decrement the number.
 */
const GuestCounter = forwardRef<HTMLDivElement, GuestCounterProps>(
	function GuestCounter({ className = '', ...args }, ref) {
		const classes = getClasses({
			classes: ['guest-counter', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='GuestCounter'>
				<article
					ref={ref}
					className={classes}
					{...args}
				>
					<div className={styles['guest-counter-header']}>
						<Text variant='textMd'>Guests</Text>
						<IconButton
							className={styles['close-button']}
							iconName='close'
							label='Close'
							variant='secondaryGray'
						/>
					</div>
					<Counter />
					<Button
						className={styles['update-button']}
						label='Join'
						variant='secondaryGray'
					>
						Update
					</Button>
				</article>
			</ErrorBoundary>
		);
	},
);

export default GuestCounter;
