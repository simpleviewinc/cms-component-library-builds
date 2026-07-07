import React from 'react';
import styles from './Typography.module.css';
import { getClasses } from '../../../lib/componentLib';
import ErrorBoundary from '../../../components/ErrorBoundary';
const Typography = ({ className = '', font = 'font-brand-body', weights = [
    { name: 'regular', value: 400 },
    { name: 'medium', value: 500 },
    { name: 'semibold', value: 600 },
    { name: 'bold', value: 700 },
], sizes = {
    display: ['2xl', 'xl', 'lg', 'md', 'sm', 'xs'],
    text: ['xl', 'lg', 'md', 'sm', 'xs', 'tiny'],
    body: ['xl', 'lg', 'md', 'sm', 'xs', 'tiny'],
}, ...otherProps }) => {
    const classes = getClasses({
        classes: ['typography', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const [fontName, setFontName] = React.useState('');
    const titleRef = React.useRef(null);
    React.useEffect(() => {
        if (typeof window === 'undefined')
            return;
        if (titleRef.current) {
            setFontName(window
                .getComputedStyle(titleRef.current)
                .getPropertyValue('font-family')
                .split(',')[0]);
        }
    }, [titleRef, font, setFontName]);
    return (React.createElement(ErrorBoundary, { name: 'Typography' },
        React.createElement("section", { className: `${classes}`, ...otherProps, style: { fontFamily: `var(--${font})` } },
            React.createElement("div", { className: styles.top },
                React.createElement("div", null,
                    React.createElement("h2", { className: styles.fontname, ref: titleRef },
                        "Typography: ",
                        fontName),
                    React.createElement("p", { className: styles.sample }, "Ag"),
                    React.createElement("p", { className: styles.specimen },
                        "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                        React.createElement("br", null),
                        "abcdefghijklmnopqrstuvwxyz",
                        React.createElement("br", null),
                        "0123456789 !@#$%^&*()")),
                React.createElement("div", null, (Array.isArray(weights) ? weights : []).map((weight) => (React.createElement("div", { key: weight.name, className: styles.weight },
                    React.createElement("p", { style: {
                            fontWeight: `var(--font-weight-${weight.name})`,
                        }, className: styles.specimen }, "Aa"),
                    React.createElement("div", null,
                        React.createElement("p", { className: styles.name }, weight.name
                            .charAt(0)
                            .toUpperCase() +
                            weight.name.slice(1)),
                        React.createElement("p", { className: styles.value },
                            "Font weight: ",
                            weight.value))))))),
            (Array.isArray(Object.keys(sizes))
                ? Object.keys(sizes)
                : []).map((group) => (React.createElement("article", { className: styles.table, key: group },
                React.createElement("h3", { className: styles.heading }, group.charAt(0).toUpperCase() +
                    group.slice(1)),
                (Array.isArray(sizes[group])
                    ? sizes[group]
                    : []).map((size) => (React.createElement(React.Fragment, null,
                    React.createElement("p", { className: styles['row-label'], key: size },
                        group.charAt(0).toUpperCase() +
                            group.slice(1),
                        ' ',
                        size),
                    React.createElement("div", { className: styles.row }, (Array.isArray(weights)
                        ? weights
                        : []).map((weight) => (React.createElement("p", { style: {
                            fontWeight: `var(--font-weight-${weight.name})`,
                            fontSize: `var(--font-size-${group}-${size})`,
                            letterSpacing: `var(--font-letterspacing-${group}-${size})`,
                            lineHeight: `var(--font-lineheight-${group}-${size})`,
                        }, key: weight.name },
                        group
                            .charAt(0)
                            .toUpperCase() +
                            group.slice(1),
                        ' ',
                        size,
                        React.createElement("br", null),
                        React.createElement("br", null),
                        weight.name
                            .charAt(0)
                            .toUpperCase() +
                            weight.name.slice(1))))))))))))));
};
export default Typography;
