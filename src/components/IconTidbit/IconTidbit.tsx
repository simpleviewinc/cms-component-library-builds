import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Icon, { IconProps } from '../Icon/Icon';
import LineClamp from '../LineClamp';
import { Text, TextStyleVariants } from '../Text';
import { LinkAsset, WrapLink } from '../Link';

import styles from './IconTidbit.module.css';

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
						{!!icon?.name && (
							<div className={styles['icon-wrapper']}>
								{!!iconLabel && (
									<span className='sr-only'>
										{iconLabel}
									</span>
								)}
								<Icon
									{...icon}
									iconSize='2xl'
									widthType='fixed'
									aria-hidden='true'
								/>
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
