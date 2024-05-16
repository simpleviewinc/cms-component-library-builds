import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Icon, { IconProps } from '../Icon/Icon';
import LineClamp from '../LineClamp';
import { Text, TextStyleVariants } from '../Text';
import { LinkAsset, WrapLink } from '../Link';

import styles from './IconTidbit.module.css';

export type IconOpts = Omit<
	IconProps,
	'iconSize' | 'customSize' | 'widthType'
>;
export type IntOpts = number;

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
	 * The icon (`{ name: string, appearance?: 'solid' | 'regular' | 'brand'}`) or number (0-999) to display
	 */
	icon?: IconOpts | IntOpts;
	/**
	 * Title text
	 */
	title?: string;
	/**
	 * Description text
	 */
	description?: string;
	/**
	 * Accessible label on the icon for screen readers, icon will be hidden from screen readers if not provided
	 */
	iconLabel?: string;
	/**
	 * Link to another page
	 */
	link?: LinkAsset;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The IconTidbit component displays an icon with a title and description.
 *
 * See the "System Assets/Icon" component for icon options.
 */
const IconTidbit = forwardRef<HTMLDivElement, IconTidbitProps>(
	function IconTidbit(
		{
			sizeVariant = 'md',
			heading = 3,
			icon,
			title,
			description,
			iconLabel,
			link,
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'icon-tidbit',
				sizeVariant,
				description
					? 'with-description'
					: 'without-description',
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

		let num: IntOpts | undefined;
		let iconProps: IconOpts | undefined;

		if (typeof icon === 'number') {
			if (icon < 0) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`IconTidbit: Invalid number: ${icon}. Number must be between 0 and 999.`,
					);
				}
				num = 0;
			} else if (icon > 999) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`IconTidbit: Invalid number: ${icon}. Number must be between 0 and 999.`,
					);
				}
				num = 999;
			} else {
				num = icon;
			}
		} else if (typeof icon === 'object') {
			iconProps = icon;
		}

		return (
			<ErrorBoundary name='IconTidbit'>
				<article
					ref={ref}
					className={classes}
					{...args}
				>
					<WrapLink
						className={styles['content-wrapper']}
						link={link}
					>
						{(!!iconProps?.name ||
							typeof num === 'number') && (
							<div className={styles['icon-wrapper']}>
								{!!num || num === 0 ? (
									<Text
										as='span'
										variant='displayMd'
										weight='bold'
										aria-hidden={!iconLabel}
										aria-label={
											iconLabel || undefined
										}
									>
										{num}
									</Text>
								) : (
									<Icon
										{...(iconProps as IconProps)}
										iconSize='2xl'
										widthType='fixed'
										aria-hidden={!iconLabel}
										aria-label={
											iconLabel || undefined
										}
									/>
								)}
							</div>
						)}
						<div className={styles['text-wrapper']}>
							{!!title && (
								<Text
									as={`h${heading}`}
									variant={titleVariant}
									weight='semibold'
									className={styles.title}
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
										className={styles.description}
									>
										{description}
									</Text>
								</LineClamp>
							)}
						</div>
					</WrapLink>
				</article>
			</ErrorBoundary>
		);
	},
);

export default IconTidbit;
