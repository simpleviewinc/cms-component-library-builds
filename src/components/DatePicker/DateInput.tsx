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
	 * An ISO string representing the date (e.g. 2022-01-01T00:00:00.000Z)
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
			date = new Date().toISOString(),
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
			// eslint-disable-next-line no-restricted-globals
			if (Number.isNaN(new Date(date).getTime())) {
				// eslint-disable-next-line no-console
				console.error('You must provide a valid date string.');
			}
		}

		const [dateValue, setDateValue] = React.useState(
			date.split('T')[0],
		);
		const NAME = name || `input-${Math.random()}`;
		const ID = id || NAME;

		const sanitizedArgs = { ...args };
		// @ts-expect-error `input.type` omitted from type definition
		delete sanitizedArgs.type;

		// We never change the time, get it once and keep it
		const time = React.useCallback(() => {
			return date?.split('T')[1];
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, []);

		React.useEffect(() => {
			const newDate = `${dateValue}T${time()}`;
			try {
				const d = new Date(newDate);
				if (
					d instanceof Date &&
					!Number.isNaN(d.getTime()) &&
					d.toISOString() === newDate
				) {
					setDate(newDate);
				}
			} catch (_e) {}
		}, [dateValue, time, setDate]);

		return (
			<label htmlFor={ID}>
				<span className='sr-only'>{label}</span>
				<input
					id={ID}
					type='date'
					ref={ref}
					className={classes}
					defaultValue={dateValue}
					onChange={(e) => setDateValue(e.target.value)}
					{...sanitizedArgs}
				/>
			</label>
		);
	},
);

export default DateInput;
