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

		useEffect(() => {
			function toggleModal() {
				if (!instanceRef.current) return;
				console.log(isOpen);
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
				onClick={() => setIsOpen(false)}
				{...args}
				role='presentation'
			>
				<div className={styles.inner}>
					<form method='dialog'>
						<Button
							aria-label='Close Modal Button'
							onClick={() => setIsOpen(false)}
						>
							<Icon
								name='xmark-large'
								appearance='solid'
							/>
						</Button>
					</form>
					<div className={styles['inner-inner']}>
						<Button
							variant='inherit'
							onClick={(event) => event.stopPropagation()}
							aria-label='Content Button Wrapper'
							aria-hidden
						>
							{children}
						</Button>
					</div>
				</div>
			</dialog>
		);
	},
);

export default Lightbox;
