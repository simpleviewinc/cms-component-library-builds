import React, { useEffect, useRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithChildren } from '../../types/shared';
import styles from './Lightbox.module.css';

export type LightboxProps = {
	isOpen: boolean;
	setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
} & SVComponentWithChildren & React.HTMLAttributes<HTMLDialogElement>

const Lightbox = (
	{
		isOpen,
		setIsOpen,
		className = '',
		children
	}: LightboxProps
) => {
	const ref = useRef<HTMLDialogElement>(null);
	function toggleModal() {
		setIsOpen((_open) => !_open);
	}

	useEffect(() => {
	  if (!ref.current) return;

	  if (isOpen) ref.current.showModal();
	}, [ref, isOpen]);

	const classes = getClasses({
		classes: [
			'modal',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<dialog className={classes} ref={ref} onClose={toggleModal}>
			<form method="dialog">
				<button value="cancel">close</button>
			</form>
			<div className={styles.children}>
				{children}
			</div>
		</dialog>
	);
};

export default Lightbox;
