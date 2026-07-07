import React, { useCallback } from 'react';
import { faHeart as faHeartSolid } from '@fortawesome/pro-solid-svg-icons';
import { faHeart as faHeartRegular } from '@fortawesome/pro-regular-svg-icons';
import { useLocalStorage } from '../../hooks';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import styles from './FavoriteButton.module.css';
/**
 * The `FavoriteButton` component is a button that can be used to toggle a "favorited" state.
 *
 * It is a wrapper around the `<button>` element, so it accepts
 * all of the same native props as a button. This means that props
 * like `onClick` are handled natively and without intervention,
 * with the exception of `aria-label` which is being set automatically,
 * but can be overridden if needed.
 */
const FavoriteButton = ({ favoritesData, variant = 'dark', className = '', ref, ...args }) => {
    const [localStorageValue, setLocalStorageValue] = useLocalStorage({
        key: 'tripbuilder_tripItems',
        defaultValue: {},
    });
    const isFavorite = useCallback(() => {
        var _a, _b;
        return (_a = localStorageValue === null || localStorageValue === void 0 ? void 0 : localStorageValue[favoritesData.type]) === null || _a === void 0 ? void 0 : _a.includes((_b = favoritesData === null || favoritesData === void 0 ? void 0 : favoritesData.id) === null || _b === void 0 ? void 0 : _b.toString());
    }, [localStorageValue, favoritesData]);
    const classes = getClasses({
        classes: [
            'favorite-button',
            variant,
            isFavorite() ? 'favorite' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const ID = favoritesData.id.toString();
    let label = args['aria-label'];
    const sanitizedArgs = { ...args };
    delete sanitizedArgs['aria-label'];
    if (!label) {
        label = isFavorite()
            ? 'Remove from favorites'
            : 'Add to favorites';
    }
    const handleFavoriteClick = useCallback(() => {
        setLocalStorageValue((prev) => {
            // Key doesn't exist, add it with the new ID
            if (!prev[favoritesData.type]) {
                return { ...prev, [favoritesData.type]: [ID] };
            }
            // ID already exists, remove it
            if (prev[favoritesData.type].includes(ID)) {
                const filteredType = prev[favoritesData.type].filter((ids) => ids !== ID);
                // If the array becomes empty, remove the key
                if (filteredType.length === 0) {
                    const filteredEntries = Object.entries(prev).filter(([key]) => key !== favoritesData.type);
                    const newFavorites = Object.fromEntries(filteredEntries);
                    return newFavorites;
                }
                return { ...prev, [favoritesData.type]: filteredType };
            }
            // ID doesn't exist, add it
            return {
                ...prev,
                [favoritesData.type]: [...prev[favoritesData.type], ID],
            };
        });
    }, [ID, favoritesData.type, setLocalStorageValue]);
    return (React.createElement(ErrorBoundary, { name: 'FavoriteButton' },
        React.createElement("button", { ref: ref, className: classes, "aria-label": label, onClick: handleFavoriteClick, ...sanitizedArgs },
            React.createElement(Icon, { def: isFavorite() ? faHeartSolid : faHeartRegular, className: styles.icon, iconSize: 'md', widthType: 'fixed' }))));
};
export default FavoriteButton;
