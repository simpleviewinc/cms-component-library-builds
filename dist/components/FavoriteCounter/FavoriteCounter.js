import React from 'react';
import { faHeart } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Link from '../Link';
import Icon from '../Icon';
import { Text } from '../Text';
import styles from './FavoriteCounter.module.css';
/**
 * The Favorite Counter component provides a link to the Favorites page along with a count of the current number of items the user has favorited for their trip. If there are no items favorited, the link is removed.
 */
const FavoriteCounter = ({ className = '', numberOfFavorites = 0, favoritesPageUrl = '/tripbuilder/', icon = {
    def: faHeart,
    iconSize: 'md',
    widthType: 'fixed',
}, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['favorite-counter', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const actualNumberOfFavorites = numberOfFavorites >= 0 ? numberOfFavorites : 0;
    const ariaLabel = (otherProps === null || otherProps === void 0 ? void 0 : otherProps['aria-label']) || 'go to Favorites page';
    const sanitizedArgs = { ...otherProps };
    delete sanitizedArgs['aria-label'];
    if (process.env.NODE_ENV !== 'production' &&
        numberOfFavorites < 0) {
        // eslint-disable-next-line no-console
        console.warn('No negative numbers allowed. The numberOfFavorites has been set to 0');
    }
    return (React.createElement(ErrorBoundary, { name: 'FavoriteCounter' },
        React.createElement(Link, { ref: ref, to: {
                url: favoritesPageUrl,
            }, className: classes, "aria-label": ariaLabel, ...sanitizedArgs },
            React.createElement(Icon, { className: styles.icon, "aria-hidden": 'true', ...icon }),
            React.createElement(Text, { className: styles.text, as: 'span', variant: 'textMd', weight: 'medium' }, actualNumberOfFavorites))));
};
export default FavoriteCounter;
