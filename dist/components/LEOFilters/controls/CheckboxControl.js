import React from 'react';
import Checkbox from '../../Checkbox';
const CheckboxControl = ({ uiControl: _uiControl, title, value, onChange, ...otherProps }) => {
    const props = { ...otherProps };
    const values = value;
    const handler = onChange;
    return (React.createElement("fieldset", null,
        React.createElement("legend", { className: 'sr-only' }, title), values === null || values === void 0 ? void 0 :
        values.map((item) => (React.createElement(Checkbox, { label: item.label, name: item.name, key: item.name + String(item.value || false), hint: item === null || item === void 0 ? void 0 : item.hint, checked: !!item.value, onChange: (e) => {
                const newValues = [...values];
                newValues[values.indexOf(item)] = {
                    ...item,
                    value: e.target.checked,
                };
                handler === null || handler === void 0 ? void 0 : handler(newValues);
            }, ...props })))));
};
export default CheckboxControl;
