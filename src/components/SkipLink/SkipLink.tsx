import React, { forwardRef } from 'react';
import type { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './SkipLink.module.css';
import { Text } from '../Text';

export type SkipLinkProps = {
		/**
	 * The text that should be displayed in the skip link.
	 */
		text: string,
		/**
	 * The #id of the content that the skip link should direct to.
	 */
		anchor: string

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
				<a
					ref={ref}
					href={anchor}
					className={classes}
					{...props}
				>
					<Text>{text}</Text>
				</a>
			);
		},
	);

	export default SkipLink;