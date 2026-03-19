import React from 'react';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import ErrorBoundary from '../ErrorBoundary';
import { injectDangerousHtml } from '../../utils/utils';
import {
	SVComponentWithRef,
	SVSharedCollectionTypeBase,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon/Icon';
import LineClamp from '../LineClamp';
import { Text } from '../Text';
import { WrapLink } from '../Link';
import styles from './IconTidbit.module.css';

export type IconTidbitProps = Pick<
	SVSharedCollectionTypeBase,
	'title' | 'link' | 'heading' | 'description'
> & {
	/**
	 * The icon to display. Can be a FontAwesome icon definition, a short string (max 3 characters), or a number (0-999).
	 */
	icon?: IconDefinition | string | number;
} & SVComponentWithRef<'article'>;

/**
 * The IconTidbit component displays an icon with a title and description.
 */
const IconTidbit = ({
	title,
	description,
	icon,
	link,
	heading = 3,
	className = '',
	ref,
	...args
}: IconTidbitProps) => {
	const hasDescription = !!description;

	const classes = getClasses({
		classes: [
			'icon-tidbit',
			!hasDescription
				? 'without-description'
				: 'with-description',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	if (
		typeof process !== 'undefined' &&
		process.env?.NODE_ENV !== 'production'
	) {
		if (typeof icon === 'number') {
			if (icon < 0 || icon > 999) {
				// eslint-disable-next-line no-console
				console.warn(
					`IconTidbit: Invalid number: ${icon}. Number must be between 0 and 999.`,
				);
			}
		} else if (typeof icon === 'string') {
			if (icon.length > 3) {
				// eslint-disable-next-line no-console
				console.warn(
					`IconTidbit: Invalid string: ${icon}. String must be 3 characters or less.`,
				);
			}
		}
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
					<div className={styles['icon-wrapper']}>
						{typeof icon === 'object' ? (
							<Icon
								def={icon}
								iconSize='2xl'
								widthType='fixed'
							/>
						) : (
							<Text
								as='span'
								variant='displayMd'
								weight='bold'
							>
								{icon}
							</Text>
						)}
					</div>
					<div className={styles['text-wrapper']}>
						{title && (
							<Text
								as={`h${heading}`}
								variant={
									hasDescription
										? 'textLg'
										: 'displayXs'
								}
								weight='semibold'
								className={styles.title}
							>
								{title}
							</Text>
						)}
						{hasDescription && (
							<LineClamp maxLine={2}>
								<Text
									as='p'
									variant='bodySm'
									weight='regular'
									className={styles.description}
									{...injectDangerousHtml(
										description,
									)}
								/>
							</LineClamp>
						)}
					</div>
				</WrapLink>
			</article>
		</ErrorBoundary>
	);
};

export default IconTidbit;
