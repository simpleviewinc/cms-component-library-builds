import React, { forwardRef, useEffect, useState } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import TextInput from '../TextInput';
import Button from '../Button';
import styles from './Counter.module.css';

export type CounterProps = {
	/**
	 * Minimum value of the counter
	 */
	minValue?: number;
	/**
	 * Maximum value of the counter
	 */
	maxValue?: number;
	/**
	 * Initial value of the counter
	 */
	value?: number;
	/**
	 * Function to be called when the previous/next buttons are clicked or the input value is changed.
	 */
	onValueChange?: (target: number) => void;
	/**
	 * Allows the values to use decimals in the counter.
	 */
	allowDecimals?: boolean;
	/**
	 * React state setter for the value
	 */
	setValue?: React.Dispatch<
		React.SetStateAction<number>
	>;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * A component that displays a counter.
 */
const Counter = forwardRef<HTMLDivElement, CounterProps>(
	function Counter(
		{
			minValue: minProp = 0,
			maxValue: maxProp = 99,
			value: valueProp = 1,
			onValueChange,
			setValue,
			allowDecimals = false,
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['counter', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		let max = maxProp;
		let value = valueProp;
		let min = minProp;

		if (allowDecimals !== true) {
			if (maxProp % 1 !== 0) {
				const wholeValue = Math.round(maxProp);
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Max number must not include decimals. ${maxProp} will be rounded to ${wholeValue}`,
					);
				}
				max = wholeValue;
			}

			if (minProp % 1 !== 0) {
				const wholeValue = Math.round(minProp);
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Min number must not include decimals. ${minProp} will be rounded to ${wholeValue}`,
					);
				}
				min = wholeValue;
			}

			if (+valueProp % 1 !== 0) {
				const wholeValue = Math.round(+valueProp);
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Number must not include decimals. ${valueProp} will be rounded to ${wholeValue}`,
					);
				}
				value = wholeValue;
			}
		}

		if (maxProp) {
			if (typeof maxProp !== 'number') {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Invalid number: ${maxProp}. max prop must be a number`,
					);
				}
				max = 99;
			}
			if (maxProp < minProp) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Invalid number: ${maxProp}. Max prop must be more than ${minProp}.`,
					);
				}
				max = min + 1;
			}
		}

		if (minProp) {
			if (typeof minProp !== 'number') {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Invalid number: ${minProp}. Max must be a number`,
					);
				}
				min = 0;
			}
			if (minProp < 0) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Invalid number: ${minProp}. Min must be at least 0`,
					);
				}
				min = 0;
			}
		}

		if (valueProp) {
			if (
				typeof valueProp !== 'number' &&
				Number.isNaN(+valueProp)
			) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Invalid number: ${valueProp}. value prop must be a number`,
					);
				}
				value = min;
			}
			if (+valueProp < minProp) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Invalid number: ${valueProp}. value prop must be more than 0`,
					);
				}
				value = min;
			} else if (+valueProp > maxProp) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Invalid number: ${valueProp}. value prop must be less than max prop:${maxProp}`,
					);
				}
				value = max;
			}
		}

		const [valueState, setValueState] = useState<number | string>(
			value,
		);
		const [maxState, setMaxState] = useState<number>(max);
		const [minState, setMinState] = useState<number>(min);

		useEffect(()=> {
			if (value === undefined || max === undefined || min === undefined) return;
			setValueState(value);
			if (setValue !== undefined) setValue(+value);
			setMaxState(max);
			setMinState(min);
		}, [value, max, min, setValue]);

		function handleInput(
			event: React.ChangeEvent<HTMLInputElement>,
		) {
			const input = event.target as HTMLInputElement;

			if (
				Number.isNaN(Number(input.value)) ||
				+input.value < minState
			)
				input.value =
					valueState.toString() || minState.toString();
			if (+input.value >= maxState) input.value = maxState.toString();
			let finalValue = input.value;
			if (!allowDecimals) {finalValue = Math.round(+input.value).toString();}
			setValueState(finalValue);
			if (setValue !== undefined) setValue(+finalValue);
			onValueChange?.(+finalValue);
		}

		function handleFocus(
			event: React.FocusEvent<HTMLInputElement, Element>,
		) {
			const input = event.target as HTMLInputElement;
			input.value = '';
		}

		function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
			const input = event.target as HTMLInputElement;
			if (
				input.value === '' ||
				Number.isNaN(Number(input.value))
			) {
				input.value =
					valueState.toString() || minState.toString();
			}
			if (!allowDecimals) {
				setValueState(Math.round(+input.value).toString());
				onValueChange?.(Math.round(+input.value));
			} else {
				onValueChange?.(+input.value);
			}
		}

		return (
			<ErrorBoundary name='Counter'>
				<div
					ref={ref}
					className={classes}
					{...args}
				>
					<Button
						buttonType='button'
						label='Minus button'
						startIcon={{
							appearance: 'solid',
							name: 'minus',
						}}
						variant='primary'
						onClick={() => {
							if (Number.isNaN(Number(valueState))) return;
							setValueState((curr) => +curr - 1);
							onValueChange?.(+valueState - 1);
							if (setValue !== undefined)	setValue(+valueState - 1);
						}}
						disabled={+valueState <= minState}
					/>
					<TextInput
						labelHidden
						name='counter-input'
						label='Counter'
						value={valueState}
						onChange={(e) => handleInput(e)}
						onFocus={(e) => handleFocus(e)}
						onBlur={(e) => handleBlur(e)}
						type='number'
						min={minState.toString()}
						max={maxState.toString()}
					/>
					<Button
						buttonType='button'
						label='Plus button'
						startIcon={{
							appearance: 'solid',
							name: 'plus',
						}}
						variant='primary'
						onClick={() => {
							if (Number.isNaN(Number(valueState))) return;
							setValueState((curr) => +curr + 1);
							onValueChange?.(+valueState + 1);
							if (setValue !== undefined)	setValue(+valueState + 1);
						}}
						disabled={+valueState >= maxState}
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default Counter;
