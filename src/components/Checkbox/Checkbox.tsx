import React, { forwardRef } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { useToggle } from '../../hooks';
import styles from './Checkbox.module.css';
import {
	CheckBoxCheckedIcon,
	CheckBoxIndeterminateIcon,
} from './CheckboxIcon';
import ErrorBoundary from '../ErrorBoundary';

export type CheckboxProps = {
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
	/**
	 * Sets the checkbox as indeterminate.
	 */
	indeterminate?: boolean;
} & SVComponent &
	React.InputHTMLAttributes<HTMLInputElement>;

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
	function Checkbox(
		{
			variant = 'sm',
			id,
			name,
			label,
			hint,
			defaultChecked = false,
			disabled = false,
			indeterminate = false,
			className = '',
			...props
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'checkbox',
				variant,
				indeterminate ? 'indeterminate' : '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const [toggleState, toggle] = useToggle(defaultChecked);

		// handle possible bad data
		const checkboxId = id || name;

		if (process.env.NODE_ENV !== 'production') {
			if (!label) {
				// eslint-disable-next-line no-console
				console.warn(
					`You must provide a 'label' prop to the Checkbox component.`,
				);
			}
		}

		const handleToggle = () => {
			toggle();
		};

		const renderCheckboxIcon = () => {
			if (indeterminate === true) {
				return (
					<CheckBoxIndeterminateIcon
						size={variant}
						disabled={disabled}
					/>
				);
			}
			if (toggleState === true) {
				return (
					<CheckBoxCheckedIcon
						size={variant}
						disabled={disabled}
					/>
				);
			}
			return null;
		};

		return (
			<ErrorBoundary name='Checkbox'>
				<div className={classes}>
					<span className={styles['checkbox-wrapper']}>
						<input
							ref={ref}
							type='checkbox'
							id={checkboxId}
							className={styles['checkbox-root']}
							aria-checked={
								indeterminate ? 'mixed' : toggleState
							}
							checked={toggleState}
							onChange={handleToggle}
							name={name}
							data-state={toggleState ? 'on' : 'off'}
							aria-labelledby={`${name}-label`}
							aria-describedby={
								hint ? `${name}-hinttext` : undefined
							}
							disabled={disabled}
							{...props}
						/>
						<span
							className={styles['checkbox-thumb']}
							data-state={
								toggleState || indeterminate
									? 'on'
									: 'off'
							}
							style={{}}
						>
							{renderCheckboxIcon()}
						</span>
					</span>
					<span className={styles.label}>
						<label
							htmlFor={checkboxId}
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

export default Checkbox;
