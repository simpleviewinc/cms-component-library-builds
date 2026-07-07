import React from 'react';
import InputToggle from '../../InputToggle';
const ToggleControl = ({ uiControl: _uiControl, title: _title, value, onChange, ...otherProps }) => {
    const props = { ...otherProps };
    const val = value;
    const handler = onChange;
    return (React.createElement(InputToggle, { defaultChecked: !!val, onChange: (e) => handler === null || handler === void 0 ? void 0 : handler(!!e.target.checked), ...props }));
};
export default ToggleControl;
