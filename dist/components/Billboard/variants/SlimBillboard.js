import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import BillboardLayoutTemplate, { BillboardSlide, } from './BillboardLayoutTemplate';
import styles from '../Billboard.module.css';
const SlimBillboard = ({ data, titleID, heading = 1, photoCredit = undefined, hidePhotoCreditIcon = false, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['billboard-slim', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(BillboardLayoutTemplate, { ref: ref, titleID: titleID, className: classes, ...otherProps },
        React.createElement(BillboardSlide, { data: data, titleID: titleID, heading: heading, photoCredit: photoCredit, hidePhotoCreditIcon: hidePhotoCreditIcon, variant: 'slim' })));
};
export default SlimBillboard;
