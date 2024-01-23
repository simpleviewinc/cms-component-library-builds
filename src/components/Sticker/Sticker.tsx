import React, { forwardRef } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Icon, { IconProps } from '../Icon';
import styles from './Sticker.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type StickerProps = {
	/**
	 * The text to display in the sticker.
	 */
	title?: string;
	/**
	 * Takes an HTML element or React Element that renders out an icon and prepends it to the `children`.
	 */
	startIcon?: IconProps;
	/**
	 * Takes an HTML element or React Element that renders out an icon and appends it to the `children`.
	 */
	endIcon?: IconProps;
	/**
	 * Sets the visual size of the sticker.
	 */
	size?: 'small' | 'medium' | 'large';
	/**
	 * The colors of the sticker. Dark is only available to the square shape.
	 */
	colorVariant?: 'brand' | 'gray' | 'dark';
} & SVComponent &
	React.HTMLAttributes<HTMLSpanElement>;

/**
 * The sticker component helps highlight important information. It's primarily used for communicating secondary or additional information to text.
 */
const Sticker = forwardRef<HTMLDivElement, StickerProps>(
	function Sticker(
		{
			title,
			colorVariant = 'brand',
			size = 'small',
			startIcon,
			endIcon,
			className = '',
			...props
		},
		ref,
	) {
		const isIconOnly =
			title === undefined || title === '' ? 'icon-sticker' : '';
		const classes = getClasses({
			classes: [
				'sticker',
				size,
				`color-${colorVariant}`,
				isIconOnly,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Sticker'>
				<span
					ref={ref}
					className={classes}
					{...props}
				>
					{title && startIcon && (
						<Icon
							className={styles.icon}
							name={startIcon.name}
							appearance={startIcon.appearance}
							widthType={
								title === undefined || title === ''
									? 'fixed'
									: 'inherit'
							}
							iconSize={
								size === 'large' && !isIconOnly
									? 'sm'
									: 'xs'
							}
						/>
					)}
					{title && <span>{title}</span>}
					{endIcon && (
						<Icon
							className={styles.icon}
							name={endIcon.name}
							appearance={endIcon.appearance}
							widthType={
								title === undefined || title === ''
									? 'fixed'
									: 'inherit'
							}
							iconSize={
								size === 'large' && !isIconOnly
									? 'sm'
									: 'xs'
							}
						/>
					)}
				</span>
			</ErrorBoundary>
		);
	},
);
export default Sticker;
