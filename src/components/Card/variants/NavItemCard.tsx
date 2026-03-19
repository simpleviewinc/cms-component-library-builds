import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import styles from '../Card.module.css';

const NavItemCard = ({
	heading = 2,
	className = '',
	ref,
	...otherProps
}: CardLayoutTemplateProps) => {
	const classes = getClasses({
		classes: ['card-nav', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CardLayoutTemplate
			ref={ref}
			heading={heading}
			{...otherProps}
			className={classes}
		/>
	);
};
export default NavItemCard;
