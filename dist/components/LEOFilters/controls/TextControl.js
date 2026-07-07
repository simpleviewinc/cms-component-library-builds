import React from 'react';
import TextInput from '../../TextInput';
const TextControl = ({ uiControl: _uiControl, title: _title, value, onChange, ...otherProps }) => {
    const props = { ...otherProps };
    const val = value;
    const handler = onChange;
    return (React.createElement(TextInput, { defaultValue: val, onChange: (e) => handler === null || handler === void 0 ? void 0 : handler(e.target.value), ...props }));
};
export default TextControl;
