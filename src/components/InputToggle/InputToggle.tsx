import React, { forwardRef } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { useToggle } from '../../hooks';
import styles from './InputToggle.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type InputToggleProps = {
	/**
	 * Sets the aria-label text.
	 */
	label: string;
	/**
	 * Sets the size of the toggle.
	 */
	toggleSize?: 'small' | 'large';
	/**
	 * Sets the label body text.
	 */
	helpText?: string;
	/**
	 * Sets the initial state of the toggle.
	 */
	initialState?: boolean;
} & SVComponent &
	React.InputHTMLAttributes<HTMLInputElement>;

const InputToggle = forwardRef<HTMLInputElement, InputToggleProps>(
	function InputToggle(
		{
			toggleSize = 'small',
			id,
			name,
			label,
			helpText,
			initialState = false,
			disabled = false,
			className = '',
			...props
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'toggle',
				toggleSize,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		// handle possible bad data
		const toggleName = name || `toggle-input-${Math.random()}`;
		const toggleId = id || toggleName;

		if (!name) {
			// eslint-disable-next-line no-console
			console.warn(
				`The InputToggle component requires a name prop and was not provided one. The following name has been provided: ${toggleName}.`,
			);
		}
		if (!id) {
			// eslint-disable-next-line no-console
			console.warn(
				`The InputToggle component requires an id prop and was not provided one. The following id has been provided: ${toggleId}.`,
			);
		}

		const [toggleState, toggle] = useToggle(initialState);
		const handleToggle = () => {
			toggle();
		};

		return (
			<ErrorBoundary name='Input Toggle'>
				<div className={classes}>
					<input
						ref={ref}
						type='checkbox'
						role='switch'
						id={toggleId}
						className={styles['toggle-root']}
						checked={toggleState}
						onChange={handleToggle}
						data-state={toggleState ? 'on' : 'off'}
						aria-labelledby={`${toggleName}-label`}
						aria-describedby={`${toggleName}-helptext`}
						disabled={disabled}
						{...props}
					/>
					<span
						className={styles['toggle-thumb']}
						data-state={toggleState ? 'on' : 'off'}
					/>
					<span className={styles.label}>
						<label
							htmlFor={toggleId}
							id={`${toggleName}-label`}
						>
							{label}
						</label>
						<span
							className={styles['help-text']}
							id={`${toggleName}-helptext`}
						>
							{helpText}
						</span>
					</span>
				</div>
			</ErrorBoundary>
		);
	},
);

export default InputToggle;
