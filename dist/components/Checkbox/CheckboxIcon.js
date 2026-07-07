import React from 'react';
export const CheckBoxCheckedIcon = ({ size, disabled, }) => {
    let iconSize = 12;
    if (size === 'lg') {
        iconSize = 14;
    }
    return (React.createElement("svg", { xmlns: 'http://www.w3.org/2000/svg', width: iconSize, height: iconSize, viewBox: '0 0 12 12', fill: 'none' },
        React.createElement("path", { d: 'M10 3L4.5 8.5L2 6', stroke: 'white', strokeWidth: disabled ? '2' : '1.6666', strokeLinecap: 'round', strokeLinejoin: 'round' })));
};
export const CheckBoxIndeterminateIcon = ({ size, disabled, }) => {
    let iconSize = 12;
    if (size === 'lg') {
        iconSize = 14;
    }
    return (React.createElement("svg", { xmlns: 'http://www.w3.org/2000/svg', width: iconSize, height: iconSize, viewBox: '0 0 12 12', fill: 'none' },
        React.createElement("path", { d: 'M2.5 6H9.5', stroke: 'white', strokeWidth: disabled ? '2' : '1.6666', strokeLinecap: 'round', strokeLinejoin: 'round' })));
};
