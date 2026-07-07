import React from 'react';
import { faChevronRight, faGlobe, faLocationDot, } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Icon from '../../Icon';
import Link from '../../Link';
import DifficultySticker, { DifficultyLevel, } from '../../DifficultySticker';
import DateComponent from '../../Date';
import styles from '../TrailDetail.module.css';
const TrailTextDetails = ({ difficulty, title, category, duration, distance, ascent, startDate, endDate, address, link, region, distanceMeasure, ascentMeasure, dateFormat, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['trail-text-details', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const sanitizedDifficulty = difficulty &&
        (Object.keys(DifficultyLevel).includes(difficulty.toLowerCase())
            ? difficulty.toLowerCase()
            : null);
    return (React.createElement(ErrorBoundary, { name: 'Trail Text Details' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement("div", { className: styles['content-header'] },
                !!sanitizedDifficulty && (React.createElement(DifficultySticker, { level: sanitizedDifficulty })),
                title && (React.createElement(Text, { className: styles.title, variant: 'displayXs', weight: 'bold', as: 'h1' }, title)),
                region && (React.createElement(Text, { className: styles.cat, variant: 'textSm', weight: 'medium' }, region)),
                category && (React.createElement(Text, { className: styles.cat, variant: 'textSm', weight: 'medium' }, category.title))),
            React.createElement("div", { className: styles.info },
                React.createElement("div", { className: styles['info-unit'] },
                    distance && (React.createElement(Text, { as: 'div', className: styles['info-text'], variant: 'textSm', weight: 'bold' },
                        React.createElement("span", { className: styles['info-title'] },
                            "Distance:",
                            ' '),
                        `${distance} ${distanceMeasure}`)),
                    duration && (React.createElement(Text, { as: 'div', className: styles['info-text'], variant: 'textSm', weight: 'medium' },
                        React.createElement("span", { className: styles['info-title'] },
                            "Duration:",
                            ' '),
                        `${duration} ${duration === '1' ? 'hour' : 'hours'}`)),
                    ascent && (React.createElement(Text, { as: 'div', className: styles['info-text'], variant: 'textSm', weight: 'medium' },
                        React.createElement("span", { className: styles['info-title'] },
                            "Ascent:",
                            ' '),
                        `${ascent} ${ascentMeasure}`))),
                React.createElement("div", { className: styles['info-about'] },
                    (startDate || endDate) && (React.createElement(Text, { as: 'div', className: styles['info-text'], variant: 'textSm', weight: 'medium' },
                        React.createElement("span", { className: styles['info-title'] },
                            "Best time of year to visit:",
                            ' '),
                        startDate && (React.createElement(DateComponent, { format: dateFormat, date: startDate })),
                        `${startDate && endDate && ' - '}`,
                        endDate && (React.createElement(DateComponent, { format: dateFormat, date: endDate })))),
                    address && (React.createElement(Text, { as: 'div', className: styles['info-address'], variant: 'textSm', weight: 'medium' },
                        React.createElement(Icon, { def: faLocationDot, iconSize: 'md' }),
                        React.createElement("a", { className: styles['contact-link'], href: `//maps.google.com/maps/?daddr=${address}` }, address))),
                    (link === null || link === void 0 ? void 0 : link.url) && (React.createElement(Link, { className: styles.url, to: {
                            url: link.url,
                        }, variant: 'link' },
                        React.createElement(Icon, { def: faGlobe, iconSize: 'md' }),
                        "Visit Website",
                        React.createElement(Icon, { def: faChevronRight, iconSize: 'md' }))))))));
};
export default TrailTextDetails;
