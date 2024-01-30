import React, { forwardRef } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './RadioButton.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type RadioButtonProps = {
		/**
		 * Sets the aria-label text.
		 */
		label: string;
		/**
		 * Sets the size of the toggle.
		 */
		variant?: 'sm' | 'lg';
		/**
		 * Sets the label body text.
		 */
		hint?: string;
		/**
		 * Sets the value.
		 */
		value: string;
} & SVComponent &
	React.InputHTMLAttributes<HTMLInputElement>;

/**
 * The `RadioButton` component is intended to be used inside of a `RadioGroup` component.
 */

const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(
	function RadioButton(
		{
			variant = 'sm',
			id,
			name,
			label,
			hint,
			checked,
			disabled = false,
			className = '',
			...props
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'radio',
				variant,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		// handle possible bad data
		const radioId = id || name;
		let isDisabled = disabled;

		if (process.env.NODE_ENV !== 'production') {
			if (checked === true && disabled === true) {
				// eslint-disable-next-line no-console
				console.warn(
					`Button ${id} is set as disable and as the defaultValue and is therefore not keyboard accessible. Button has been enabled to maintain accessibility.`,
				);
				isDisabled = false;
			}
			if (!label) {
				// eslint-disable-next-line no-console
				console.warn(
					`You must provide a 'label' prop to the RadioInput component.`,
				);
			}
		}

		return (
			<ErrorBoundary name='Radio Input'>
				<div className={classes}>
					<span className={styles['radio-wrapper']}>
					<input
						ref={ref}
						type='radio'
						id={radioId}
						className={styles['radio-root']}
						aria-checked={checked}
						checked={checked}
						name={name}
						data-state={checked ? 'on' : 'off'}
						aria-labelledby={`${name}-label`}
						aria-describedby={
							hint ? `${name}-hinttext` : undefined
						}
						disabled={isDisabled}
						{...props}
					/>
					<span
						className={styles['radio-thumb']}
						data-state={checked ? 'on' : 'off'}
					/>
					</span>
					<span className={styles.label}>
						<label
							htmlFor={radioId}
							id={`${name}-label`}
						>
							{label}
						</label>
						{hint && (
							<span
								className={styles['hint-text']}
								id={`${name}-hinttext`}
							>
								{hint}
							</span>
						)}
					</span>
				</div>
			</ErrorBoundary>
		);
	},
);

export default RadioButton;
