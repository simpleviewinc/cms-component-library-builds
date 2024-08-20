import React, { forwardRef, useState } from 'react';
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
	startValue?: number;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * A component that displays a counter.
 */
const Counter = forwardRef<HTMLDivElement, CounterProps>(
	function Counter(
		{ max = 99, startValue = 0, className = '', ...args },
		ref,
	) {
		const classes = getClasses({
			classes: ['counter', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const [qty, setQty] = useState<number>(startValue);

		function handleDecrement() {
			if (qty <= 0) return;
			setQty(qty - 1);
		}

		function handleIncrement() {
			if (qty >= max) return;
			setQty(qty + 1);
		}

		function handleInput(
			event: React.ChangeEvent<HTMLInputElement>,
		) {
			const v = +event.target.value;
			if (v <= 0) setQty(0);
			else if (v >= max) setQty(max);
			else setQty(v);
		}

		function handleFocus(
			event: React.FocusEvent<HTMLInputElement, Element>,
		) {
			const input = event.target as HTMLInputElement;
			input.value = '';
		}

		function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
			const v = event.target.value;
			if (v === '') {
				const input = event.target as HTMLInputElement;
				input.value = qty.toString();
				setQty(qty);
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
						onClick={handleDecrement}
						disabled={qty <= 0}
					/>
					<TextInput
						name='counter-input'
						label='Counter'
						value={qty}
						onChange={(e) => handleInput(e)}
						onFocus={(e) => handleFocus(e)}
						onBlur={(e) => handleBlur(e)}
						type='number'
					/>
					<Button
						buttonType='button'
						label='Plus button'
						startIcon={{
							appearance: 'solid',
							name: 'plus',
						}}
						variant='primary'
						onClick={handleIncrement}
						disabled={qty >= max}
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default Counter;
