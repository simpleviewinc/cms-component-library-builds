import React from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import FavoriteButton from '../../FavoriteButton';
import ShareButton from '../../ShareButton';
import styles from '../TrailDetail.module.css';
const TrailCta = ({ id, shareButtonProps = {
    colorVariant: 'dark',
    popoverArgs: {
        placement: {
            anchor: 'relative',
            position: 'bottom',
            alignment: 'end',
            gap: 5,
        },
        dismiss: 'auto',
    },
}, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['trail-cta', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    let favoritesData;
    if (id) {
        favoritesData = {
            id,
            type: 'trail',
        };
    }
    return (React.createElement(ErrorBoundary, { name: 'Trail CTA' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            favoritesData && (React.createElement(FavoriteButton, { favoritesData: favoritesData })),
            React.createElement(ShareButton, { ...shareButtonProps }))));
};
export default TrailCta;
