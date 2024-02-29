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
	{ isFavorite = false, className = '', ...args },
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

	let label = args['aria-label'] as string | undefined;
	const sanitizedArgs = { ...args };
	delete sanitizedArgs['aria-label'];

	if (!label) {
		label = isFavorite
			? 'Remove from favorites'
			: 'Add to favorites';
	}

	return (
		<ErrorBoundary name='FavoriteButton'>
			<button
				ref={ref}
				className={classes}
				aria-label={label}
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
