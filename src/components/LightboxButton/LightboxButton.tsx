import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithChildren } from '../../types/shared';
import styles from './LightboxButton.module.css';

export type LightboxButtonProps = {
	/**
	 * A variable to track if the Lightbox is open.
	 */
	isOpen: boolean | boolean[];
	/**
	 * A function that changes the state of isOpen based on a user event like a click.
	 */
	setIsOpen: React.Dispatch<
		React.SetStateAction<boolean | boolean[]>
	>;
	/**
	 * If using a button component within the Lightbox button, pass the component to avoid dom errors.
	 */
	customButton?: React.ReactElement<
		React.ButtonHTMLAttributes<HTMLButtonElement>
	>;
	/**
	 * An optional aria-label override.
	 */
	'aria-label'?: string;
} & SVComponentWithChildren;

/**
 * Lightbox Button is the button that should be used in conjunction with the Lightbox suite. It is set to handle keyboard accessibility for dialogs.
 */

const LightboxButton = forwardRef<
	HTMLButtonElement,
	LightboxButtonProps
>(function LightboxButton(
	{
		isOpen,
		setIsOpen,
		customButton,
		className = '',
		children,
		...args
	},
	ref,
) {
	const ariaLabel = args?.['aria-label'] || 'Open Lightbox Popup';
	const sanitizedArgs = { ...args };
	delete sanitizedArgs['aria-label'];

	const classes = getClasses({
		classes: [
			'lightbox-button',
			isOpen ? 'open' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	function handlePopup(
		event: React.SyntheticEvent,
		usedKeyboard?: boolean,
	) {
		event.preventDefault();
		if (usedKeyboard) {
			setIsOpen([true, usedKeyboard]);
		} else {
			setIsOpen(true);
		}
	}

	function handlePopupWithKeyboard(event: React.SyntheticEvent) {
		event.preventDefault();
		const usedKeyboard = true;
		handlePopup(event, usedKeyboard);
	}

	const buttonProps = {
		ref,
		className: classes,
		...sanitizedArgs,
		'aria-label': ariaLabel,
		onClickCapture: (event: React.SyntheticEvent) =>
			handlePopup(event),
		tabIndex: 0,
		onKeyDown: (event: React.KeyboardEvent) => {
			if (
				event.key === 'Enter' ||
				event.key === 'Space' ||
				event.code === 'Enter' ||
				event.code === 'Space'
			) {
				handlePopupWithKeyboard(event);
			}
		},
	};

	return customButton ? (
		React.cloneElement(
			customButton,
			buttonProps,
			...React.Children.toArray(children),
		)
	) : (
		<button {...buttonProps}>{children}</button>
	);
});

export default LightboxButton;
