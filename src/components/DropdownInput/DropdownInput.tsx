import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './DropdownInput.module.css';

export type DropdownOption = {
	/**
	 * The value of the option.
	 */
	value: string;
	/**
	 * The label of the option.
	 */
	label: string;
};

export type DropdownInputProps = {
	/**
	 * Label for the dropdown input.
	 */
	label: string;
	/**
	 * Programmatic name of the dropdown input.
	 */
	name: string;
	/**
	 * The hint text shown below the dropdown input.
	 */
	hint?: string;
	/**
	 * The options to display in the dropdown input.
	 */
	options: DropdownOption[];
} & SVComponent & // or SVComponentWithChildren
	React.InputHTMLAttributes<HTMLInputElement>;

/**
 * The `DropdownInput` component allows users to select one option from a list.
 */
const DropdownInput = forwardRef<HTMLInputElement, DropdownInputProps>(
	function DropdownInput(
		{ id, label, name, options, hint, className = '', ...args },
		ref,
	) {
		const classes = getClasses({
			classes: ['dropdown-input', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		if (process.env.NODE_ENV !== 'production') {
			if (!label) {
				// eslint-disable-next-line no-console
				console.error(
					'You must provide a `label` prop to the TextInput component.',
				);
			}
			if (!name) {
				// eslint-disable-next-line no-console
				console.error(
					'You must provide a `name` prop to the TextInput component.',
				);
			}
		}

		const NAME = name || `input-${Math.random()}`;
		const ID = id || NAME;

		return (
			<ErrorBoundary name='DropdownInput'>
				<div className={classes}>
					<label htmlFor={ID}>
						{label}
						<input
							type='select'
							id={ID}
							name={NAME}
							list={`${ID}-options`}
							ref={ref}
							aria-describedby={
								hint ? `${ID}-hinttext` : undefined
							}
							{...args}
						/>
					</label>
					{!!hint && (
						<span
							id={`${ID}-hinttext`}
							className={styles.hint}
						>
							{hint}
						</span>
					)}
						<datalist id={`${ID}-options`}>
							{options.map((option) => (
								<option
									key={option.value}
									value={option.value}
								>
									{option.label}
								</option>
							))}
						</datalist>
				</div>
			</ErrorBoundary>
		);
	},
);

export default DropdownInput;
