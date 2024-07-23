import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SocialMediaLinkType } from '../../types/data-types';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Link from '../Link';
import { List, ListItem } from '../List';
import Icon from '../Icon';
import { Text } from '../Text';
import styles from './SocialIcons.module.css';

export type SocialIconsProps = {
	/**
	 * An array of links to social media sites
	 */
	links: SocialMediaLinkType[];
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
} & SVComponent &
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
			links,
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
		const validLinks = links
			.slice()
			.filter((link) => !!link.link.url);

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
					<List
						className={styles.list}
						aria-label='social media links'
					>
						{validLinks.map((link) => {
							const siteName =
								link.social_network.split(/[-_]/)[0];

							return (
								<ListItem
									key={link.id}
									className={styles.item}
								>
									<Link
										className={styles.link}
										to={link.link}
										variant='inherit'
										aria-label={`visit our ${siteName} page`}
									>
										<Icon
											className={styles.icon}
											iconSize={
												variant === 'link'
													? 'sm'
													: 'md'
											}
											aria-hidden='true'
											{...link.icon}
										/>
									</Link>
								</ListItem>
							);
						})}
					</List>
				</div>
			</ErrorBoundary>
		);
	},
);

export default SocialIcons;
