import React, { forwardRef } from 'react';
import {
	config,
	IconName,
	library,
	IconLookup,
	IconDefinition,
	findIconDefinition,
} from '@fortawesome/fontawesome-svg-core';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { far } from '@fortawesome/free-regular-svg-icons';
import { fab } from '@fortawesome/free-brands-svg-icons';
import {
	FontAwesomeIcon,
	FontAwesomeIconProps,
} from '@fortawesome/react-fontawesome';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import '@fortawesome/fontawesome-svg-core/styles.css';
import styles from './Icon.module.css';

config.autoAddCss = false;
library.add(fas, far, fab);

export enum IconAppearances {
	'solid',
	'regular',
	'brands',
}

export type IconProps = {
	name: IconName;
	appearance?: keyof typeof IconAppearances;
} & SVComponent &
	React.HTMLAttributes<SVGSVGElement> &
	Omit<FontAwesomeIconProps, 'icon'>;

const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
	{ name, appearance = 'solid', className = '', ...props }: IconProps,
	ref,
) {
	const classes = getClasses({
		classes: ['icon', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const prefix = (() => {
		if (appearance === IconAppearances[0]) return 'fas';
		if (appearance === IconAppearances[1]) return 'far';
		return 'fab';
	})();
	const iconLook: IconLookup = {
		prefix,
		iconName: name,
	};
	const iconDef: IconDefinition = findIconDefinition(iconLook);

	return (
		<FontAwesomeIcon
			ref={ref}
			icon={iconDef}
			className={classes}
			{...props}
		/>
	);
});

export default Icon;
