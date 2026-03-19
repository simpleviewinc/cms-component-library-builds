import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import PlayButtonIconLarge from './PlayButtonIconLarge';
import PlayButtonIconMedium from './PlayButtonIconMedium';
import styles from './PlayButton.module.css';

export type PlayButtonProps = {
	/**
	 * Sets the button's size, defaults to `large`.
	 */
	size?: 'medium' | 'large';
	/**
	 * Sets the `aria-label` of the button, defaults to `Play Video`.
	 */
	label?: string;
} & (
	| (SVComponentWithRef<'button'> & {
			/**
			 * Allows the `button` tag to be toggled. Defaults to `true`. Set to `false` when used with `LightboxButton` as a wrapper.
			 */
			isButton?: true;
	  })
	| (SVComponentWithRef<'div'> & {
			/**
			 * Allows the `button` tag to be toggled. Set to `false` when used with `LightboxButton` as a wrapper.
			 */
			isButton: false;
	  })
);

function isButtonProps(
	props: PlayButtonProps,
): props is SVComponentWithRef<'button'> & {
	size?: 'medium' | 'large';
	label?: string;
	isButton?: true;
} {
	return props.isButton !== false;
}

/**
 * The `PlayButton` component is a button that displays a play
 * icon. It is used to indicate that a video can be played.
 *
 * It is a wrapper around the `<button>` element, so it accepts
 * all of the same native props as a button. This means that props
 * like `onClick` are handled natively and without intervention,
 * with the exception of `aria-label` which is passed in as
 * `label` to ensure a sane default.
 *
 * If a `size` prop is not provided, or an invalid value is
 * passed in, it will default to `large`. If the value
 * is invalid a warning will be logged to the console when
 * running in development mode.
 *
 * The examples here show the `PlayButton` component over a
 * random image with a semi-opaque black overlay to
 * demonstrate how it looks in different scenarios.
 */
const PlayButton = (props: PlayButtonProps) => {
	const {
		size = 'large',
		label = 'Play Video',
		className = '',
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		isButton,
		...rest
	} = props;

	let sizeActual = size;

	if (size !== 'large' && size !== 'medium') {
		sizeActual = 'large';
		if (process.env.NODE_ENV !== 'production') {
			// eslint-disable-next-line no-console
			console.error(
				`Invalid "size" prop ("${size}") supplied to "PlayButton". Must be one of "medium", or "large". Using "large" instead.`,
			);
		}
	}

	const classes = getClasses({
		classes: [
			'play-button',
			sizeActual,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	let Icon = PlayButtonIconLarge;
	switch (sizeActual) {
		case 'medium':
			Icon = PlayButtonIconMedium;
			break;
		default:
			break;
	}

	return (
		<ErrorBoundary name='PlayButton'>
			{isButtonProps(props) ? (
				<button
					aria-label={label}
					className={classes}
					{...(rest as React.ComponentPropsWithRef<'button'>)}
				>
					<Icon />
				</button>
			) : (
				<div
					className={classes}
					{...(rest as React.ComponentPropsWithRef<'div'>)}
				>
					<Icon />
				</div>
			)}
		</ErrorBoundary>
	);
};

export default PlayButton;
