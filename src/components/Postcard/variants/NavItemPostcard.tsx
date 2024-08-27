import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import styles from '../Postcard.module.css';
import PostcardLayout from '../layout/PostcardLayout';

export type NavItemPostcardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const NavItemPostcard = forwardRef<HTMLElement, NavItemPostcardProps>(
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
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				<PostcardLayout
					data={data}
					heading={heading}
					slideType='navItem'
					hasTripBuilder={data.hasTripBuilder || false}
					showPhotoCredit
				>
					{/* detials */}
				</PostcardLayout>
			</article>
		);
	},
);

export default NavItemPostcard;
