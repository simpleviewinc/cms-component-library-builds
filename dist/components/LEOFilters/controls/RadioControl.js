import React from 'react';
import RadioGroup from '../../RadioGroup';
import RadioButton from '../../RadioButton';
const RadioControl = ({ uiControl: _uiControl, title: _title, value, onChange, clearable, ...otherProps }) => {
    const props = { ...otherProps };
    const valuesArg = value;
    const handler = onChange;
    const [values, setValues] = React.useState(valuesArg);
    const isClearedRef = React.useRef(false);
    const clearSelection = () => {
        isClearedRef.current = true;
        const newVals = [...(values || [])].map((val) => ({
            ...val,
            value: false,
        }));
        setValues(newVals);
        handler === null || handler === void 0 ? void 0 : handler(newVals);
    };
    const handleButtonClick = (e) => {
        const selectedButton = e.target;
        isClearedRef.current = false;
        if (clearable === true &&
            (selectedButton === null || selectedButton === void 0 ? void 0 : selectedButton.ariaChecked) === 'true') {
            clearSelection();
        }
    };
    const handleKeyDown = (e) => {
        const selectedButton = e.target;
        isClearedRef.current = false;
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if (clearable === true &&
                (selectedButton === null || selectedButton === void 0 ? void 0 : selectedButton.ariaChecked) === 'true') {
                clearSelection();
            }
            else {
                const { value: selectedValue } = selectedButton;
                const newVals = [...(values || [])].map((val) => ({
                    ...val,
                    value: val.name === selectedValue || false,
                }));
                setValues(newVals);
                handler === null || handler === void 0 ? void 0 : handler(newVals);
            }
        }
    };
    const handleChange = (e) => {
        const selectedButton = e.target;
        if (isClearedRef.current === false) {
            const { value: selectedValue } = selectedButton;
            let newVals = values;
            newVals = [...(values || [])].map((val) => ({
                ...val,
                value: val.name === selectedValue || false,
            }));
            setValues(newVals);
            handler === null || handler === void 0 ? void 0 : handler(newVals);
        }
    };
    return (React.createElement(RadioGroup, { ...props, onChange: handleChange, onClick: handleButtonClick, onKeyDown: handleKeyDown }, values === null || values === void 0 ? void 0 : values.map((item) => (React.createElement(RadioButton, { label: item.label, id: item.name, value: item.name, key: item.name, hint: item.hint, checked: item.value, disabled: item.disabled, buttonStartIcon: item.buttonStartIcon, buttonEndIcon: item.buttonEndIcon })))));
};
export default RadioControl;
