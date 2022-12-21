import NextLink from 'next/link';
import React from 'react';

import { LinkProps } from '../../types/Link';
import styles from './Link.module.css';

const Link = ({ children, ...props }: LinkProps) => {
	if ('target' in props) {
		const { href, target } = props;
		if (target !== '_self') {
			return (
				<a
					className={styles.link}
					href={href}
					target={target}
				>
					{children}
				</a>
			);
		}
	}

	return (
		<NextLink
			className={styles.link}
			{...props}
		>
			{children}
		</NextLink>
	);
};

export default Link;
