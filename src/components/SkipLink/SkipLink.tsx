import React, { forwardRef } from 'react';
import type { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './SkipLink.module.css';
import Link, { NextLinkAsset } from '../Link';
import { Text } from '../Text';

export type SkipLinkProps = {
		/**
	 * The text that should be displayed in the skip link.
	 */
		text: string,
		/**
	 * The #id of the content that the skip link should direct to.
	 */
		anchor: NextLinkAsset

} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

	const SkipLink = forwardRef<HTMLAnchorElement, SkipLinkProps>(
		function SkipLink(
			{
				text,
				anchor,
				className = '',
				...props
			},
			ref,
		) {
			const classes = getClasses({
				classes: ['skip-link', ...className.trim().split(' ')],
				cssModules: [styles],
			});

			return (
				<Link
					ref={ref}
					to={anchor}
					className={classes}
					{...props}
				>
					<Text>{text}</Text>
				</Link>
			);
		},
	);

	export default SkipLink;