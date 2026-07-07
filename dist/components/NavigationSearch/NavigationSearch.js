import React, { useId, useRef, useEffect } from 'react';
import { faSearch, faXmarkLarge, } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { useToggle } from '../../hooks';
import Icon from '../Icon';
import SearchInput from '../SearchInput';
import styles from './NavigationSearch.module.css';
/**
 * The Navigation Search component is used in desktop header navigations to hide a search input until the user toggles it.
 *
 * CSS variables used:
 * - `--nav-search-space-bottom`: space below the toggle (🔍) button; used to position the search input container
 * - `--nav-search-space-right`: space to the right of the toggle (🔍) button; used to position the search input container
 * - `--search-toggle-color-override`: Overrides the toggle (🔍) button icon color
 */
const NavigationSearch = ({ searchInputRef = undefined, searchValue, searchOnChange, searchName = 'site-search', showSearchSubmitButton = false, className = '', ref, ...otherProps }) => {
    const [isOpen, toggleIsOpen] = useToggle();
    const classes = getClasses({
        classes: [
            'nav-search',
            isOpen ? 'active' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const searchContainerRef = useRef(null);
    const id = `nav-search-${useId()}`;
    useEffect(() => {
        const searchContainer = searchContainerRef === null || searchContainerRef === void 0 ? void 0 : searchContainerRef.current;
        function handleSearchContainerTransitionEnd() {
            var _a;
            if (isOpen)
                (_a = searchInputRef === null || searchInputRef === void 0 ? void 0 : searchInputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        }
        searchContainer === null || searchContainer === void 0 ? void 0 : searchContainer.addEventListener('transitionend', handleSearchContainerTransitionEnd);
        return () => {
            searchContainer === null || searchContainer === void 0 ? void 0 : searchContainer.removeEventListener('transitionend', handleSearchContainerTransitionEnd);
        };
    }, [isOpen, searchInputRef]);
    useEffect(() => {
        function handleEscape(event) {
            const escape = event.key === 'Escape';
            if (!escape || !isOpen)
                return;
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
    return (React.createElement(ErrorBoundary, { name: 'NavigationSearch' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement("button", { className: styles['search-toggle'], "aria-label": `${isOpen ? 'hide' : 'show'} search`, "aria-controls": id, "aria-expanded": isOpen, "aria-haspopup": 'true', onClick: handleNavSearchToggle, type: 'button' },
                React.createElement(Icon, { def: faSearch, className: styles['open-icon'], iconSize: 'md', "aria-hidden": 'true' }),
                React.createElement(Icon, { def: faXmarkLarge, className: styles['close-icon'], iconSize: 'md', "aria-hidden": 'true' })),
            React.createElement("div", { className: styles['search-container'], ref: searchContainerRef, id: id },
                React.createElement(SearchInput, { className: styles['search-input'], ref: searchInputRef, label: 'Search', name: searchName, placeholder: 'Search...', labelHidden: true, value: searchValue, onChange: searchOnChange, showSearchSubmitButton: showSearchSubmitButton })))));
};
export default NavigationSearch;
