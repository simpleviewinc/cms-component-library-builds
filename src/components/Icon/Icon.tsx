import React, { forwardRef } from 'react';
import {
	config,
	IconName,
	library,
	IconLookup,
	IconDefinition,
	findIconDefinition,
} from '@fortawesome/fontawesome-svg-core';
import { fad } from '@fortawesome/pro-duotone-svg-icons';
import { fal } from '@fortawesome/pro-light-svg-icons';
import { far } from '@fortawesome/pro-regular-svg-icons';
import { fas } from '@fortawesome/pro-solid-svg-icons';
import { fat } from '@fortawesome/pro-thin-svg-icons';
import { fass } from '@fortawesome/sharp-solid-svg-icons';
import { fab } from '@fortawesome/free-brands-svg-icons';
import {
	FontAwesomeIcon,
	FontAwesomeIconProps,
} from '@fortawesome/react-fontawesome';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import '@fortawesome/fontawesome-svg-core/styles.css';
import styles from './Icon.module.css';
import ErrorBoundary from '../ErrorBoundary';

config.autoAddCss = false;
library.add(fas, far, fab, fad, fal, fat, fass);

export enum IconPrefixes {
	'solid' = 'fas',
	'regular' = 'far',
	'light' = 'fal',
	'thin' = 'fat',
	'duotone' = 'fad',
	'brands' = 'fab',
	'sharp' = 'fass',
}

export enum IconSize {
	'xs' = '0.75rem',
	'sm' = '1rem',
	'md' = '1.25rem',
	'lg' = '1.5rem',
	'xl' = '1.75rem',
	'2xl' = '2.25rem',
}
export type IconSizeOption = keyof typeof IconSize | 'custom';

export type IconProps = {
	/**
	 * Sets the name of the icon as it appears in the Font Awesome library (https://fontawesome.com/icons/)
	 */
	name: IconName;
	/**
	 * Sets the weight or appearance of the icon
	 */
	appearance?: keyof typeof IconPrefixes;
	/**
	 * Sets the size of the icon
	 */
	iconSize?: IconSizeOption;
	/**
	 * If `iconSize` is set to 'custom', sets the custom size of the icon as a number in 'rem' units
	 */
	customSize?: number;
	/**
	 * Sets the width of the icon
	 */
	widthType?: 'inherit' | 'fixed';
} & SVComponent &
	React.HTMLAttributes<SVGSVGElement> &
	Omit<FontAwesomeIconProps, 'icon'>;

/**
 * The Icon component is a wrapper for `<FontAwesomeIcon>`. It automatically looks up the requested icon by name and appearance and returns an SVG icon.
 */
const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
	{
		name,
		appearance = 'solid',
		widthType = 'fixed',
		iconSize = 'md',
		customSize,
		className = '',
		...props
	},
	ref,
) {
	const classes = getClasses({
		classes: ['icon', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const prefix = IconPrefixes[appearance];
	const iconLook: IconLookup = {
		prefix,
		iconName: name,
	};
	const iconDef: IconDefinition = findIconDefinition(iconLook);

	const size =
		iconSize === 'custom' ? `${customSize}rem` : IconSize[iconSize];
	const widthStyle = widthType === 'fixed';

	return (
		<ErrorBoundary name='Icon'>
			<FontAwesomeIcon
				ref={ref}
				icon={iconDef}
				style={{ fontSize: size }}
				fixedWidth={widthStyle}
				className={classes}
				{...props}
			/>
		</ErrorBoundary>
	);
});

export default Icon;
