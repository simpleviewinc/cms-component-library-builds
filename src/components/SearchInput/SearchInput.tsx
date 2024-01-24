import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './SearchInput.module.css';

export type SearchInputProps = {
	/**
	 * Label for the input field
	 */
	label: string;
	/**
	 * Programmatic name of the input field
	 */
	name: string;
	/**
	 * Placeholder text for the input field
	 */
	placeholder?: string;
	/**
	 * The hint text displayed below the input field
	 */
	hint?: string;
} & SVComponent &
	React.InputHTMLAttributes<HTMLInputElement>;

/**
 * The search input component is a component that allows the user to enter text
 *
 * The accessibility of this component depends on the use of
 * unique `name` props, and the use of a `label` prop. Using the same
 * `name` prop for multiple inputs will cause the labels and
 * hint text to be read incorrectly by screen readers
 *
 * All native `input` props passed in will be applied to the input element
 */
const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
	function SearchInput(
		{
			id,
			name = `input-${Math.random()}`,
			label = '',
			hint,
			placeholder,
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['search-input', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const inputId = id || `${name}-input`;

		return (
			<ErrorBoundary name='SearchInput'>
				<div className={classes}>
					<label htmlFor={inputId}>
						{label}
						<input
							ref={ref}
							type='text'
							aria-describedby={
								hint ? `${inputId}-hinttext` : undefined
							}
							placeholder={placeholder}
							id={inputId}
							name={name}
							{...args}
						/>
					</label>
					{!!hint && (
						<span
							id={`${inputId}-hinttext`}
							className={styles.hint}
						>
							{hint}
						</span>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default SearchInput;
