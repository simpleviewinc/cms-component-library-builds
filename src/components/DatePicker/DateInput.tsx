import React, { forwardRef } from 'react';

import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './DateInput.module.css';

export type DateInputProps = {
	/**
	 * The size of the input
	 */
	size: 'sm' | 'lg';
	/**
	 * The value of the input
	 */
	date: Date;
	/**
	 * The function to set the date
	 */
	setDate: React.Dispatch<React.SetStateAction<Date>>;
} & SVComponent &
	React.InputHTMLAttributes<HTMLInputElement>;

/**
 * The date input component allows users to pick a date by typing in the input.
 */
const DateInput = forwardRef<HTMLInputElement, DateInputProps>(
	function DateInput(
		{
			id,
			date,
			label,
			name,
			setDate = (_date: Date) => {},
			size = 'sm',
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'date-input',
				size,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		if (process.env.NODE_ENV !== 'production') {
			if (!label) {
				// eslint-disable-next-line no-console
				console.error(
					'You must provide a `label` prop to the DateInput component.',
				);
			}
			if (!name) {
				// eslint-disable-next-line no-console
				console.error(
					'You must provide a `name` prop to the DateInput component.',
				);
			}
		}

		const NAME = name || `input-${Math.random()}`;
		const ID = id || NAME;

		const sanitizedArgs = { ...args };
		delete sanitizedArgs.type;

		return (
			<label htmlFor={ID}>
				<span className='sr-only'>{label}</span>
				<input
					id={ID}
					type='date'
					ref={ref}
					className={classes}
					value={date}
					onChange={(e) =>
						e.target?.valueAsDate
							? setDate(e.target.valueAsDate)
							: null
					}
					{...sanitizedArgs}
				/>
			</label>
		);
	},
);

export default DateInput;
