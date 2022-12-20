import NextLink from 'next/link';
import React from 'react';

import { LinkProps } from '../../types/Link';
import styles from './Link.module.css';

const Link = (props: LinkProps) => {
	const { href, children } = props;

	if ('target' in props) {
		const { target } = props;
		if (target !== '_self') {
			return (
				<a
					className={styles.link}
					href={
						typeof href === 'string'
							? href
							: href.toString()
					}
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
		/>
	);
};

export default Link;
