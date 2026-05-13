import React, { useState } from 'react';
import { faSearch, faXmark } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import styles from './SearchInput.module.css';

export type SearchInputProps = {
	/**
	 * Label for the input field
	 */
	label: string;
	/**
	 * Programmatic name of the input field
	 */
	name: string;
	/**
	 * Placeholder text for the input field
	 */
	placeholder?: string;
	/**
	 * The hint text displayed below the input field
	 */
	hint?: string;
	/**
	 * The option to hide or display the label visually. The label content will still be present for screen readers while the label is hidden.
	 */
	labelHidden?: boolean;
	/**
	 * The option to hide or display the search submit button.
	 */
	showSearchSubmitButton?: boolean;
} & SVComponentWithRef<'input'>;

/**
 * The search input component is a component that allows the user to enter text
 *
 * The accessibility of this component depends on the use of
 * unique `name` props, and the use of a `label` prop. Using the same
 * `name` prop for multiple inputs will cause the labels and
 * hint text to be read incorrectly by screen readers
 *
 * All native `input` props passed in will be applied to the input element
 */
const SearchInput = ({
	id,
	name,
	label,
	hint,
	placeholder,
	labelHidden = false,
	showSearchSubmitButton = false,
	className = '',
	value: argsValue = undefined,
	defaultValue,
	onChange,
	ref,
	...otherProps
}: SearchInputProps) => {
	const inputRef = React.useRef<HTMLInputElement | null>(null);
	React.useImperativeHandle(
		ref,
		() => inputRef.current as HTMLInputElement,
	);
	const [inputValue, setInputValue] = useState<string>(
		String(argsValue || defaultValue || ''),
	);
	const disableSearchSubmitButton =
		inputValue === undefined || inputValue === '';

	const classes = getClasses({
		classes: [
			'search-input',
			showSearchSubmitButton ? 'with-search-submit-button' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	if (process.env.NODE_ENV !== 'production') {
		if (!label) {
			// eslint-disable-next-line no-console
			console.error(
				'You must provide a `label` prop to the SearchInput component.',
			);
		}
		if (!name) {
			// eslint-disable-next-line no-console
			console.error(
				'You must provide a `name` prop to the SearchInput component.',
			);
		}
	}

	const NAME = name || `input-${Math.random()}`;
	const ID = id || NAME;

	function handleInput(event: React.FormEvent<HTMLInputElement>) {
		const { target } = event;

		if (!target) return;

		setInputValue((target as HTMLInputElement).value);
	}

	function handleClearInput() {
		const newValue = '';

		if (!inputRef.current) {
			setInputValue(newValue);
			return;
		}

		if (showSearchSubmitButton) {
			setInputValue(newValue);
			inputRef.current.focus();
			return;
		}

		const desc = Object.getOwnPropertyDescriptor(
			Object.getPrototypeOf(inputRef.current),
			'value',
		);
		desc?.set?.call(inputRef.current, newValue);
		inputRef.current.dispatchEvent(
			new Event('input', { bubbles: true }),
		);

		inputRef.current.focus();
	}

	const prevArgsValue = React.useRef(argsValue);
	React.useEffect(() => {
		if (prevArgsValue.current !== argsValue) {
			setInputValue(String(argsValue || ''));
			prevArgsValue.current = argsValue;
		}
	}, [argsValue]);

	return (
		<ErrorBoundary name='SearchInput'>
			<div className={classes}>
				<label
					htmlFor={ID}
					className={labelHidden ? 'sr-only' : ''}
				>
					{label}
				</label>
				<div className={styles['input-wrapper']}>
					<div className={styles['icon-wrapper']}>
						{!showSearchSubmitButton && (
							<Icon
								def={faSearch}
								iconSize='md'
								widthType='fixed'
								className={styles.icon}
								aria-hidden='true'
							/>
						)}
						<input
							ref={inputRef}
							type='text'
							aria-describedby={
								hint ? `${ID}-hinttext` : undefined
							}
							placeholder={placeholder}
							id={ID}
							name={NAME}
							value={inputValue}
							onChange={(e) => {
								handleInput(e);
								onChange?.(e);
							}}
							{...otherProps}
						/>
						<button
							className={`${styles['cancel-button']}${
								inputValue.length
									? ` ${styles.active}`
									: ''
							}`}
							type='button'
							aria-label='clear search input'
							aria-controls={ID}
							onClick={handleClearInput}
						>
							<Icon
								def={faXmark}
								iconSize='lg'
								aria-hidden='true'
							/>
						</button>
					</div>
					{showSearchSubmitButton && (
						<button
							className={styles['search-submit-button']}
							type='submit'
							aria-label='submit search'
							disabled={disableSearchSubmitButton}
						>
							<Icon
								def={faSearch}
								iconSize='md'
								widthType='fixed'
								className={styles['search-submit-icon']}
								aria-hidden='true'
							/>
						</button>
					)}
				</div>
				{!!hint && (
					<span
						id={`${ID}-hinttext`}
						className={styles.hint}
					>
						{hint}
					</span>
				)}
			</div>
		</ErrorBoundary>
	);
};

export default SearchInput;
