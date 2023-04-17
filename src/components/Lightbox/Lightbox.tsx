import React, { useEffect, useRef, forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithChildren } from '../../types/shared';
import Icon from '../Icon';
import styles from './Lightbox.module.css';

export type LightboxProps = {
	isOpen: boolean;
	setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLDialogElement>;

const Lightbox = forwardRef<HTMLDialogElement, LightboxProps>(
	function Lightbox(
		{ isOpen, setIsOpen, className = '', children, ...args },
		ref,
	) {
		const dialogRef = useRef<HTMLDialogElement>(null);
		const instanceRef = (ref ||
			dialogRef) as React.RefObject<HTMLDialogElement>;
		function toggleModal() {
			setIsOpen((_open) => !_open);
		}

		useEffect(() => {
			if (!instanceRef.current) return;

			if (isOpen) instanceRef.current.showModal();
		}, [instanceRef, isOpen]);

		const classes = getClasses({
			classes: [
				'modal',
				isOpen ? 'open' : '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<dialog
				className={classes}
				ref={instanceRef}
				onClose={toggleModal}
				{...args}
			>
				<div className={styles.inner}>
					<form method='dialog'>
						<button value='cancel'>
							<Icon
								name='xmark-large'
								appearance='solid'
							/>
						</button>
					</form>
					<div className={styles['inner-inner']}>
						{children}
					</div>
				</div>
			</dialog>
		);
	},
);

export default Lightbox;
