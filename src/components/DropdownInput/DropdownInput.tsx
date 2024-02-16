import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './DropdownInput.module.css';
import Icon from '../Icon';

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
	/**
	 * The default selected value of the dropdown input. This should be the `value` of one of the supplied `options`.
	 */
	defaultValue?: string;
} & SVComponent & // or SVComponentWithChildren
	React.InputHTMLAttributes<HTMLInputElement>;

/**
 * The `DropdownInput` component allows users to select one option from a list.
 */
const DropdownInput = forwardRef<HTMLInputElement, DropdownInputProps>(
	function DropdownInput(
		{
			id,
			label,
			name,
			options,
			hint,
			placeholder,
			defaultValue,
			disabled,
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['dropdown-input', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		if (process.env.NODE_ENV !== 'production') {
			/* eslint-disable no-console */
			if (!label) {
				console.error(
					'You must provide a `label` prop to the TextInput component.',
				);
			}
			if (!name) {
				console.error(
					'You must provide a `name` prop to the TextInput component.',
				);
			}
			if (!options || !options.length) {
				console.error(
					'You must provide an `options` prop to the TextInput component.',
				);
			}
			/* eslint-enable no-console */
		}

		const NAME = name || `input-${Math.random()}`;
		const ID = id || NAME.replaceAll(' ', '-').toLowerCase();

		const optionsButtonRef = React.useRef<HTMLButtonElement>(null);
		const optionsRef = React.useRef<HTMLUListElement>(null);
		const searchElRef = React.useRef<HTMLInputElement>(null);
		const selectElRef = React.useRef<HTMLInputElement>(null);
		React.useImperativeHandle(
			ref,
			() => selectElRef.current as HTMLInputElement,
		);

		const [visible, setVisible] =
			React.useState<DropdownOption[]>(options);
		const [isOpen, setIsOpen] = React.useState<boolean>(false);
		const [activeOption, setActive] = React.useState<
			string | undefined
		>(undefined);

		React.useEffect(() => {
			if (
				defaultValue &&
				selectElRef.current &&
				searchElRef.current
			) {
				const defaultOption = options.find(
					(option) => option.value === defaultValue,
				);

				selectElRef.current.value = String(defaultValue);
				searchElRef.current.value = defaultOption?.label || '';
				setActive(defaultOption?.value || '');
			}
		}, [defaultValue, selectElRef, searchElRef, options]);

		const openOptionsMenu = React.useCallback(() => {
			if (disabled) return;
			if (optionsRef.current && typeof window !== 'undefined') {
				if (selectElRef.current?.value) {
					setTimeout(() => {
						setActive(selectElRef.current?.value);
						(
							optionsRef.current?.querySelector(
								`#${ID}-option-${selectElRef.current?.value}`,
							) as HTMLDivElement
						)?.scrollIntoView({
							block: 'nearest',
							behavior: 'smooth',
						});
					}, 5);
				} else {
					setTimeout(() => {
						(
							optionsRef.current
								?.firstChild as HTMLDivElement
						)?.scrollIntoView({
							block: 'nearest',
							behavior: 'smooth',
						});
					}, 5);
				}
			}
			setIsOpen(true);
			if (selectElRef.current && !activeOption) {
				selectElRef.current.value = '';
			}
			if (searchElRef.current) {
				searchElRef.current.value = '';
			}
			setVisible(options);
			setActive(options[0].value);
		}, [
			ID,
			options,
			activeOption,
			optionsRef,
			searchElRef,
			selectElRef,
			setVisible,
			setActive,
			disabled,
		]);

		const closeOptionsMenu = React.useCallback(() => {
			setIsOpen(false);
			if (searchElRef.current && selectElRef.current) {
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
				setActive(filtered[0]?.value);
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
				let newActive = activeOption;
				if (!visible.length) {
					return;
				}
				const index = visible.findIndex(
					(option) => option.value === activeOption,
				);
				if (index === -1) {
					newActive = visible[0].value;
				} else {
					switch (direction) {
						case 'up':
							if (index > 0) {
								newActive = visible[index - 1].value;
							}
							break;
						case 'down':
							if (index < visible.length - 1) {
								newActive = visible[index + 1].value;
							}
							break;
						default:
							break;
					}
				}

				if (
					typeof window !== 'undefined' &&
					optionsRef.current
				) {
					optionsRef.current
						.querySelector(`#${ID}-option-${newActive}`)
						?.scrollIntoView({
							block: 'nearest',
							behavior: 'smooth',
						});
				}

				setActive(newActive);
			},
			[ID, visible, activeOption, setActive],
		);

		const handleInputKeyDown = React.useCallback(
			(e: React.KeyboardEvent) => {
				switch (e.key) {
					case 'Tab':
						closeOptionsMenu();
						break;
					case 'Escape':
						e.preventDefault();
						closeOptionsMenu();
						break;
					case 'Enter':
						e.preventDefault();
						if (isOpen && activeOption) {
							const opt = options.find(
								(o) => o.value === activeOption,
							);
							if (opt) setSelection(opt);
						}
						break;
					case 'ArrowDown':
						e.preventDefault();
						if (!isOpen) {
							openOptionsMenu();
							return;
						}
						traverseOptions('down');
						break;
					case 'ArrowUp':
						if (isOpen) {
							e.preventDefault();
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

		React.useEffect(() => {
			const handleClickOutside = (e: MouseEvent) => {
				if (
					!searchElRef.current?.contains(e.target as Node) &&
					!optionsRef.current?.contains(e.target as Node) &&
					!optionsButtonRef.current?.contains(
						e.target as Node,
					)
				) {
					closeOptionsMenu();
				}
			};

			const cleanup = () => {
				document.removeEventListener(
					'mousedown',
					handleClickOutside,
				);
			};

			if (
				!searchElRef.current ||
				!selectElRef.current ||
				!optionsRef.current ||
				!optionsButtonRef.current
			)
				return cleanup;

			if (isOpen) {
				document.addEventListener(
					'mousedown',
					handleClickOutside,
				);
			}

			return cleanup;
		}, [
			isOpen,
			searchElRef,
			selectElRef,
			optionsButtonRef,
			optionsRef,
			closeOptionsMenu,
		]);

		return (
			<ErrorBoundary name='DropdownInput'>
				{/* Hidden select element */}
				<input
					hidden
					type='text'
					aria-hidden='true'
					data-testid='dropdown-input-selectfield'
					id={ID}
					name={NAME}
					disabled={disabled}
					ref={selectElRef}
					{...args}
				/>
				{/* Visible search element */}
				<div className={classes}>
					<label htmlFor={`${ID}-search`}>
						{label}
						<div className={styles['search-wrapper']}>
							<input
								className={
									isOpen ? styles.expanded : ''
								}
								ref={searchElRef}
								type='text'
								id={`${ID}-search`}
								name={`${NAME}-search`}
								placeholder={placeholder}
								disabled={disabled}
								role='combobox'
								list={`${ID}-options`}
								aria-controls={`${ID}-options`}
								aria-owns={`${ID}-options`}
								aria-expanded={isOpen}
								aria-autocomplete='list'
								aria-activedescendant={
									isOpen && activeOption
										? `${ID}-option-${activeOption}`
										: ''
								}
								autoComplete='off'
								aria-describedby={
									hint ? `${ID}-hinttext` : undefined
								}
								onChange={(e) => {
									const val = e.target.value;
									if (!isOpen) openOptionsMenu();
									if (val && searchElRef.current) {
										searchElRef.current.value = val;
									}
									handleSearch();
								}}
								onKeyDown={handleInputKeyDown}
								onFocus={openOptionsMenu}
							/>
							<button
								ref={optionsButtonRef}
								className={styles['search-button']}
								tabIndex={-1}
								aria-hidden='true'
								disabled={disabled}
								onClick={
									isOpen
										? closeOptionsMenu
										: openOptionsMenu
								}
							>
								<Icon
									name={
										isOpen
											? 'angle-up'
											: 'angle-down'
									}
									widthType='inherit'
									iconSize='sm'
								/>
							</button>
						</div>
					</label>
					<div className={styles['options-cont']}>
						<ul
							ref={optionsRef}
							aria-hidden={!isOpen}
							className={`${styles.options} ${
								isOpen ? styles.open : ''
							}`}
							role='listbox'
							id={`${ID}-options`}
						>
							{/* eslint-disable jsx-a11y/click-events-have-key-events */}
							{/* eslint-disable jsx-a11y/interactive-supports-focus */}
							{/* The options don't need focus or key events as they
									are controlled by the search input */}
							{visible.map((option) => (
								<li
									className={`${styles.option} ${
										activeOption === option.value
											? styles.active
											: ''
									}`}
									id={`${ID}-option-${option.value}`}
									key={option.value}
									role='option'
									aria-selected={
										selectElRef.current?.value ===
										option.value
									}
									onMouseEnter={() =>
										setActive(option.value)
									}
									onClick={() => {
										setSelection(option);
										closeOptionsMenu();
									}}
								>
									{option.label}
									{selectElRef.current?.value ===
									option.value ? (
										<span className={styles.check}>
											<Icon
												name='check'
												widthType='fixed'
												iconSize='sm'
											/>
										</span>
									) : null}
								</li>
							))}
							{/* eslint-enable jsx-a11y/click-events-have-key-events */}
							{/* eslint-enable jsx-a11y/interactive-supports-focus */}
						</ul>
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
	},
);

export default DropdownInput;
