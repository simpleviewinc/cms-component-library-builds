import React, { forwardRef } from 'react';
import {
	SVComponent,
	SVComponentWithChildren,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Link, { LinkAsset } from '../Link';
import styles from './Tag.module.css';

export type TagProps = {
	/**
	 * The text to display in the tag.
	 */
	title: string;
	/**
	 * The link to navigate to when the tag is clicked.
	 */
	link?: LinkAsset;
} & SVComponent &
	React.HTMLAttributes<HTMLSpanElement>;

type WrapLinkProps = {
	link: LinkAsset | null;
} & SVComponentWithChildren;

const WrapLink = ({ children, link = null }: WrapLinkProps) => {
	if (link) {
		return <Link to={link}>{children}</Link>;
	}

	return <span>{children}</span>;
};

/**
 * The tag component is used to display a small singular piece of information.
 */
const Tag = forwardRef<HTMLDivElement, TagProps>(function Tag(
	{ title, link = null, className = '', ...props },
	ref,
) {
	const classes = getClasses({
		classes: ['tag', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<div
			ref={ref}
			className={classes}
			{...props}
		>
			<WrapLink link={link}>{title}</WrapLink>
		</div>
	);
});
export default Tag;
