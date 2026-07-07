import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import BillboardLayoutTemplate, { BillboardSlide, } from './BillboardLayoutTemplate';
import Marquee from '../../Marquee';
import styles from '../Billboard.module.css';
const MosaicBillboard = ({ data, titleID, heading = 2, hideSubtitle = false, className = '', ref, ...otherProps }) => {
    const dataArray = data.slice(0, 5);
    const marqueeLayout = `billboard${dataArray.length}`;
    const classes = getClasses({
        classes: [
            'billboard-mosaic',
            `grid-${dataArray.length}`,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(BillboardLayoutTemplate, { ref: ref, titleID: titleID, className: classes, ...otherProps },
        React.createElement(Marquee, { variant: marqueeLayout }, dataArray.map((item, index) => {
            return (React.createElement(BillboardSlide, { key: item.id, titleID: index === 0 ? titleID : undefined, data: item, heading: heading, hideButtonLink: true, hideSubtitle: hideSubtitle, hideDescription: true, variant: 'mosaic', className: `slide-${index + 1}` }));
        }))));
};
export default MosaicBillboard;
