import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './IconTidbit.module.css';
import Icon, { IconProps } from '../Icon/Icon';
import LineClamp from '../LineClamp';
import { Text, TextStyleVariants } from '../Text';

export type IconTidbitProps = {
	/**
	 * Determines the heading tag associated with the title.
	 */
	heading?: HeadingType;
	/**
	 * The size of the icon tidbit
	 */
	sizeVariant?: 'sm' | 'md';
	/**
	 * The icon to display
	 */
	icon?: Omit<IconProps, 'iconSize' | 'customSize' | 'widthType'>;
	/**
	 * Title text
	 */
	title?: string;
	/**
	 * Description text
	 */
	description?: string;
	/**
	 * Aria label attribute on the icon for screen readers, icon will be hidden from screen readers if not provided
	 */
	iconLabel?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The IconTidbit component displays an icon with a title and description.
 */
const IconTidbit = forwardRef<HTMLDivElement, IconTidbitProps>(
	function IconTidbit(
		{
			sizeVariant = 'md',
			heading = 2,
			icon,
			title,
			description,
			iconLabel,
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'icon-tidbit',
				sizeVariant,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		let titleVariant: keyof typeof TextStyleVariants = 'textLg';
		if (sizeVariant === 'md') {
			titleVariant = 'textXl';
		}
		if (!description) {
			titleVariant = 'displaySm';
		}

		return (
			<ErrorBoundary name='IconTidbit'>
				<div
					ref={ref}
					className={classes}
					aria-label={iconLabel}
					{...args}
				>
					<div className={styles['icon-wrapper']}>
						{!!icon?.name && (
							<Icon
								{...icon}
								size='2xl'
								widthType='fixed'
								aria-hidden='true'
							/>
						)}
					</div>
					<div className={styles['text-wrapper']}>
						{!!title && (
							<Text
								as={`h${heading}`}
								variant={titleVariant}
								weight='semibold'
							>
								{title}
							</Text>
						)}
						{!!description && (
							<LineClamp maxLine={2}>
								<Text
									as='p'
									variant='bodyMd'
									weight='regular'
								>
									{description}
								</Text>
							</LineClamp>
						)}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default IconTidbit;
