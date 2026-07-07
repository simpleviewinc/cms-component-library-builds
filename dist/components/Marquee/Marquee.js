import React from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Marquee.module.css';
var MarqueeStyleVariants;
(function (MarqueeStyleVariants) {
    MarqueeStyleVariants["variant1"] = "marquee-variant1";
    MarqueeStyleVariants["variant2"] = "marquee-variant2";
    MarqueeStyleVariants["variant3"] = "marquee-variant3";
    MarqueeStyleVariants["variant4"] = "marquee-variant4";
    MarqueeStyleVariants["variant5"] = "marquee-variant5";
    MarqueeStyleVariants["variant6"] = "marquee-variant6";
    MarqueeStyleVariants["variant7"] = "marquee-variant7";
    MarqueeStyleVariants["variant8"] = "marquee-variant8";
    MarqueeStyleVariants["billboard1"] = "billboard-variant1";
    MarqueeStyleVariants["billboard2"] = "billboard-variant2";
    MarqueeStyleVariants["billboard3"] = "billboard-variant3";
    MarqueeStyleVariants["billboard4"] = "billboard-variant4";
    MarqueeStyleVariants["billboard5"] = "billboard-variant5";
    MarqueeStyleVariants["mosaic1"] = "mosaic-variant1";
    MarqueeStyleVariants["mosaic2"] = "mosaic-variant2";
})(MarqueeStyleVariants || (MarqueeStyleVariants = {}));
/**
 * The Marquee component accepts any children and arranges them into a grid whose layout is determined by the `variant` prop.
 */
const Marquee = ({ as, variant = 'variant1', className = '', children, ...otherProps }) => {
    const Component = as || 'div';
    const classes = getClasses({
        classes: [
            'marquee',
            `${variant}`,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Marquee' },
        React.createElement(Component, { className: classes, ...otherProps }, children)));
};
export default Marquee;
