import React, { Suspense, useEffect, useState, useId, } from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import rowComponentMap from './rowComponentMap';
import styles from './Rows.module.css';
import loadStyles from './RowDynamicModulesImport';
export const maxSlideCount = {
    card: 5,
    cover: 4,
    tidbit: 4,
    tile: 7,
    iconTile: 7,
    postcard: 3,
    imageTidbit: 3,
    iconTidbit: 3,
    dateTidbit: 3,
};
/**
 * Takes an array of data and renders it as a row of components
 * of given `componentType`. It also can optionally render a heading area
 * with title and button.
 *
 * Each `componentType` has a maximum supported number of slides, if more
 * slides than that are provided, they will be truncated.
 */
const Rows = ({ className = '', rowTitle, rowHeading = 2, rowLink, rowLinkEndIcon = {
    def: faChevronRight,
    iconSize: 'sm',
}, rowButtonName: buttonLabel = 'View All', dataArray, componentType, fullwidth, ref, ...args }) => {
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
    const filteredData = dataArray.slice(0, maxSlideCount[componentType]);
    const Component = rowComponentMap[componentType
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ];
    if (!Component ||
        filteredData.length === 0 ||
        dataArray.length === 0) {
        return React.createElement("div", null);
    }
    const classes = getClasses({
        classes: [
            'rows',
            fullwidth ? 'full-width' : 'contained-width',
            componentType,
            `slide-count-${filteredData.length}`,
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
    const rowWrapperClasses = [
        styles['row-wrapper'],
        additionalStyles === null || additionalStyles === void 0 ? void 0 : additionalStyles['row-wrapper'],
        styles['container-wrapper'],
    ];
    return (React.createElement(ErrorBoundary, { name: `Row ${componentType}` },
        React.createElement("div", { ref: ref, className: classes, ...args },
            React.createElement(CollectionHeader, { title: rowTitle, heading: rowHeading, link: rowLink, linkEndIcon: rowLinkEndIcon, buttonName: buttonLabel, separator: componentType === 'tidbit' }),
            React.createElement("div", { className: rowWrapperClasses.join(' ') },
                React.createElement(Suspense, { fallback: React.createElement("div", null) }, filteredData.map((datum, index) => (React.createElement("div", { className: styles['container-root'], key: `${ID}-${'id' in datum ? datum.id : index}` }, React.createElement(Component, {
                    className: styles['component-container'],
                    ...datum,
                })))))))));
};
export default Rows;
