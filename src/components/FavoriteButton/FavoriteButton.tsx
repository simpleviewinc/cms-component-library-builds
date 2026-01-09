import React, { forwardRef, useCallback } from 'react';
import { faHeart as faHeartSolid } from '@fortawesome/pro-solid-svg-icons';
import { faHeart as faHeartRegular } from '@fortawesome/pro-regular-svg-icons';
import { useLocalStorage } from '../../hooks';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './FavoriteButton.module.css';
import Icon from '../Icon';

export type FavoritesData = {
	[type: string]: string[];
};

export type FavoriteButtonProps = {
	/**
	 * The category and id of the favorited LEO listing.
	 */
	favoritesData: {
		type: string;
		id: number | string;
	};
	/**
	 * Sets the visual style of the button. `'light'` will give the button a light background with a dark icon, `'dark'` a dark background with a light icon. Defaults to `'dark'`.
	 */
	variant?: 'light' | 'dark';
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
	{ favoritesData, variant = 'dark', className = '', ...args },
	ref,
) {
	const [localStorageValue, setLocalStorageValue] =
		useLocalStorage<FavoritesData>({
			key: 'tripbuilder_tripItems',
			defaultValue: {},
		});

	const isFavorite = useCallback(() => {
		return localStorageValue?.[favoritesData.type]?.includes(
			favoritesData?.id?.toString(),
		);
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

	let label = args['aria-label'] as string | undefined;
	const sanitizedArgs = { ...args };
	delete sanitizedArgs['aria-label'];

	if (!label) {
		label = isFavorite()
			? 'Remove from favorites'
			: 'Add to favorites';
	}

	const handleFavoriteClick = useCallback(() => {
		setLocalStorageValue((prev: FavoritesData) => {
			// Key doesn't exist, add it with the new ID
			if (!prev[favoritesData.type]) {
				return { ...prev, [favoritesData.type]: [ID] };
			}

			// ID already exists, remove it
			if (prev[favoritesData.type].includes(ID)) {
				const filteredType = prev[favoritesData.type].filter(
					(ids) => ids !== ID,
				);
				// If the array becomes empty, remove the key
				if (filteredType.length === 0) {
					const filteredEntries = Object.entries(prev).filter(
						([key]) => key !== favoritesData.type,
					);
					const newFavorites =
						Object.fromEntries(filteredEntries);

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
					def={isFavorite() ? faHeartSolid : faHeartRegular}
					className={styles.icon}
					iconSize='md'
					widthType='fixed'
				/>
			</button>
		</ErrorBoundary>
	);
});

export default FavoriteButton;
