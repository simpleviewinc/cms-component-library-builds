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
	max?: string;
	/**
	 * Initial value of the counter
	 */
	value?: string;
	/**
	 * Function to be called when the previous/next buttons are clicked.
	 */
	handleClick?: (target: string) => void;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * A component that displays a counter.
 */
const Counter = forwardRef<HTMLDivElement, CounterProps>(
	function Counter(
		{ max = 99, value = 0, handleClick, className = '', ...args },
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

			if (+input.value >= +max) input.value = max.toString();
			if (+input.value < 0) input.value = value.toString() || '0';

			handleClick?.(input.value);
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
				input.value = value.toString() || '0';
			} else {
				handleClick?.(input.value);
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
							const val = +value - 1;
							handleClick?.(val.toString());
						}}
						disabled={+value <= 0}
					/>
					<TextInput
						name='counter-input'
						label='Counter'
						value={value}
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
							const val = +value + 1;
							handleClick?.(val.toString());
						}}
						disabled={+value >= +max}
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default Counter;
