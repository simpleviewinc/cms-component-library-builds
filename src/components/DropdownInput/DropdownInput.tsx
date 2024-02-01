import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './DropdownInput.module.css';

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
	React.InputHTMLAttributes<HTMLSelectElement>;

/**
 * The `DropdownInput` component allows users to select one option from a list.
 */
const DropdownInput = forwardRef<HTMLSelectElement, DropdownInputProps>(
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

		const searchElRef = React.useRef<HTMLInputElement>(null);
		const selectElRef = React.useRef<HTMLSelectElement>(null);
		React.useImperativeHandle(
			ref,
			() => selectElRef.current as HTMLSelectElement,
		);

		const [visible, setVisible] =
			React.useState<DropdownOption[]>(options);
		const [isOpen, setIsOpen] = React.useState<boolean>(false);
		const [activeOption, setActive] = React.useState<
			string | undefined
		>();

		const openOptionsMenu = React.useCallback(() => {
			setIsOpen(true);
			if (searchElRef.current) {
				searchElRef.current.value = '';
			}
			setVisible(options);
			setActive(options[0].value);
		}, [options]);

		const closeOptionsMenu = React.useCallback(() => {
			setIsOpen(false);
			if (searchElRef.current && selectElRef.current) {
				if (searchElRef.current.value === '') {
					selectElRef.current.value = '';
				}

				const selectedLabel = options.find(
					(option) =>
						option.value === selectElRef.current?.value,
				)?.label;
				searchElRef.current.value = selectedLabel || '';
			}
		}, [searchElRef, selectElRef, options]);

		const handleSearch = React.useCallback(() => {
			if (searchElRef.current) {
				const query = searchElRef.current.value;
				if (query === '') {
					setVisible(options);
					return;
				}
				const filtered = options.filter((option) =>
					option.label
						.toLowerCase()
						.includes(query.toLowerCase()),
				);
				setVisible(filtered);
				setActive(filtered[0].value);
			}
		}, [searchElRef, options]);

		const setSelection = React.useCallback(
			(val: DropdownOption) => {
				closeOptionsMenu();
				if (selectElRef.current) {
					selectElRef.current.value = val.value;
				}
				if (searchElRef.current) {
					searchElRef.current.value = val.label;
				}
			},
			[closeOptionsMenu],
		);

		const traverseOptions = React.useCallback(
			(direction: 'up' | 'down') => {
				if (!visible.length) {
					return;
				}
				const index = visible.findIndex(
					(option) => option.value === activeOption,
				);
				if (index === -1) {
					setActive(visible[0].value);
				} else {
					switch (direction) {
						case 'up':
							if (index > 0) {
								setActive(visible[index - 1].value);
							}
							break;
						case 'down':
							if (index < visible.length - 1) {
								setActive(visible[index + 1].value);
							}
							break;
						default:
							break;
					}
				}
			},
			[visible, activeOption, setActive],
		);

		const handleInputKeyDown = React.useCallback(
			(e: React.KeyboardEvent) => {
				if (!/[a-zA-Z0-9 -,.!]/.test(e.key)) {
					e.preventDefault();
				}

				switch (e.key) {
					case 'Escape':
						closeOptionsMenu();
						break;
					case 'Enter':
						if (isOpen && activeOption) {
							const opt = options.find(
								(o) => o.value === activeOption,
							);
							if (opt) setSelection(opt);
						}
						break;
					case 'ArrowDown':
						if (!isOpen) {
							openOptionsMenu();
							return;
						}
						traverseOptions('down');
						break;
					case 'ArrowUp':
						if (isOpen) {
							traverseOptions('up');
						}
						break;
					default:
						break;
				}
			},
			[
				options,
				isOpen,
				traverseOptions,
				setSelection,
				activeOption,
				openOptionsMenu,
				closeOptionsMenu,
			],
		);

		return (
			<ErrorBoundary name='DropdownInput'>
				{/* Hidden select element */}
				<select
					hidden
					aria-hidden='true'
					id={ID}
					name={NAME}
					ref={selectElRef}
					{...args}
				>
					{options.map((option) => (
						<option
							key={option.value}
							value={option.value}
						>
							{option.label}
						</option>
					))}
				</select>
				{/* Visible search element */}
				<div className={classes}>
					<label htmlFor={ID}>
						{label}
						<input
							ref={searchElRef}
							type='text'
							id={`${ID}-search`}
							name={`${NAME}-search`}
							role='combobox'
							list={`${ID}-options`}
							aria-controls={`${ID}-options`}
							aria-owns={`${ID}-options`}
							aria-expanded={isOpen}
							aria-autocomplete='list'
							autoComplete='off'
							aria-describedby={
								hint ? `${ID}-hinttext` : undefined
							}
							onChange={handleSearch}
							onClick={openOptionsMenu}
							onKeyDown={handleInputKeyDown}
							onBlur={() => {
								setTimeout(() => {
									closeOptionsMenu();
								}, 100);
							}}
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
					{/* Dropdown options */}
					<div
						aria-hidden={isOpen}
						className={`${styles.options} ${
							isOpen ? styles.open : ''
						}`}
						id={`${ID}-options`}
					>
						{visible.map((option) => (
							<div
								className={styles.option}
								id={`${ID}-option-${option.value}`}
								key={option.value}
								role='option'
								aria-selected={
									activeOption === option.value
								}
								onClick={() => {
									setSelection(option);
									closeOptionsMenu();
								}}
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
