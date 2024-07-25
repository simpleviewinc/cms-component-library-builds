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
import { fasr } from '@fortawesome/sharp-regular-svg-icons';
import { fasl } from '@fortawesome/sharp-light-svg-icons';
import { fast } from '@fortawesome/sharp-thin-svg-icons';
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
library.add(fas, far, fab, fad, fal, fat, fass, fasr, fasl, fast);

export enum IconPrefixes {
	'solid' = 'fas',
	'regular' = 'far',
	'light' = 'fal',
	'thin' = 'fat',
	'duotone' = 'fad',
	'brands' = 'fab',
	'sharp-solid' = 'fass',
	'sharp-regular' = 'fasr',
	'sharp-light' = 'fasl',
	'sharp-thin' = 'fast',
}

export enum IconSizes {
	'xs' = '0.625rem',
	'sm' = '0.875rem',
	'md' = '1.125rem',
	'lg' = '1.375rem',
	'xl' = '1.625rem',
	'2xl' = '2.125rem',
}
export type IconSizeOption = keyof typeof IconSizes | 'custom';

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
		iconSize === 'custom'
			? `${customSize}rem`
			: IconSizes[iconSize];
	const isFixedWidth = widthType === 'fixed';

	const fixedSize = `calc(${size} + 2px)`;
	const wrapperStyles = {
		'--icon-font-size': size,
		width: isFixedWidth ? fixedSize : 'inherit',
		height: isFixedWidth ? fixedSize : 'inherit',
	} as React.CSSProperties;

	return (
		<ErrorBoundary name='Icon'>
			<div
				className={classes}
				style={wrapperStyles}
			>
				<FontAwesomeIcon
					ref={ref}
					icon={iconDef}
					fixedWidth={false}
					{...props}
				/>
			</div>
		</ErrorBoundary>
	);
});

export default Icon;
