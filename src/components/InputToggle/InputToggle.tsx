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
	variant?: 'sm' | 'lg';
	/**
	 * Sets the label body text.
	 */
	hint?: string;
} & SVComponent &
	React.InputHTMLAttributes<HTMLInputElement>;

const InputToggle = forwardRef<HTMLInputElement, InputToggleProps>(
	function InputToggle(
		{
			variant = 'sm',
			id,
			name,
			label,
			hint,
			defaultChecked = false,
			disabled = false,
			className = '',
			...props
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'toggle',
				variant,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		// handle possible bad data
		const toggleName = name || `toggle-input-${Math.random()}`;
		const toggleId = id || toggleName;

		if (process.env.NODE_ENV !== 'production') {
			if (!name) {
				// eslint-disable-next-line no-console
				console.warn(
					`The InputToggle component requires a name prop and was not provided one. The following name has been provided: ${toggleName}.`,
				);
			}
			if (!label) {
				// eslint-disable-next-line no-console
				console.warn(
					`You must provide a 'label' prop to the InputToggle component.`,
				);
			}
		}

		const [toggleState, toggle] = useToggle(defaultChecked);
		const handleToggle = () => {
			toggle();
		};

		return (
			<ErrorBoundary name='Input Toggle'>
				<div className={classes}>
					<span className={styles['toggle-wrapper']}>
						<input
							ref={ref}
							type='checkbox'
							role='switch'
							id={toggleId}
							className={styles['toggle-root']}
							defaultChecked={toggleState}
							aria-checked={toggleState}
							onClick={handleToggle}
							onKeyDown={(event) => {
								if (
									event.key === 'Enter' ||
									event.code === 'Enter'
								) {
									handleToggle();
								}
							}}
							name={toggleName}
							data-state={toggleState ? 'on' : 'off'}
							aria-labelledby={`${toggleName}-label`}
							aria-describedby={
								hint
									? `${toggleName}-hinttext`
									: undefined
							}
							disabled={disabled}
							{...props}
						/>
						<span
							className={styles['toggle-thumb']}
							data-state={toggleState ? 'on' : 'off'}
						/>
					</span>
					<span className={styles.label}>
						<label
							htmlFor={toggleId}
							id={`${toggleName}-label`}
						>
							{label}
						</label>
						{hint && (
							<span
								className={styles['hint-text']}
								id={`${toggleName}-hinttext`}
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

export default InputToggle;
