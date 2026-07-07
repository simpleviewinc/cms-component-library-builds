import React, { useEffect, useRef, useState } from 'react';
import SliderInput from '../../SliderInput';
const SliderControl = ({ title: _title, uiControl: _uiControl, value, onChange, ...otherProps }) => {
    const props = { ...otherProps };
    const defaultValue = value;
    const handler = onChange;
    const [startValue, setStartValue] = useState((defaultValue === null || defaultValue === void 0 ? void 0 : defaultValue.startingValue) || 0);
    const [endValue, setEndValue] = useState((defaultValue === null || defaultValue === void 0 ? void 0 : defaultValue.endingValue) || 100);
    const prevStartValue = useRef(startValue);
    const prevEndValue = useRef(endValue);
    useEffect(() => {
        if (prevStartValue.current !== startValue ||
            prevEndValue.current !== endValue) {
            handler === null || handler === void 0 ? void 0 : handler({
                startingValue: startValue,
                endingValue: endValue,
            });
            prevStartValue.current = startValue;
            prevEndValue.current = endValue;
        }
    }, [startValue, endValue, handler]);
    return (React.createElement(SliderInput, { startingValue: startValue, endingValue: endValue, setStartingValue: setStartValue, setEndingValue: setEndValue, ...props }));
};
export default SliderControl;
