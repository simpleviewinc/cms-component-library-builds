import React, { useState, useEffect, useRef, useMemo, lazy, Suspense, } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import styles from './SliderInput.module.css';
/**
 * Slider Inputs allow users to select a range of data points. They’re useful for dynamic filtering of data.
 *
 * All native `input` props passed in will be applied to the input element
 */
const SliderInput = ({ id, label, startName, endName, variant = 'none', min = '0', max = '100', startingValue = 0, endingValue = 100, prefix = '', suffix = '', hint, className = '', minGap = 20, step = 1, showLabel = true, controlledStartingValue, controlledEndingValue, showInputs, maxInputText = '', minInputText = '', setStartingValue, setEndingValue, ref, ...args }) => {
    const classes = getClasses({
        classes: [
            'slider-input',
            variant,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const ID = id || `slider-input-${Math.random()}`;
    const STARTNAME = startName || `${ID}-minimum`;
    const ENDNAME = endName || `${ID}-maximum`;
    const MAX = typeof max === 'number' ? max : Number(max);
    const MIN = typeof min === 'number' ? min : Number(min);
    let END = endingValue;
    let START = startingValue;
    if (process.env.NODE_ENV !== 'production') {
        if (!label) {
            // eslint-disable-next-line no-console
            console.error('You must provide a `label` prop to the SliderInput component.');
        }
        if (!id) {
            // eslint-disable-next-line no-console
            console.error(`An 'id' prop must be provided to the SliderInput component. id has been set to a generic ID: ${ID}.`);
        }
        if (!startName) {
            // eslint-disable-next-line no-console
            console.error(`You must provide a 'startName' prop to the SliderInput component. startName has been set to: ${STARTNAME}.`);
        }
        if (!endName) {
            // eslint-disable-next-line no-console
            console.error(`You must provide a 'endName' prop to the SliderInput component. endName has been set to: ${ENDNAME}.`);
        }
        if (endingValue > MAX) {
            END = MAX;
            // eslint-disable-next-line no-console
            console.error(`The endingValue cannot be greater than the max value. endingValue has been set to ${END}.`);
        }
        if (startingValue < MIN) {
            START = MIN;
            // eslint-disable-next-line no-console
            console.error(`The startingValue cannot be less than the min value. startingValue has been set to ${START}.`);
        }
        if (MAX < MIN) {
            // eslint-disable-next-line no-console
            console.error(`The min value must be less than the max value.`);
        }
    }
    const SliderNumberInput = useMemo(() => {
        return lazy(() => import('./lib/SliderNumberInput'));
    }, []);
    const slider1Ref = useRef(null);
    const slider2Ref = useRef(null);
    const topStartTooltipRef = useRef(null);
    const topEndTooltipRef = useRef(null);
    const bottomStartTooltipRef = useRef(null);
    const bottomEndTooltipRef = useRef(null);
    const [startValue, setStartValue] = useState(controlledStartingValue || START);
    const [endValue, setEndValue] = useState(controlledEndingValue || END);
    const [startTooltipWidth, setStartTooltipWidth] = useState(0);
    const [endTooltipWidth, setEndTooltipWidth] = useState(0);
    useEffect(() => {
        if (controlledStartingValue !== undefined) {
            setStartValue(controlledStartingValue);
        }
        if (controlledEndingValue !== undefined) {
            setEndValue(controlledEndingValue);
        }
    }, [controlledStartingValue, controlledEndingValue]);
    useEffect(() => {
        const startTooltip = topStartTooltipRef.current || bottomStartTooltipRef.current;
        const endTooltip = topEndTooltipRef.current || bottomEndTooltipRef.current;
        if (startTooltip && endTooltip) {
            setStartTooltipWidth(startTooltip.getBoundingClientRect().width);
            setEndTooltipWidth(endTooltip.getBoundingClientRect().width);
        }
    }, [startValue, endValue]);
    const handleStartChange = (e) => {
        var _a;
        const newStartValue = Number((_a = e.target) === null || _a === void 0 ? void 0 : _a.value);
        const newEndValue = newStartValue + minGap;
        if (newEndValue <= endValue) {
            setStartValue(newStartValue);
            if (setStartingValue) {
                setStartingValue(newStartValue);
            }
        }
        else {
            const adjustedStartValue = endValue - minGap;
            setStartValue(adjustedStartValue);
            if (setStartingValue) {
                setStartingValue(adjustedStartValue);
            }
            if (setEndingValue) {
                setEndingValue(endValue);
            }
        }
    };
    const handleEndChange = (e) => {
        var _a;
        const newEndValue = Number((_a = e.target) === null || _a === void 0 ? void 0 : _a.value);
        const newStartValue = newEndValue - minGap;
        if (newEndValue > MAX) {
            setEndValue(MAX);
            if (setEndingValue) {
                setEndingValue(MAX);
            }
        }
        else if (newStartValue >= startValue) {
            setEndValue(newEndValue);
            if (setEndingValue) {
                setEndingValue(newEndValue);
            }
        }
        else {
            const adjustedEndValue = startValue + minGap;
            setEndValue(adjustedEndValue);
            if (setEndingValue) {
                setEndingValue(adjustedEndValue);
            }
        }
    };
    const startTooltipPlacement = ((startValue - MIN) * 100) / (MAX - MIN);
    const thumbSize = 24;
    const endTooltipPlacement = ((MAX - endValue) * 100) / (MAX - MIN);
    // styling to correct tooltip and label positioning in relation to slider thumbs.
    const styleTopStart = {
        left: `calc(${startTooltipPlacement}% + (${thumbSize / 2 -
            startTooltipWidth / 2 -
            startTooltipPlacement * 0.25}px))`,
    };
    const styleTopEnd = {
        right: `calc(${endTooltipPlacement}% + (${thumbSize / 2 -
            endTooltipWidth / 2 -
            endTooltipPlacement * 0.25}px))`,
    };
    const styleBottomStart = {
        left: `calc(${startTooltipPlacement}% + (${1 - startTooltipPlacement * 0.25}px))`,
    };
    const styleBottomEnd = {
        right: `calc(${endTooltipPlacement}% + (${1 - endTooltipPlacement * 0.25}px))`,
    };
    return (React.createElement(ErrorBoundary, { name: 'SliderInput' },
        React.createElement("div", { ref: ref, className: classes, ...args },
            React.createElement("div", { id: ID, className: showLabel ? styles.label : 'sr-only' }, label),
            React.createElement("div", { className: styles['slider-wrapper'], role: 'group', "aria-labelledby": ID },
                React.createElement("div", { className: styles['slider-track'] }),
                React.createElement("div", { className: styles['inactive-track1'], style: {
                        width: `calc(${((startValue - MIN) / (MAX - MIN)) * 100}%)`,
                    } }),
                React.createElement("div", { className: styles['inactive-track2'], style: {
                        width: `calc(${((MAX - endValue) / (MAX - MIN)) * 100}%)`,
                    } }),
                React.createElement("div", { className: styles['slider1-wrapper'] },
                    variant === 'top-floating' && (React.createElement("div", { className: styles['tooltip-wrapper'], style: styleTopStart },
                        React.createElement("span", { ref: topStartTooltipRef, className: styles['tooltip-label1'] },
                            prefix,
                            startValue,
                            suffix))),
                    React.createElement("label", { htmlFor: `${ID}-1`, className: 'sr-only' }, `${label} for the minimum`),
                    React.createElement("input", { ref: slider1Ref, name: STARTNAME, type: 'range', step: step, min: min, max: max, value: startValue, onChange: handleStartChange, "aria-valuenow": startValue, "aria-valuetext": `${prefix} ${startValue} ${suffix}`, "aria-valuemin": MIN, "aria-valuemax": MAX, id: `${ID}-1`, "aria-describedby": hint ? `${ID}-hinttext` : undefined }),
                    variant === 'bottom' && (React.createElement("span", { ref: bottomStartTooltipRef, className: styles['bottom-thumb-label1'], style: styleBottomStart },
                        prefix,
                        startValue,
                        suffix))),
                React.createElement("div", { className: styles['slider2-wrapper'] },
                    variant === 'top-floating' && (React.createElement("div", { className: styles['tooltip-wrapper'], style: styleTopEnd },
                        React.createElement("span", { ref: topEndTooltipRef, className: styles['tooltip-label2'] },
                            prefix,
                            endValue,
                            suffix))),
                    React.createElement("label", { htmlFor: `${ID}-2`, className: 'sr-only' }, `${label} for the maximum`),
                    React.createElement("input", { ref: slider2Ref, name: ENDNAME, type: 'range', step: step, min: min, max: max, value: endValue, onChange: handleEndChange, "aria-valuenow": endValue, "aria-valuetext": `${prefix} ${endValue} ${suffix}`, "aria-valuemin": MIN, "aria-valuemax": MAX, id: `${ID}-2`, "aria-describedby": hint ? `${ID}-hinttext` : undefined }),
                    variant === 'bottom' && (React.createElement("span", { ref: bottomEndTooltipRef, className: styles['bottom-thumb-label2'], style: styleBottomEnd },
                        prefix,
                        endValue,
                        suffix)))),
            !!hint && (React.createElement("span", { id: `${ID}-hinttext`, className: `${styles.hint} ${variant === 'bottom' && styles.bottom}` }, hint)),
            !!showInputs && (React.createElement("div", { className: styles['input-wrapper'] },
                React.createElement(Suspense, { fallback: React.createElement("div", null) },
                    React.createElement(SliderNumberInput, { labelHidden: minInputText === '', label: minInputText, type: 'number', step: step, min: MIN, max: MAX, value: startValue, "aria-valuenow": startValue, "aria-label": `${prefix} ${startValue} ${suffix}`, "aria-valuetext": `${prefix} ${startValue} ${suffix}`, "aria-valuemin": MIN, "aria-valuemax": MAX, prefix: prefix, suffix: suffix, name: `${ID}-min-number-input`, id: `${ID}-min-number-input`, onBlur: (e) => {
                            handleStartChange(e);
                        }, onChange: (e) => {
                            setStartValue(parseFloat(e.target.value));
                        } }),
                    React.createElement(SliderNumberInput, { labelHidden: maxInputText === '', label: maxInputText, type: 'number', step: step, min: MIN, max: MAX, value: endValue, "aria-valuenow": endValue, "aria-label": `${prefix} ${endValue} ${suffix}`, "aria-valuetext": `${prefix} ${endValue} ${suffix}`, "aria-valuemin": MIN, "aria-valuemax": MAX, prefix: prefix, suffix: suffix, name: `${ID}-max-number-input`, id: `${ID}-max-number-input`, onBlur: (e) => {
                            handleEndChange(e);
                        }, onChange: (e) => {
                            setEndValue(parseFloat(e.target.value));
                        } })))))));
};
export default SliderInput;
