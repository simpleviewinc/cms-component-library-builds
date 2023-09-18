import React, { forwardRef, useEffect } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithChildren } from '../../types/shared';
import styles from './LightboxButton.module.css';

export type LightboxButtonProps = {
	/**
	 * A variable to track if the Lightbox is open.
	 */
	isOpen: boolean;
	/**
	 * A function that changes the state of isOpen based on a user event like a click.
	 */
	setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
} & SVComponentWithChildren;

const LightboxButton = forwardRef<
	HTMLButtonElement,
	LightboxButtonProps
>(function LightboxButton(
	{ isOpen, setIsOpen, className = '', children, ...args },
	ref,
) {
	const classes = getClasses({
		classes: [
			'lightbox-button',
			isOpen ? 'open' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	function handlePopup(event:React.KeyboardEvent<HTMLButtonElement>) {
		event.preventDefault();
		setIsOpen(true);
	}

	return (
		<button
			ref={ref}
			className={classes}
			{...args}
			aria-label='Open Lightbox Popup'
			onClick={() => setIsOpen(true)}
			tabIndex={0}
			onKeyDown={(event) =>
				(event.key === 'Enter' || event.key === 'Space') &&
				handlePopup(event)
			}
		>
			{children}
		</button>
	);
});

export default LightboxButton;
