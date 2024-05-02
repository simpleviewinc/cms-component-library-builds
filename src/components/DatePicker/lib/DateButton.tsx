import React, { forwardRef } from 'react';

import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import styles from './DateButton.module.css';

export type DateButtonProps = {
	/**
	 * Size of the button
	 */
	size?: 'sm' | 'lg';
	/**
	 * The day of the month
	 */
	dayOfMonth: string | number;
	/**
	 * Whether the button is selected/focused
	 */
	active?: boolean;
	/**
	 * Whether the button is in the selected range
	 */
	selected?: boolean;
	/**
	 * Position of the button in the range, controls whether the sides are highlighted
	 */
	rangePosition?:
		| 'leading-edge'
		| 'trailing-edge'
		| 'middle'
		| 'disabled';
} & SVComponent &
	React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * DateButton provides a button for date selection in a calendar.
 */
const DateButton = forwardRef<HTMLButtonElement, DateButtonProps>(
	function DateButton(
		{
			dayOfMonth,
			size = 'sm',
			active = false,
			selected = false,
			rangePosition = 'middle',
			className = '',
			...args
		},
		ref,
	) {
		const classesArr = ['date-button', size];

		if (active) {
			classesArr.push('active');
		}

		if (selected) {
			classesArr.push('selected');
			classesArr.push(`position-${rangePosition}`);
		}

		const classes = getClasses({
			classes: [...classesArr, ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<button
				ref={ref}
				className={classes}
				{...args}
			>
				{dayOfMonth}
			</button>
		);
	},
);

export default DateButton;
