import React from 'react';
import TextareaInput from '../../TextareaInput';
const TextareaControl = ({ uiControl: _uiControl, title: _title, value, onChange, ...otherProps }) => {
    const props = { ...otherProps };
    const val = value;
    const handler = onChange;
    return (React.createElement(TextareaInput, { defaultValue: val, onChange: (e) => handler === null || handler === void 0 ? void 0 : handler(e.target.value), ...props }));
};
export default TextareaControl;
