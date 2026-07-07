import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { WrapLink } from '../Link';
import styles from './Weather.module.css';
/**
 * The Weather component displays weather information and optionally links to an external website.
 */
const Weather = ({ link, currentWeather, className = '', ref, ...args }) => {
    var _a, _b;
    const classes = getClasses({
        classes: ['weather', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    if (!currentWeather) {
        if (typeof process !== 'undefined' &&
            ((_a = process === null || process === void 0 ? void 0 : process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
            /* eslint-disable-next-line no-console */
            console.error('Weather: No weather data provided');
        }
        return null;
    }
    const isUrl = (icon) => {
        try {
            const url = new URL(icon);
            return (url.protocol === 'http:' || url.protocol === 'https:');
        }
        catch (_a) {
            return false;
        }
    };
    return (React.createElement(ErrorBoundary, { fallback: React.createElement("div", null) },
        React.createElement("div", { ref: ref, className: classes, ...args },
            React.createElement(WrapLink, { className: styles.inner, link: link },
                isUrl(currentWeather.icon) ? (React.createElement("img", { className: styles.icon, src: currentWeather === null || currentWeather === void 0 ? void 0 : currentWeather.icon, alt: '', "aria-hidden": 'true' })) : (React.createElement("i", { className: currentWeather.icon, "aria-hidden": 'true' })),
                React.createElement("span", { className: styles.text },
                    React.createElement("span", { className: 'sr-only' },
                        "Weather, currently",
                        ' '), currentWeather === null || currentWeather === void 0 ? void 0 :
                    currentWeather.temp,
                    "\u00B0",
                    React.createElement("span", { className: 'sr-only' },
                        ", ", (_b = currentWeather === null || currentWeather === void 0 ? void 0 : currentWeather.condition) === null || _b === void 0 ? void 0 :
                        _b.text))))));
};
export default Weather;
