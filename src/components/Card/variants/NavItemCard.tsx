import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import styles from '../Card.module.css';

const NavItemCard = forwardRef<HTMLElement, CardLayoutTemplateProps>(
	function NavItemCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['card-nav', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<CardLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				stickerType='none'
				{...otherProps}
				className={classes}
			/>
		);
	},
);

export default NavItemCard;
