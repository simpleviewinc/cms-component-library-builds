import React, { forwardRef } from 'react';

import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './DateInput.module.css';

export type DateInputProps = {
	/**
	 * The id of the input
	 */
	id?: string;
	/**
	 * The name of the input
	 */
	name: string;
	/**
	 * The label of the input
	 */
	label: string;
	/**
	 * The size of the input
	 */
	size: 'sm' | 'lg';
	/**
	 * The value of the input in the format YYYY-MM-DD (ISO 8601)
	 */
	date?: string;
	/**
	 * The function to set the date
	 */
	setDate: React.Dispatch<React.SetStateAction<string>>;
} & SVComponent &
	Omit<
		React.InputHTMLAttributes<HTMLInputElement>,
		'type' | 'size' | 'id' | 'name' | 'label'
	>;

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
			setDate = (_date: string) => {},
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
		// @ts-expect-error `input.type` omitted from type definition
		delete sanitizedArgs.type;

		return (
			<label htmlFor={ID}>
				<span className='sr-only'>{label}</span>
				<input
					id={ID}
					type='date'
					ref={ref}
					className={classes}
					defaultValue={date}
					onChange={(e) => setDate(e.target.value)}
					{...sanitizedArgs}
				/>
			</label>
		);
	},
);

export default DateInput;
