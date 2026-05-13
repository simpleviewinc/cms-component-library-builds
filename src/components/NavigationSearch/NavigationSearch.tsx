import React, { useId, useRef, useEffect } from 'react';
import {
	faSearch,
	faXmarkLarge,
} from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { useToggle } from '../../hooks';
import Icon from '../Icon';
import SearchInput from '../SearchInput';
import styles from './NavigationSearch.module.css';

export type NavigationSearchProps = {
	/**
	 * Custom ref to be applied to the search input. Can be used to grab the input value.
	 */
	searchInputRef?: React.RefObject<HTMLInputElement | null>;
	/**
	 * Value for the search input.
	 */
	searchValue?: string;
	/**
	 * onChange handler for the search input.
	 */
	searchOnChange?: React.ChangeEventHandler<HTMLInputElement>;
	/**
	 * Name of the search input field. Defaults to `'site-search'`.
	 */
	searchName?: string;
	/**
	 * The option to hide or display the search submit button.
	 */
	showSearchSubmitButton?: boolean;
} & SVComponentWithRef;

/**
 * The Navigation Search component is used in desktop header navigations to hide a search input until the user toggles it.
 *
 * CSS variables used:
 * - `--nav-search-space-bottom`: space below the toggle (🔍) button; used to position the search input container
 * - `--nav-search-space-right`: space to the right of the toggle (🔍) button; used to position the search input container
 * - `--search-toggle-color-override`: Overrides the toggle (🔍) button icon color
 */
const NavigationSearch = ({
	searchInputRef = undefined,
	searchValue,
	searchOnChange,
	searchName = 'site-search',
	showSearchSubmitButton = false,
	className = '',
	ref,
	...otherProps
}: NavigationSearchProps) => {
	const [isOpen, toggleIsOpen] = useToggle();
	const classes = getClasses({
		classes: [
			'nav-search',
			isOpen ? 'active' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const searchContainerRef = useRef<HTMLDivElement | null>(null);
	const id = `nav-search-${useId()}`;

	useEffect(() => {
		const searchContainer = searchContainerRef?.current;

		function handleSearchContainerTransitionEnd() {
			if (isOpen) searchInputRef?.current?.focus();
		}

		searchContainer?.addEventListener(
			'transitionend',
			handleSearchContainerTransitionEnd,
		);

		return () => {
			searchContainer?.removeEventListener(
				'transitionend',
				handleSearchContainerTransitionEnd,
			);
		};
	}, [isOpen, searchInputRef]);

	useEffect(() => {
		function handleEscape(event: KeyboardEvent) {
			const escape = event.key === 'Escape';

			if (!escape || !isOpen) return;

			toggleIsOpen();
		}

		document.addEventListener('keyup', handleEscape);

		return () => {
			document.removeEventListener('keyup', handleEscape);
		};
	}, [isOpen, toggleIsOpen]);

	function handleNavSearchToggle() {
		toggleIsOpen();
	}

	return (
		<ErrorBoundary name='NavigationSearch'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				<button
					className={styles['search-toggle']}
					aria-label={`${isOpen ? 'hide' : 'show'} search`}
					aria-controls={id}
					aria-expanded={isOpen}
					aria-haspopup='true'
					onClick={handleNavSearchToggle}
					type='button'
				>
					<Icon
						def={faSearch}
						className={styles['open-icon']}
						iconSize='md'
						aria-hidden='true'
					/>
					<Icon
						def={faXmarkLarge}
						className={styles['close-icon']}
						iconSize='md'
						aria-hidden='true'
					/>
				</button>

				<div
					className={styles['search-container']}
					ref={searchContainerRef}
					id={id}
				>
					<SearchInput
						className={styles['search-input']}
						ref={searchInputRef}
						label='Search'
						name={searchName}
						placeholder='Search...'
						labelHidden
						value={searchValue}
						onChange={searchOnChange}
						showSearchSubmitButton={showSearchSubmitButton}
					/>
				</div>
			</div>
		</ErrorBoundary>
	);
};

export default NavigationSearch;
