import React, { forwardRef } from 'react';
import {
	config,
	IconDefinition,
} from '@fortawesome/fontawesome-svg-core';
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
	 * The Font Awesome icon definition
	 */
	def: IconDefinition;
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
 * The Icon component displays Font Awesome icons (v6 https://fontawesome.com/v6/search).
 *
 * To use, import an icon from a Font Awesome package (e.g., `@fortawesome/pro-solid-svg-icons`) and pass it to the `def` prop.
 *
 * Example: `import { faCaretRight } from '@fortawesome/pro-solid-svg-icons';` `<Icon def={faCaretRight} />`
 */
const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
	{
		def: iconDef,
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

	const size =
		iconSize === 'custom'
			? `${customSize}rem`
			: IconSizes[iconSize];
	const isFixedWidth = widthType === 'fixed';

	const fixedSize = `calc(${size} + 2px)`;
	const wrapperStyles = {
		'--icon-font-size': size,
		'--icon-container-size': isFixedWidth ? fixedSize : 'inherit',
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
