import React, { useState } from 'react';
import PriceScale from '../../PriceScale';
import Checkbox from '../../Checkbox';
import styles from './PriceScaleControl.module.css';
const PriceScaleControl = ({ uiControl: _uiControl, title, value, onChange, ...otherProps }) => {
    var _a;
    const props = { ...otherProps };
    const valueArg = value;
    const handler = onChange;
    const [values, setValues] = useState(valueArg);
    function handleChange(level) {
        let newValues = [
            ...values,
        ];
        if (!(values === null || values === void 0 ? void 0 : values.includes(level))) {
            newValues = [...newValues, level];
        }
        else {
            newValues = newValues.filter((val) => val !== level);
        }
        handler === null || handler === void 0 ? void 0 : handler(newValues);
        setValues(newValues);
    }
    return (React.createElement("fieldset", null,
        React.createElement("legend", { className: 'sr-only' }, title), (_a = [5, 4, 3, 2, 1]) === null || _a === void 0 ? void 0 :
        _a.map((level) => (React.createElement(Checkbox, { label: `Price: ${level} out of 5`, name: `price-scale-${level}`, key: level, checked: !!(values === null || values === void 0 ? void 0 : values.includes(level)), onChange: () => handleChange(level), ...props },
            React.createElement(PriceScale, { className: styles['click-target'], level: level, variant: 'textMd' }))))));
};
export default PriceScaleControl;
