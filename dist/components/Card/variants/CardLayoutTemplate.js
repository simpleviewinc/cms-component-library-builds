import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import SlideMedia from '../../SlideMedia';
import PhotoCredit from '../../PhotoCredit';
import styles from '../Card.module.css';
const CardLayoutTemplate = ({ asset, id, link, title, favoritesKey, sponsored, hasTripBuilder, heading = 2, className = '', sticker, credit = undefined, photoCredit = true, hidePhotoCreditIcon = false, children, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            credit !== undefined ? 'photo-credit' : '',
            (asset === null || asset === void 0 ? void 0 : asset.type) === 'video' ? 'default-video' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement("article", { className: classes, ref: ref, ...otherProps },
        sponsored && (React.createElement(Text, { as: 'span', variant: 'textXs', weight: 'medium', className: styles.sponsored }, "Sponsored")),
        React.createElement("div", { className: styles['card-inner'] },
            React.createElement("div", { className: styles.details },
                photoCredit && credit && credit !== '' && (React.createElement(PhotoCredit, { className: styles['card-photo-tag'], hideIcon: hidePhotoCreditIcon, variant: 'contained', title: credit })),
                sticker,
                React.createElement(Text, { className: styles['card-title'], as: `h${heading}`, variant: 'textMd', weight: 'semibold' },
                    React.createElement(WrapLink, { link: link, className: styles['card-link'] }, title)),
                children),
            asset && (React.createElement(SlideMedia, { className: styles['card-img-cont'], asset: asset, favBtnPadding: 28, hasTripBuilder: hasTripBuilder, favoritesData: id && favoritesKey
                    ? {
                        type: favoritesKey,
                        id,
                    }
                    : undefined })))));
};
export default CardLayoutTemplate;
