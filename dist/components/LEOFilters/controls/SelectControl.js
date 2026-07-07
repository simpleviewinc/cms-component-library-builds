import React from 'react';
import DropdownInput from '../../DropdownInput';
const SelectControl = ({ uiControl: _uiControl, title: _title, value, onChange, ...otherProps }) => {
    const props = { ...otherProps };
    const val = value;
    const handler = onChange;
    return (React.createElement(DropdownInput, { defaultValue: val, onChange: (e) => handler === null || handler === void 0 ? void 0 : handler(e.target.value), ...props }));
};
export default SelectControl;
