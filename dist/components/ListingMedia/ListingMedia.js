import React, { useState, useEffect } from 'react';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image';
import FavoriteButton from '../FavoriteButton';
import ListingMediaSlider from './ListingMediaSlider';
import { WrapLink } from '../Link';
import ErrorBoundary from '../ErrorBoundary';
import styles from './ListingMedia.module.css';
/**
 * The `ListingMedia` component renders an image with a controlled aspect ratio, as well as a favorites button, if needed. This is primarily used LEO listings.
 */
const ListingMedia = ({ assets, hasTripBuilder = false, link = undefined, favBtnPadding = 16, favoritesData, className = '', ref, ...otherProps }) => {
    const [arrowsVisible, setArrowsVisible] = useState(false);
    const classes = getClasses({
        classes: ['listing-img-cont', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    useEffect(() => {
        const handleKeyUp = (e) => {
            const targetButton = e.target;
            if (e.key === 'Tab' &&
                targetButton.hasAttribute('data-btn-direction') &&
                !targetButton.hasAttribute('disabled')) {
                setArrowsVisible(true);
            }
            else if (e.key === 'Tab' &&
                e.shiftKey &&
                !targetButton.hasAttribute('data-btn-direction')) {
                setArrowsVisible(false);
            }
            else if ((e.key === ' ' || e.key === 'Enter') &&
                targetButton.hasAttribute('data-btn-direction')) {
                setArrowsVisible(true);
            }
            else if (e.key !== 'Shift') {
                setArrowsVisible(false);
            }
        };
        document.addEventListener('keyup', handleKeyUp);
        return () => {
            document.removeEventListener('keyup', handleKeyUp);
        };
    }, []);
    const handleMouseLeave = () => {
        setArrowsVisible(false);
    };
    return (React.createElement(ErrorBoundary, { name: 'Listing Media' },
        React.createElement("div", { className: `${classes} ${arrowsVisible === true && styles.visible}`, style: {
                '--image-padding': `${favBtnPadding}px`,
            }, onMouseLeave: handleMouseLeave, ref: ref, ...otherProps },
            !!hasTripBuilder && favoritesData && (React.createElement(FavoriteButton, { className: styles['favorites-button'], favoritesData: favoritesData })),
            assets.length > 1 && (React.createElement(ListingMediaSlider, null, assets.map((asset) => (React.createElement("div", { key: `${asset.id}`, "data-alt-tag": asset.altText },
                React.createElement(WrapLink, { className: styles['image-wraplink'], link: link, "aria-hidden": true, tabIndex: -1 },
                    React.createElement(Image, { className: styles['listing-image'], ...asset }))))))),
            assets.length === 1 && (React.createElement(WrapLink, { className: styles['image-wraplink'], link: link, "aria-hidden": true, tabIndex: -1 },
                React.createElement(Image, { className: styles['listing-image'], id: `${assets[0].id}`, sources: assets[0].sources, defaultSource: assets[0].defaultSource, altText: assets[0].altText, loading: assets[0].loading || 'lazy' }))))));
};
export default ListingMedia;
