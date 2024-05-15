import React, { forwardRef, useState, useEffect } from 'react';
import { useLocalStorage } from '../../hooks';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './FavoriteButton.module.css';
import Icon from '../Icon';

type FavoritesData = {
	[type: string]: string[];
}

export type FavoriteButtonProps = {
	/**
 * The category and id of the favorited LEO listing.
 */
	favoritesData: {
		type: string;
		id: number | string;
	};
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLButtonElement>;

/**
 * The `FavoriteButton` component is a button that can be used to toggle a "favorited" state.
 *
 * It is a wrapper around the `<button>` element, so it accepts
 * all of the same native props as a button. This means that props
 * like `onClick` are handled natively and without intervention,
 * with the exception of `aria-label` which is being set automatically,
 * but can be overridden if needed.
 */
const FavoriteButton = forwardRef<
	HTMLButtonElement,
	FavoriteButtonProps
>(function FavoriteButton(
	{ favoritesData, className = '', ...args },
	ref,
) {
	const [localStorageValue, setLocalStorageValue] = useLocalStorage({
		key: 'tripbuilder_tripItems',
		defaultValue: {}
	});

	const [isFavorite, setIsFavorite] = useState(false);

	const classes = getClasses({
		classes: [
			'favorite-button',
			isFavorite ? 'favorite' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const ID = favoritesData.id.toString();

	let label = args['aria-label'] as string | undefined;
	const sanitizedArgs = { ...args };
	delete sanitizedArgs['aria-label'];

	if (!label) {
		label = isFavorite
			? 'Remove from favorites'
			: 'Add to favorites';
	}

	useEffect(() => {
		const currFavoritesData = { ...localStorageValue } as FavoritesData;
		if (currFavoritesData[favoritesData.type]?.includes(ID)) {
			setIsFavorite(true);
		} else {
			setIsFavorite(false);
		}
	}, [ID, favoritesData.type, localStorageValue]);

	const handleFavoriteClick = () => {
		setLocalStorageValue((prev: FavoritesData) => {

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
			return { ...prev, [favoritesData.type]: [...prev[favoritesData.type], ID] };
		});
	};

	return (
		<ErrorBoundary name='FavoriteButton'>
			<button
				ref={ref}
				className={classes}
				aria-label={label}
				onClick={handleFavoriteClick}
				{...sanitizedArgs}
			>
				<Icon
					className={styles.icon}
					iconSize='md'
					appearance={isFavorite ? 'solid' : 'regular'}
					name='heart'
					widthType='fixed'
				/>
			</button>
		</ErrorBoundary>
	);
});

export default FavoriteButton;
