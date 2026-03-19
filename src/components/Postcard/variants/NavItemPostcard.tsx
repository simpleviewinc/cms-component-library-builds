import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import styles from './NavItemPostcard.module.css';

const NavItemPostcard = ({
	heading = 2,
	className = '',
	ref,
	...otherProps
}: PostcardLayoutProps) => {
	const classes = getClasses({
		classes: [
			'navItem',
			'postcard-nav-item',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			heading={heading}
			hidePhotoCredit
			{...otherProps}
		/>
	);
};

export default NavItemPostcard;
