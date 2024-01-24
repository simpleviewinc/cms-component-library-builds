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
	 * Sets the unique id of the toggle.
	 */
	toggleId: string;
	/**
	 * Sets the name of the toggle.
	 */
	toggleName: string;
	/**
	 * Sets the size of the toggle.
	 */
	size?: 'small' | 'large';
	/**
	 * Sets the label body text.
	 */
	helpText?: string;
	/**
	 * Sets the initial state of the toggle.
	 */
	initialState?: boolean;
	/**
	 * Boolean to disable the user interacting with the toggle.
	 */
	disabled?: boolean;
} & SVComponent &
	React.HTMLAttributes<HTMLInputElement>;

const InputToggle = forwardRef<HTMLInputElement, InputToggleProps>(
	function InputToggle(
		{
			size = 'small',
			toggleId,
			toggleName,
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
			classes: ['toggle', size, ...className.trim().split(' ')],
			cssModules: [styles],
		});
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
