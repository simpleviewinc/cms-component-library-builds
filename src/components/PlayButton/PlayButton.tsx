import React, { forwardRef } from 'react';

import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './PlayButton.module.css';
import ErrorBoundary from '../ErrorBoundary';
import PlayButtonIconOutline from './PlayButtonIconOutline';
import PlayButtonIconSolid from './PlayButtonIconSolid';

export type PlayButtonProps = {
	/**
	 * Sets the button's style, defaults to `solid`.
	 */
	variant?: 'solid' | 'outline';
	/**
	 * Sets the button's size, defaults to `large`.
	 */
	size?: 'medium' | 'large';
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const PlayButton = forwardRef<HTMLDivElement, PlayButtonProps>(
	function PlayButton(
		{ variant = 'solid', size = 'large', className = '', ...args },
		ref,
	) {
		let styleActual = variant;
		let sizeActual = size;

		if (variant !== 'solid' && variant !== 'outline') {
			styleActual = 'solid';
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV === 'development'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					'PlayButton: Style must be either "solid" or "outline", using "solid" instead.',
				);
			}
		}

		if (size !== 'medium' && size !== 'large') {
			sizeActual = 'large';
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV === 'development'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					'PlayButton: Size must be either "medium" or "large", using "large" instead.',
				);
			}
		}

		if (variant === 'outline' && size === 'medium') {
			sizeActual = 'large';
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV === 'development'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					'PlayButton: Style "outline" is not supported for size "medium", using "large" instead.',
				);
			}
		}

		const classes = getClasses({
			classes: [
				'play-button',
				styleActual,
				sizeActual,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		let Icon: () => React.ReactNode;
		switch (variant) {
			case 'outline':
				Icon = PlayButtonIconOutline;
				break;
			default:
				Icon = PlayButtonIconSolid;
				break;
		}

		return (
			<ErrorBoundary name='PlayButton'>
				<div
					ref={ref}
					className={classes}
					{...args}
				>
					<Icon />
				</div>
			</ErrorBoundary>
		);
	},
);

export default PlayButton;
