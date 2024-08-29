import React, { forwardRef, useEffect, useState } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import TextInput from '../TextInput';
import Button from '../Button';
import styles from './Counter.module.css';

export type CounterProps = {
	/**
	 * Maximum value of the counter
	 */
	max?: number;
	/**
	 * Initial value of the counter
	 */
	value?: number;
	/**
	 * Function to be called when the previous/next buttons are clicked or the input value is changed.
	 */
	onValueChange?: (target: number) => void;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * A component that displays a counter.
 */
const Counter = forwardRef<HTMLDivElement, CounterProps>(
	function Counter(
		{
			max: maxProp = 99,
			value: valueProp = 0,
			onValueChange,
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

		const [valueState, setValueState] = useState<number | string>(
			value,
		);
		const [maxState, setMaxState] = useState<number>(max);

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
			if (maxProp < 1) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Invalid number: ${maxProp}. max prop must be more than 0`,
					);
				}
				max = 1;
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
				value = 0;
			}
			if (+valueProp < 0) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Invalid number: ${valueProp}. value prop must be more than 0`,
					);
				}
				value = 0;
			} else if (+valueProp > max) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Counter: Invalid number: ${valueProp}. value prop must be less than max prop:${max}`,
					);
				}
				value = max;
			}
		}

		function handleInput(
			event: React.ChangeEvent<HTMLInputElement>,
		) {
			const input = event.target as HTMLInputElement;

			if (Number.isNaN(Number(input.value)) || +input.value < 0)
				input.value = valueState.toString() || '0';
			if (+input.value >= max) input.value = max.toString();
			setValueState(input.value);
			onValueChange?.(+input.value);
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
				input.value = valueState.toString() || '0';
			}
			onValueChange?.(+input.value);
		}

		useEffect(() => {
			if (value === undefined || max === undefined) return;
			setValueState(value);
			setMaxState(max);
		}, [value, max]);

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
							if (Number.isNaN(Number(value))) return;
							setValueState((curr) => +curr - 1);
							onValueChange?.(+valueState - 1);
						}}
						disabled={+valueState <= 0}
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
						min='0'
						max={max.toString()}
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
							if (Number.isNaN(Number(value))) return;
							setValueState((curr) => +curr + 1);
							onValueChange?.(+valueState + 1);
						}}
						disabled={+valueState >= maxState}
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default Counter;
