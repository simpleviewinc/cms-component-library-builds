import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import styles from '../Cover.module.css';

const NavItemCover = ({
	heading = 2,
	className = '',
	ref,
	...otherProps
}: CoverLayoutTemplateProps) => {
	const classes = getClasses({
		classes: ['cover-nav', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CoverLayoutTemplate
			ref={ref}
			heading={heading}
			{...otherProps}
			className={classes}
		/>
	);
};
export default NavItemCover;
