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
			value,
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

		if (process.env.NODE_ENV !== 'production') {
			if (checked === true && disabled === true) {
				// eslint-disable-next-line no-console
				console.warn(
					`Button ${id} is set as disable and as the defaultValue and may not be keyboard accessible.`,
				);
			}
			if (!label) {
				// eslint-disable-next-line no-console
				console.warn(
					`You must provide a 'label' prop to the RadioButton component.`,
				);
			}
		}

		return (
			<ErrorBoundary name='Radio Button'>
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
						value={value}
						data-state={checked ? 'on' : 'off'}
						aria-labelledby={`${radioId}-label`}
						aria-describedby={
							hint ? `${value}-hinttext` : undefined
						}
						disabled={disabled}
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
							id={`${radioId}-label`}
						>
							{label}
						</label>
						{hint && (
							<span
								className={styles['hint-text']}
								id={`${radioId}-hinttext`}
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
