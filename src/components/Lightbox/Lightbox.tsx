import React, { useEffect, useRef, forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithChildren } from '../../types/shared';
import Icon from '../Icon';
import Button from '../Button';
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
		const stopPropagation = (event: React.MouseEvent) => {
			event.stopPropagation();
		};
		const childrenWithEventListener =
			React.Children.map(children, child => {
				return React.cloneElement(child as React.ReactElement, { onClick: stopPropagation });
			});

		useEffect(() => {
			function toggleModal() {
				if (!instanceRef.current) return;
				if (isOpen) {
					instanceRef.current?.showModal();
				} else {
					instanceRef.current?.close();
				}
			}
			toggleModal();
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
				onClose={() => setIsOpen(false)}
				onClick={() => setIsOpen(false)}
				{...args}
				role='presentation'
			>
 				<div className={styles.inner}>
					<form method='dialog'>
						<Button value='cancel'>
							<Icon
								name='xmark-large'
								appearance='solid'
							/>
						</Button>
					</form>
					<div className={styles['inner-inner']}>
						{childrenWithEventListener}
					</div>
				</div>
			</dialog>
		);
	},
);

export default Lightbox;
