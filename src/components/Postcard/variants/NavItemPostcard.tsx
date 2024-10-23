import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent } from '../../../types/shared';
import PostcardLayout, { PostcardLayoutProps } from '../layout/PostcardLayout';
import styles from './NavItemPostcard.module.css';

export type NavItemPostcardProps = SVComponent &
	Omit<PostcardLayoutProps, 'slideType'> &
	React.HTMLAttributes<HTMLElement>;

const NavItemPostcard = forwardRef<HTMLDivElement, NavItemPostcardProps>(
	function NavItemPostcard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: [
				'postcard-nav-item',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<PostcardLayout
				ref={ref}
				className={classes}
				data={data}
				slideType='navItem'
				heading={heading}
				hidePhotoCredit
				{...otherProps}
			/>
		);
	},
);

export default NavItemPostcard;
