import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import TextInput from '../TextInput';
import Button from '../Button';
import styles from './Counter.module.css';

// TODO: Delete `aria-label` and `sanitizedArgs` if not needed
// TODO: Swap `SVComponent` with `SVComponentWithChildren` if needed
// TODO: Delete all `TODO` comments in file.

export type CounterProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * A component that displays a counter.
 */
const Counter = forwardRef<HTMLDivElement, CounterProps>(
	function Counter({ className = '', ...args }, ref) {
		const classes = getClasses({
			classes: ['counter', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		// const ariaLabel = args?.['aria-label'];
		const sanitizedArgs = { ...args };
		delete sanitizedArgs['aria-label'];

		return (
			<ErrorBoundary name='Counter'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				>
					<Button
						buttonType='button'
						label='This is a label'
						size='medium'
						startIcon={{
							appearance: 'solid',
							name: 'minus',
						}}
						variant='primary'
					/>
					<TextInput
						id='text-input-example'
						name='text-input-example'
						label='This is a label'
					/>
					<Button
						buttonType='button'
						label='This is a label'
						size='medium'
						startIcon={{
							appearance: 'solid',
							name: 'plus',
						}}
						variant='primary'
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default Counter;
