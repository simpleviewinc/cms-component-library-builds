import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import {
	HeadingType,
	SVComponentWithChildren,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { Text } from '../Text';
import styles from './SocialIcons.module.css';

export type SocialIconsProps = {
	/**
	 * Optional title
	 */
	title?: string;
	/**
	 * Heading level for the title. Defaults to `2`
	 */
	heading?: HeadingType;
	/**
	 * Determines the visual style of each icon
	 * - `'dark-button'` will display as a button with a brand-colored background
	 * - `'light-button'` will display as a button with a white background
	 * - `'link'` (default) will display with no background
	 */
	variant?: 'dark-button' | 'light-button' | 'link';
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Social Icons component displays any number of social media links with icons, plus an optional title.
 *
 * The following CSS variables can be used to override default styles:
 * - `--social-icon-title-color-override` sets the color of the title, if one is present
 * - `--social-icon-color-override` sets the icon color
 * - `--social-icon-background-override` sets the icon background color if `variant` is set to `link`
 */
const SocialIcons = forwardRef<HTMLDivElement, SocialIconsProps>(
	function SocialIcons(
		{
			children,
			title = undefined,
			heading = 2,
			variant = 'link',
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'social-icons',
				`${variant}-variant`,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='SocialIcons'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{!!title?.trim().length && (
						<Text
							className={styles.title}
							as={`h${heading}`}
							variant='displayXs'
							weight='semibold'
						>
							{title}
						</Text>
					)}
					<ul
						className={styles.list}
						aria-label='social media links'
					>
						{children}
					</ul>
				</div>
			</ErrorBoundary>
		);
	},
);

export default SocialIcons;
