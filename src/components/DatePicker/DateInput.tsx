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
	date?: string | undefined;
	/**
	 * The function to set the date
	 */
	setDate: React.Dispatch<React.SetStateAction<string | undefined>>;
	/**
	 * The default time portion of the ISO 8601 date string. Overrides the time portion of all dates
	 */
	defaultTime?: string;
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
			setDate = (_date: string | undefined) => {},
			defaultTime,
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

		const [dateValue, setDateValue] = React.useState<
			string | undefined
		>(date?.split('T')?.[0]);
		const NAME = name || `input-${Math.random()}`;
		const ID = id || NAME;

		const sanitizedArgs = { ...args };
		// @ts-expect-error `input.type` omitted from type definition
		delete sanitizedArgs.type;

		// We never change the time, get it once and keep it.
		// We are using UTC internally for consistency, then
		// convert back to local time before displaying.
		const time = React.useCallback(() => {
			if (defaultTime) {
				try {
					// eslint-disable-next-line no-new
					new Date(
						`${
							new Date().toISOString().split('T')[0]
						}T${defaultTime}`,
					).toISOString();
					return defaultTime;
				} catch (_e) {
					if (
						typeof process !== 'undefined' &&
						process.env?.NODE_ENV !== 'production'
					) {
						// eslint-disable-next-line no-console
						console.warn(
							`DatePicker: Calendar: Invalid defaultTime: ${defaultTime}`,
						);
					}
				}
			}
			return (
				date?.split('T')?.[1] ||
				new Date().toISOString().split('T')[1]
			);
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, [defaultTime]);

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
			} catch (_e) {
				setDate(undefined);
			}
		}, [dateValue, time, setDate]);

		React.useEffect(() => {
			if (date && dateValue !== date?.split('T')?.[0]) {
				setDateValue(date?.split('T')?.[0]);
			}
		}, [date, dateValue, setDateValue]);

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
