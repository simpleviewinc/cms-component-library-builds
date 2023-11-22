import React, { forwardRef } from 'react';
import type { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './SkipLink.module.css';
import { Text } from '../Text';
import Link, { LinkAsset } from '../Link';
import ErrorBoundary from '../ErrorBoundary';

export type SkipLinkProps = {
	/**
	 * The text that should be displayed in the skip link.
	 */
	text: string;
	/**
	 * The #id of the content that the skip link should direct to.
	 */
	anchor: LinkAsset['url'];
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const SkipLink = forwardRef<HTMLAnchorElement, SkipLinkProps>(
	function SkipLink({ text, anchor, className = '', ...props }, ref) {
		const classes = getClasses({
			classes: ['skip-link', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Skip Link'>
				<Link
					ref={ref}
					to={{ url: anchor }}
					className={classes}
					{...props}
				>
					<Text>{text}</Text>
				</Link>
			</ErrorBoundary>
		);
	},
);

export default SkipLink;
