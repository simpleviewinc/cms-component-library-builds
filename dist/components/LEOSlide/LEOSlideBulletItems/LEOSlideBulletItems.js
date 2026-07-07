import React from 'react';
import AmenityLabel from '../../AmenityLabel';
const LEOSlideBulletItems = ({ className, bulletItems, }) => {
    if (!bulletItems.length) {
        return null;
    }
    return (React.createElement("div", { className: className }, bulletItems.slice(0, 3).map(({ value, id, icon }) => (React.createElement(AmenityLabel, { "aria-hidden": 'false', key: id, title: value, icon: icon })))));
};
export default LEOSlideBulletItems;
