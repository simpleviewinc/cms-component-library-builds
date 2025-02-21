import React, { forwardRef } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './RadioButton.module.css';
import ErrorBoundary from '../ErrorBoundary';
import Button, { ButtonProps } from '../Button';
import buttonStyles from '../Button/Button.module.css';

export type RadioButtonProps = {
	/**
	 * Sets the aria-label text.
	 */
	label: string;
	/**
	 * Sets the look of the radio button.
	 */
	variant?: 'default' | 'button';
	/**
	 * Sets the size of the radio button. The medium size is only viable with the `button` variant and will default to 'sm' if selected with the `default` variant.
	 */
	sizeVariant?: 'sm' | 'md' | 'lg';
	/**
	 * Sets the label body text. This will not show when the variant is `button`.
	 */
	hint?: string;
	/**
	 * Sets the look of the button uses as the radio button.
	 */
	buttonVariant?: ButtonProps['variant'];
	/**
	 * Sets a Font Awesome icon to be used as the start icon for the button uses as the radio button.
	 */
	buttonStartIcon?: ButtonProps['startIcon'];
	/**
	 * Sets a Font Awesome icon to be used as the end icon for the button uses as the radio button.
	 */
	buttonEndIcon?: ButtonProps['endIcon'];
} & SVComponent &
	React.InputHTMLAttributes<HTMLInputElement>;

/**
 * The `RadioButton` component is intended to be used inside of a `RadioGroup` component.
 */

const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(
	function RadioButton(
		{
			sizeVariant = 'sm',
			variant = 'default',
			buttonVariant = 'secondaryGray',
			buttonStartIcon,
			buttonEndIcon,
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
				variant === 'default' && sizeVariant === 'md'
					? 'sm'
					: sizeVariant,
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

		const buttonSizes: Record<
			string,
			'small' | 'medium' | 'large'
		> = {
			sm: 'small',
			md: 'medium',
			lg: 'large',
		};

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
								variant !== 'button' && hint
									? `${radioId}-hinttext`
									: undefined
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
							{variant === 'default' ? (
								label
							) : (
								<Button
									className={`${
										styles['label-as-button']
									} ${
										checked
											? buttonStyles.active
											: ''
									}`}
									as='span'
									variant={buttonVariant}
									size={buttonSizes[sizeVariant]}
									startIcon={buttonStartIcon}
									endIcon={buttonEndIcon}
									disabled={disabled}
								>
									{label}
								</Button>
							)}
						</label>
						{variant === 'default' && hint && (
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
