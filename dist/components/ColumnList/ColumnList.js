import React, { Suspense, useEffect, useState, useId, } from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import columnListComponentMap from './columnListComponentMap';
import styles from './ColumnList.module.css';
import loadStyles from './ColumnListDynamicModulesImport';
/**
 * Takes an array of data and renders it as a single column of components
 * of given `componentType`. It also can optionally render a heading area
 * with title and button.
 */
const ColumnList = ({ className = '', columnListTitle, columnListHeading = 2, columnListLink, columnListLinkEndIcon = {
    def: faChevronRight,
    iconSize: 'sm',
}, columnListButtonName: buttonLabel = 'View All', dataArray, componentType, fullwidth, ref, ...args }) => {
    var _a;
    const ID = useId();
    const [additionalStyles, setAdditionalStyles] = useState(null);
    useEffect(() => {
        const fetchStyles = async () => {
            const module = await loadStyles(componentType);
            if (module) {
                setAdditionalStyles(module.default);
            }
        };
        fetchStyles();
    }, [componentType]);
    const Component = columnListComponentMap[componentType
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ];
    const classes = getClasses({
        classes: [
            'column-list',
            fullwidth ? 'full-width' : 'contained-width',
            componentType,
            ...className.trim().split(' '),
        ],
        cssModules: additionalStyles
            ? [styles, additionalStyles]
            : [styles],
    });
    if (typeof process !== 'undefined' &&
        ((_a = process === null || process === void 0 ? void 0 : process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
        if (!Component) {
            // eslint-disable-next-line no-console
            console.warn(`The entered componentType is not matching a valid component.`);
        }
        if (dataArray.length <= 0) {
            // eslint-disable-next-line no-console
            console.warn(`There should be at least one slide to render.`);
        }
    }
    if (!Component || dataArray.length === 0) {
        return React.createElement("div", null);
    }
    const columnListWrapperClasses = [
        styles['column-list-wrapper'],
        styles['container-wrapper'],
        additionalStyles === null || additionalStyles === void 0 ? void 0 : additionalStyles['column-list-wrapper'],
    ];
    return (React.createElement(ErrorBoundary, { name: `Column List ${componentType}` },
        React.createElement("div", { ref: ref, className: classes, ...args },
            React.createElement(CollectionHeader, { title: columnListTitle, heading: columnListHeading, link: columnListLink, linkEndIcon: columnListLinkEndIcon, buttonName: buttonLabel }),
            React.createElement(Suspense, { fallback: React.createElement("div", null) },
                React.createElement("div", { className: columnListWrapperClasses.join(' ') }, dataArray.map((datum, index) => (React.createElement("div", { className: styles['container-root'], key: `${ID}-${'id' in datum ? datum.id : index}` }, React.createElement(Component, {
                    className: styles['component-container'],
                    ...datum,
                })))))))));
};
export default ColumnList;
