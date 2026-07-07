import React, { useState, useEffect } from 'react';
import { getClasses } from '../../../lib/componentLib';
import ErrorBoundary from '../../ErrorBoundary';
import styles from './ActiveSlideIndicator.module.css';
/**
 * The slide indicator component is intended to visually display a slide position and is not navigation.
 */
const ActiveSlideIndicator = ({ className = '', size = 'small', activeSlide, totalSlides, colorVariant = 'light', setActiveSlide, handleIndicatorClick, ref: forwardedRef, ...props }) => {
    let activeSlideNum = activeSlide;
    const [dotTranslateValue, setDotTranslateValue] = useState(0);
    if (process.env.NODE_ENV !== 'production') {
        // Throw an error if activeSlide is out of bounds
        if (activeSlide < 0) {
            // eslint-disable-next-line no-console
            console.warn('ActiveSlide: Active slide cannot be a negative number. ActiveSlide will be set to 0 instead.');
            activeSlideNum = 0;
        }
        if (activeSlide >= totalSlides) {
            // eslint-disable-next-line no-console
            console.warn(`ActiveSlide: Active slide cannot be a number greater than the total slide count. ActiveSlide will be set to ${totalSlides - 1}`);
            activeSlideNum = totalSlides - 1;
        }
    }
    const classes = getClasses({
        classes: [
            'slide-indicator',
            size,
            colorVariant,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const getClassVisibility = (currSlide) => {
        if (totalSlides <= 5) {
            return 'visible';
        }
        if (activeSlideNum < 3 && currSlide < 5) {
            return 'visible';
        }
        if (activeSlideNum > totalSlides - 4 &&
            currSlide > totalSlides - 6) {
            return 'visible';
        }
        if (currSlide >= activeSlideNum - 2 &&
            currSlide <= activeSlideNum + 2) {
            return 'visible';
        }
        return 'hidden';
    };
    const handleClick = (e) => {
        var _a;
        if (handleIndicatorClick) {
            handleIndicatorClick(e);
        }
        else {
            const targetEl = e.target;
            if (setActiveSlide) {
                setActiveSlide(Number((_a = targetEl.dataset) === null || _a === void 0 ? void 0 : _a.slideNum));
            }
        }
    };
    const renderDots = () => {
        const dots = [];
        let slides = 0;
        while (slides < totalSlides && slides >= 0) {
            const classVisibility = getClassVisibility(slides);
            dots.push(
            // The dots are not keyboard naviagable as we determined
            // that would not provide a equal or enhanced user experience.
            // As such, the 'span.dot-wrapper' is not actually keyboard interactive.
            React.createElement("span", { key: `indicator-dot-${slides}-${new Date()}`, className: `${styles['dot-wrapper']} ${styles[classVisibility]} ${slides === activeSlideNum && styles.active}`, "data-slide-num": slides, "aria-label": size === 'large'
                    ? `Slide ${slides + 1} of ${totalSlides}`
                    : undefined, "aria-hidden": classVisibility === 'hidden', role: size === 'large' ? 'button' : '', onClick: size === 'large'
                    ? (e) => handleClick(e)
                    : undefined, 
                // onKeyDown included to prevent Axe A11y errors
                onKeyDown: size === 'large'
                    ? (e) => {
                        if (e.key === 'Enter' ||
                            e.key === ' ' ||
                            e.key === 'Space') {
                            handleClick(e);
                        }
                    }
                    : undefined },
                React.createElement("span", { className: styles.dot })));
            slides += 1;
        }
        return dots;
    };
    useEffect(() => {
        const getTranslateValue = (slide) => {
            if (totalSlides <= 5) {
                return 0;
            }
            if (slide <= 2) {
                return 0;
            }
            if (slide > totalSlides - 3) {
                return totalSlides - 5;
            }
            return slide - 2;
        };
        const translateDot = getTranslateValue(activeSlideNum);
        setDotTranslateValue(translateDot);
    }, [activeSlideNum, totalSlides]);
    return (React.createElement(ErrorBoundary, { name: 'ActiveSlideIndicator' },
        React.createElement("div", { ref: forwardedRef, className: classes, ...props, style: {
                '--dot-container-count': totalSlides >= 5 ? 5 : totalSlides,
                '--dot-active-slide': activeSlideNum,
                '--dot-translate-value': `${dotTranslateValue}`,
            } },
            React.createElement("div", { className: styles['contained-wrapper'] },
                React.createElement("div", { className: styles['dot-container'] }, renderDots())))));
};
export default ActiveSlideIndicator;
