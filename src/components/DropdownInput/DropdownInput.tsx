import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './DropdownInput.module.css';
import { useToggle } from '../../hooks';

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

		const [isOpen, toggleIsOpen] = useToggle(false);
		const [selectedOption, setSelectedOption] = React.useState<
			string | undefined
		>();

		return (
			<ErrorBoundary name='DropdownInput'>
				<div className={classes}>
					<label htmlFor={ID}>
						{label}
						<input
							type='text'
							id={ID}
							name={NAME}
							role='combobox'
							list={`${ID}-options`}
							aria-controls={`${ID}-options`}
							aria-owns={`${ID}-options`}
							aria-expanded={isOpen}
							aria-autocomplete='list'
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
					<div id={`${ID}-options`}>
						{options.map((option) => (
							<div
								id={`${ID}-option-${option.value}`}
								data-value={option.value}
								key={option.value}
								role='option'
								aria-selected={
									selectedOption === option.value
								}
							>
								{option.label}
							</div>
						))}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default DropdownInput;
