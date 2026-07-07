import React, { useEffect, useState } from 'react';
import DropdownInput from '../../DropdownInput';
import SearchInput from '../../SearchInput';
import styles from './LocationControl.module.css';
const LocationControl = ({ uiControl: _uiControl, title: _title, value, onChange, ...otherProps }) => {
    const props = { ...otherProps };
    const val = value;
    const handler = onChange;
    const [distance, setDistance] = useState((val === null || val === void 0 ? void 0 : val.distance) || '');
    const [address, setAddress] = useState((val === null || val === void 0 ? void 0 : val.address) || '');
    useEffect(() => {
        handler === null || handler === void 0 ? void 0 : handler({
            distance,
            address,
        });
    }, [handler, distance, address]);
    useEffect(() => {
        setDistance((val === null || val === void 0 ? void 0 : val.distance) || '');
        setAddress((val === null || val === void 0 ? void 0 : val.address) || '');
    }, [val]);
    return (React.createElement("div", { className: styles['location-control'] },
        React.createElement(DropdownInput, { defaultValue: distance, onChange: (e) => setDistance(e.target.value), ...props.distance }),
        React.createElement(SearchInput, { value: address, onChange: (e) => setAddress(e.target.value), ...props.address })));
};
export default LocationControl;
