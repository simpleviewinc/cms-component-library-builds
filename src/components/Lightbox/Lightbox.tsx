import React, { useEffect, useRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithChildren } from '../../types/shared';
import Icon from '../Icon';
import styles from './Lightbox.module.css';

export type LightboxProps = {
	isOpen: boolean;
	setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLDialogElement>;

const Lightbox = ({
	isOpen,
	setIsOpen,
	className = '',
	children,
	...args
}: LightboxProps) => {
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
			isOpen ? 'open' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<dialog
			className={classes}
			ref={ref}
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
				<div className={styles['inner-inner']}>{children}</div>
			</div>
		</dialog>
	);
};

export default Lightbox;
