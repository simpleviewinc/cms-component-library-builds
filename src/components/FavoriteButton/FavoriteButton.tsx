import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './FavoriteButton.module.css';
import Icon from '../Icon';

export type FavoriteButtonProps = {
	/**
	 * Whether the button is in a "favorited" state, defaults to `false`.
	 */
	isFavorite?: boolean;
	/**
	 * Sets the `aria-label` attribute on the button, defaults to `Add to Favorites` or `Remove from favorites` accordingly.
	 */
	label?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLButtonElement>;

/**
 * The `FavoriteButton` component is a button that can be used to toggle a "favorited" state.
 *
 * It is a wrapper around the `<button>` element, so it accepts
 * all of the same native props as a button. This means that props
 * like `onClick` are handled natively and without intervention,
 * with the exception of `aria-label` which is passed in as
 * `label` to ensure a sane default.
 */
const FavoriteButton = forwardRef<
	HTMLButtonElement,
	FavoriteButtonProps
>(function FavoriteButton(
	{ isFavorite = false, label, className = '', ...args },
	ref,
) {
	const classes = getClasses({
		classes: [
			'favorite-button',
			isFavorite ? 'favorite' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	let ariaLabel = label;

	if (!ariaLabel) {
		ariaLabel = isFavorite
			? 'Remove from favorites'
			: 'Add to favorites';
	}

	return (
		<ErrorBoundary name='FavoriteButton'>
			<button
				ref={ref}
				className={classes}
				aria-label={ariaLabel}
				{...args}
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
