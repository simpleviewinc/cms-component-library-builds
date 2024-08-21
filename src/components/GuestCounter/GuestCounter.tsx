import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Counter from '../Counter';
import { Text } from '../Text';
import Button from '../Button';
import styles from './GuestCounter.module.css';
import IconButton from '../IconButton';
import { usePopover } from '../../hooks';

export type GuestCounterProps = {
	/**
	 * Maximum value of the counter
	 */
	max?: string;
	/**
	 * Initial value of the counter
	 */
	value?: string;
	/**
	 * Function to be called when the previous/next buttons are clicked.
	 */
	handleClick?: (target: string) => void;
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
	function GuestCounter(
		{
			max = '99',
			value = '0',
			handleClick,
			className = '',
			...args
		},
		ref,
	) {
		const [popover, trigger, id] = usePopover<
			HTMLElement,
			HTMLElement
		>({
			position: 'bottom',
			gap: 5,
			dismiss: 'auto',
			alignment: 'start',
		});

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
					<button {...trigger}>Hello</button>
					<div {...popover}>
						<div className={styles['guest-counter-header']}>
							<Text variant='textMd'>Guests</Text>
							<IconButton
								className={styles['close-button']}
								iconName='close'
								label='Close'
								variant='secondaryGray'
								popovertarget={id}
							/>
						</div>
						<Counter
							max={max}
							value={value}
							handleClick={handleClick}
						/>
						<Button
							className={styles['update-button']}
							label='Join'
							variant='secondaryGray'
							popovertarget={id}
						>
							Update
						</Button>
					</div>
				</article>
			</ErrorBoundary>
		);
	},
);

export default GuestCounter;
