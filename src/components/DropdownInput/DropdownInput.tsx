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
	/**
	 * When set to `true` a 'clear' button will become visible once a selection has been made allowing the field to be cleared.
	 */
	isClearable?: boolean;
	/**
	 * The option to hide or display the label visually. The label content will still be present for screen readers while the label is hidden.
	 */
	labelHidden?: boolean;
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
			isClearable = false,
			labelHidden = false,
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
		const fallbackID = React.useId();
		const ID = id || fallbackID;

		const optionsButtonRef = React.useRef<HTMLButtonElement>(null);
		const clearButtonRef = React.useRef<HTMLButtonElement>(null);
		const optionsRef = React.useRef<HTMLUListElement>(null);
		const searchElRef = React.useRef<HTMLInputElement>(null);
		const selectElRef = React.useRef<HTMLInputElement>(null);
		React.useImperativeHandle(
			ref,
			() => selectElRef.current as HTMLInputElement,
		);
		const [clearStatus, setClearStatus] = React.useState<
			string | null
		>(null); // announcement for screen readers
		const [visible, setVisible] =
			React.useState<DropdownOption[]>(options);
		const [isOpen, setIsOpen] = React.useState<boolean>(false);
		const [activeOption, setActive] = React.useState<
			string | undefined
		>(undefined);

		const triggerChangeEvent = React.useCallback(
			// onChange trigger fix per https://github.com/facebook/react/issues/11488
			(input: HTMLInputElement) => {
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				const tracker = (input as any)?._valueTracker;
				if (tracker) {
					tracker.setValue('reset');
				}
				const event = new Event('change', {
					bubbles: true,
				});
				input.dispatchEvent(event);
			},
			[],
		);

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
								`#${ID.replaceAll(':', '\\:')}-option-${
									selectElRef.current?.value
								}`,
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
					triggerChangeEvent(selectElRef.current);
				}
				if (searchElRef.current) {
					searchElRef.current.value = val.label;
				}
				setClearStatus(null);
			},
			[closeOptionsMenu, triggerChangeEvent],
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
						.querySelector(
							`#${ID.replaceAll(
								':',
								'\\:',
							)}-option-${newActive}`,
						)
						?.scrollIntoView({
							block: 'nearest',
							behavior: 'smooth',
						});
				}

				setActive(newActive);
			},
			[ID, visible, activeOption, setActive],
		);

		const handleClearInput = React.useCallback(
			(
				e:
					| React.MouseEvent
					| React.KeyboardEvent<HTMLButtonElement>,
			) => {
				const mouseClick = e as React.MouseEvent;
				if (mouseClick.type === 'click') {
					e.preventDefault();
				}
				setActive(undefined);
				setVisible(options);
				if (searchElRef.current) {
					searchElRef.current.value = '';
					triggerChangeEvent(searchElRef.current);
				}
				if (selectElRef.current) {
					selectElRef.current.value = '';
				}
				setClearStatus('selection cleared');
			},
			[options, triggerChangeEvent],
		);

		const handleInputKeyDown = React.useCallback(
			(e: React.KeyboardEvent) => {
				const targetElement = e.target as HTMLButtonElement;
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
						if (
							isOpen &&
							activeOption &&
							targetElement.ariaLabel !== 'Clear Selected'
						) {
							const opt = options.find(
								(o) => o.value === activeOption,
							);
							if (opt) setSelection(opt);
						} else if (
							isClearable &&
							targetElement.ariaLabel === 'Clear Selected'
						) {
							const keyboardEvent =
								e as React.KeyboardEvent<HTMLButtonElement>;
							handleClearInput(keyboardEvent);
							searchElRef.current?.focus();
						}
						break;
					case ' ': // Space
						if (
							isClearable &&
							targetElement.ariaLabel === 'Clear Selected'
						) {
							const keyboardEvent =
								e as React.KeyboardEvent<HTMLButtonElement>;
							handleClearInput(keyboardEvent);
							searchElRef.current?.focus();
						}
						break;
					case 'ArrowDown':
						e.preventDefault();
						if (!isOpen) {
							if (isClearable && searchElRef.current) {
								searchElRef.current.focus();
							}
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
				isClearable,
				traverseOptions,
				setSelection,
				activeOption,
				openOptionsMenu,
				closeOptionsMenu,
				handleClearInput,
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
					setClearStatus(null);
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
					<label
						className={labelHidden ? 'sr-only' : ''}
						htmlFor={`${ID}-search`}
						id={`${ID}-search-label`}
					>
						{label}
					</label>
					<div className={styles['search-wrapper']}>
						<input
							className={isOpen ? styles.expanded : ''}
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
							aria-labelledby={`${ID}-search-label`}
							aria-describedby={
								hint ? `${ID}-hinttext` : undefined
							}
							aria-live='polite'
							aria-relevant='all'
							onChange={(e) => {
								const val = e.target.value;
								if (!isOpen) openOptionsMenu();
								if (val && searchElRef.current) {
									searchElRef.current.value = val;
								}
								handleSearch();
							}}
							onKeyDown={handleInputKeyDown}
						/>
						{clearStatus && (
							<span className='sr-only'>
								{clearStatus}
							</span>
						)}
						<span
							className={`${styles['select-buttons']} ${
								disabled
									? styles['select-buttons-disabled']
									: ''
							}`}
						>
							{isClearable &&
								selectElRef.current?.value !== '' &&
								selectElRef.current?.value !==
									undefined && (
									<>
										<button
											ref={clearButtonRef}
											className={
												styles['clear-button']
											}
											tabIndex={0}
											disabled={disabled}
											aria-label='Clear Selected'
											onClick={(e) => {
												handleClearInput(e);
											}}
											onKeyDown={(e) => {
												handleInputKeyDown(e);
											}}
										>
											<Icon
												name='times'
												widthType='inherit'
												iconSize='sm'
											/>
										</button>
										<span
											className={
												styles[
													'button-line-break'
												]
											}
										/>
									</>
								)}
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
						</span>
					</div>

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
									aria-label={
										selectElRef.current?.value ===
										option.value
											? `${option.label} selected`
											: option.label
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
