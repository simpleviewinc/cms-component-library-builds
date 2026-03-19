import React from 'react';
import type { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { Text } from '../Text';
import Link, { LinkAsset } from '../Link';
import ErrorBoundary from '../ErrorBoundary';
import styles from './SkipLink.module.css';

export type SkipLinkProps = {
	/**
	 * The text that should be displayed in the skip link.
	 */
	text: string;
	/**
	 * The #id of the content that the skip link should direct to.
	 */
	anchor: LinkAsset['url'];
} & SVComponentWithRef<'a'>;

const SkipLink = ({
	text,
	anchor,
	className = '',
	ref,
	...props
}: SkipLinkProps) => {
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
				{...(props as Omit<
					React.AnchorHTMLAttributes<HTMLAnchorElement>,
					'href' | 'target'
				>)}
			>
				<Text>{text}</Text>
			</Link>
		</ErrorBoundary>
	);
};
export default SkipLink;
