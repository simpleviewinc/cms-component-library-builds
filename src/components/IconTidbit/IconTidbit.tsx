import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import { getVariantType } from '../../utils/utils';
import Icon, { IconProps } from '../Icon/Icon';
import LineClamp from '../LineClamp';
import { Text, TextStyleVariants } from '../Text';
import { WrapLink } from '../Link';
import styles from './IconTidbit.module.css';

export type IconOpts = Omit<
	IconProps,
	'iconSize' | 'customSize' | 'widthType'
>;
export type IntOpts = number;

export type IconTidbitProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: DataTypes.CategoryMap;
	/**
	 * Determines the heading tag associated with the title.
	 */
	heading?: HeadingType;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The IconTidbit component displays an icon with a title and description.
 */
const IconTidbit = forwardRef<HTMLDivElement, IconTidbitProps>(
	function IconTidbit(
		{
			data,
			listingsCategoryMap,
			heading = 3,
			className = '',
			...args
		},
		ref,
	) {
		const hasDescription = data.description ?? data.teaser;
		const dataType = getVariantType({
			type: data.type,
			listingsCategoryMap,
			primaryCategory: data.primary_cat,
		});
		const classes = getClasses({
			classes: [
				'icon-tidbit',
				dataType === 'navItem'
					? 'without-description'
					: 'with-description',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const titleVariant: keyof typeof TextStyleVariants = (() => {
			if (!hasDescription?.trim().length) return 'displayXs';
			return 'textLg';
		})();
		let num: IntOpts | undefined;
		let iconProps: IconOpts | undefined;

		if (typeof data.icon === 'number') {
			if (data.icon < 0) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`IconTidbit: Invalid number: ${data.icon}. Number must be between 0 and 999.`,
					);
				}
				num = 0;
			} else if (data.icon > 999) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`IconTidbit: Invalid number: ${data.icon}. Number must be between 0 and 999.`,
					);
				}
				num = 999;
			} else {
				num = data.icon;
			}
		} else if (typeof data.icon === 'object') {
			iconProps = data.icon;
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
						link={data.link}
					>
						{(!!iconProps?.name ||
							typeof num === 'number') && (
							<div className={styles['icon-wrapper']}>
								{!!num || num === 0 ? (
									<Text
										as='span'
										variant='displayMd'
										weight='bold'
									>
										{num}
									</Text>
								) : (
									<Icon
										{...(iconProps as IconProps)}
										iconSize='2xl'
										widthType='fixed'
									/>
								)}
							</div>
						)}
						<div className={styles['text-wrapper']}>
							{!!data.title && (
								<Text
									as={`h${heading}`}
									variant={titleVariant}
									weight='semibold'
									className={styles.title}
								>
									{data.title}
								</Text>
							)}
							{dataType !== 'navItem' &&
								!!hasDescription?.trim().length && (
									<LineClamp maxLine={2}>
										<Text
											as='p'
											variant='bodySm'
											weight='regular'
											className={
												styles.description
											}
										>
											{hasDescription}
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
