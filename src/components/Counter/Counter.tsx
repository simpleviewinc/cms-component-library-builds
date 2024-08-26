import React, { forwardRef } from 'react';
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
	initialValue?: number;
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
			max = 99,
			initialValue = 0,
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

		function handleInput(
			event: React.ChangeEvent<HTMLInputElement>,
		) {
			const input = event.target as HTMLInputElement;

			if (+input.value >= max) input.value = max.toString();
			if (+input.value < 0)
				input.value = initialValue.toString() || '0';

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
			if (input.value === '') {
				input.value = initialValue.toString() || '0';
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
							const val = initialValue - 1;
							onValueChange?.(val);
						}}
						disabled={+initialValue <= 0}
					/>
					<TextInput
						labelHidden
						name='counter-input'
						label='Counter'
						value={initialValue}
						onChange={(e) => handleInput(e)}
						onFocus={(e) => handleFocus(e)}
						onBlur={(e) => handleBlur(e)}
						type='number'
						min='0'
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
							const val = initialValue + 1;
							onValueChange?.(val);
						}}
						disabled={initialValue >= max}
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default Counter;
