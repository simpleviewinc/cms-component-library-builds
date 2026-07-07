import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Rows from '../Rows';
import SearchInput from '../SearchInput';
import styles from './Page404.module.css';
/**
 * Page content to display when the user navigates to a non-existing url.
 */
const Page404 = ({ title, subtitle, rowProps, searchQuery, onSearchQueryChange, searchProps, className = '', ref, ...otherProps }) => {
    var _a, _b, _c, _d, _e, _f;
    const classes = getClasses({
        classes: ['page-404', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Page404' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement("div", { className: styles['content-wrapper'] },
                React.createElement("h1", { className: styles.title }, `${title || 'Page Not Found'}`),
                subtitle && (React.createElement("p", { className: styles.subtitle }, subtitle)),
                (onSearchQueryChange || searchProps) && (React.createElement(SearchInput, { name: (_a = searchProps === null || searchProps === void 0 ? void 0 : searchProps.name) !== null && _a !== void 0 ? _a : 'search', label: (_b = searchProps === null || searchProps === void 0 ? void 0 : searchProps.label) !== null && _b !== void 0 ? _b : 'Search', placeholder: (_c = searchProps === null || searchProps === void 0 ? void 0 : searchProps.placeholder) !== null && _c !== void 0 ? _c : 'Search', labelHidden: (_d = searchProps === null || searchProps === void 0 ? void 0 : searchProps.labelHidden) !== null && _d !== void 0 ? _d : true, onChange: (e) => {
                        var _a, _b;
                        return (_b = (_a = searchProps === null || searchProps === void 0 ? void 0 : searchProps.onChange) === null || _a === void 0 ? void 0 : _a.call(searchProps, e)) !== null && _b !== void 0 ? _b : onSearchQueryChange === null || onSearchQueryChange === void 0 ? void 0 : onSearchQueryChange(e.currentTarget.value);
                    }, defaultValue: (_f = (_e = searchProps === null || searchProps === void 0 ? void 0 : searchProps.defaultValue) !== null && _e !== void 0 ? _e : searchQuery) !== null && _f !== void 0 ? _f : '' }))),
            rowProps && (React.createElement("div", { className: styles['row-wrapper'] },
                React.createElement(Rows, { ...rowProps }))))));
};
export default Page404;
