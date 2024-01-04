import React, { forwardRef } from 'react';

import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './PlayButton.module.css';
import ErrorBoundary from '../ErrorBoundary';
import PlayButtonIconOutline from './PlayButtonIconOutline';
import PlayButtonIconOpaque from './PlayButtonIconOpaque';
import PlayButtonIconGlassmorphism from './PlayButtonIconGlassmorphism';

export type PlayButtonProps = {
	/**
	 * Sets the button's style, defaults to `glassmorphism`.
	 */
	variant?: 'glassmorphism' | 'light-opaque' | 'outline';
	/**
	 * Sets the `aria-label` of the button, defaults to `Play Video`.
	 */
	label?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLButtonElement>;

const PlayButton = forwardRef<HTMLButtonElement, PlayButtonProps>(
	function PlayButton(
		{
			variant = 'glassmorphism',
			label = 'Play Video',
			className = '',
			...args
		},
		ref,
	) {
		let variantActual = variant;

		if (
			variant !== 'glassmorphism' &&
			variant !== 'light-opaque' &&
			variant !== 'outline'
		) {
			variantActual = 'glassmorphism';
			if (process.env.NODE_ENV !== 'production') {
				// eslint-disable-next-line no-console
				console.error(
					`Invalid "variant" prop ("${variant}") supplied to "PlayButton". Must be one of "glassmorphism", "light-opaque", or "outline". Using "glassmorphism" instead.`,
				);
			}
		}

		const classes = getClasses({
			classes: [
				'play-button',
				variantActual,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		let Icon = PlayButtonIconGlassmorphism;
		switch (variantActual) {
			case 'outline':
				Icon = PlayButtonIconOutline;
				break;
			case 'light-opaque':
				Icon = PlayButtonIconOpaque;
				break;
			default:
				break;
		}

		return (
			<ErrorBoundary name='PlayButton'>
				<button
					aria-label={label}
					ref={ref}
					className={classes}
					{...args}
				>
					<Icon />
				</button>
			</ErrorBoundary>
		);
	},
);

export default PlayButton;
