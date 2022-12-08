import NextLink from 'next/link';
import React from 'react';

import { LinkProps } from '../../types/Link';
import styles from './Link.module.css';

const Link: React.FC<LinkProps> = ({
	href,
	as,
	legacyBehavior,
	passHref,
	prefetch,
	replace,
	scroll,
	shallow,
	locale,
	target,
	children,
}) => {
	if (target && target !== '_self') {
		return (
			<a
				className={styles.link}
				href={typeof href === 'string' ? href : href.toString()}
				target={target}
			>
				{children}
			</a>
		);
	}

	return (
		<NextLink
			className={styles.link}
			href={href}
			as={as}
			legacyBehavior={legacyBehavior}
			passHref={passHref}
			prefetch={prefetch}
			replace={replace}
			scroll={scroll}
			shallow={shallow}
			locale={locale}
		>
			{children}
		</NextLink>
	);
};

export default Link;
