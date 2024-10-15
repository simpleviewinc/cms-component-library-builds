import React, { forwardRef, memo } from 'react';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import styles from './SliderNumberInput.module.css';

export type SliderNumberInputSizes = 'sm' | 'md';

export type SliderNumberInputProps = {
	/**
	 * The size of the text input field (not the font size, just the input field itself), defaults to `sm`
	 */
	variant?: SliderNumberInputSizes;
	/**
	 * Label for the input field
	 */
	label: string;
	/**
	 * Programmatic name of the input field
	 */
	name: string;
	/**
	 * The hint text displayed below the input field
	 */
	hint?: string;
	/**
	 * The option to hide or display the label visually. The label content will still be present for screen readers while the label is hidden.
	 */
	labelHidden?: boolean;
	/**
	 * A string to be placed before the input field.
	 */
	prefix?: string;
	/**
	 * A string to be placed after the input field.
	 */
	suffix?: string;
} & SVComponent &
	React.InputHTMLAttributes<HTMLInputElement>;

/**
 * the text input component is a component that allows the user to enter text
 *
 * The accessibility of this component depends on the use of
 * unique `name` props, and the use of a `label` prop. Using the same
 * `name` prop for multiple inputs will cause the labels and
 * hint text to be read incorrectly by screen readers
 *
 * All native `input` props passed in will be applied to the input element
 */
const SliderNumberInput = forwardRef<
	HTMLInputElement,
	SliderNumberInputProps
>(function SliderNumberInput(
	{
		id,
		variant = 'sm',
		name,
		label,
		hint,
		labelHidden,
		className = '',
		prefix,
		suffix,
		...args
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'slider-number-input',
			suffix ? 'suffix' : '',
			prefix ? 'prefix' : '',
			variant,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<div className={classes}>
			<label
				htmlFor={id}
				className={labelHidden ? 'sr-only' : ''}
			>
				{label}
			</label>
			<div className={styles['input-wrapper']}>
				{prefix && (
					<span className={styles.prefix}>{prefix}</span>
				)}
				<input
					ref={ref}
					type='number'
					aria-describedby={
						hint ? `${id}-hinttext` : undefined
					}
					id={id}
					name={name}
					{...args}
				/>
				{suffix && (
					<span className={styles.suffix}>{suffix}</span>
				)}
			</div>
			{!!hint && (
				<span
					id={`${id}-hinttext`}
					className={styles.hint}
				>
					{hint}
				</span>
			)}
		</div>
	);
});

export default memo(SliderNumberInput);
