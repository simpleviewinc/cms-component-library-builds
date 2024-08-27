import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import {
	HeadingType,
	SVComponentWithChildren,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { Text } from '../Text';
import styles from './SocialIconContainer.module.css';

export type SocialIconContainerProps = {
	/**
	 * Optional title
	 */
	title?: string;
	/**
	 * Heading level for the title. Defaults to `2`
	 */
	heading?: HeadingType;
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Social Icons component displays any number of social media links with icons, plus an optional title.
 *
 * The following CSS variables can be used to override default styles:
 * - `--social-icon-title-color-override` sets the color of the title, if one is present.
 * - Also see `SocialIcon` component for icon specific variables.
 */
const SocialIconContainer = forwardRef<
	HTMLDivElement,
	SocialIconContainerProps
>(function SocialIconContainer(
	{
		children,
		title = undefined,
		heading = 2,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: ['social-icons', ...className.trim().split(' ')],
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
});

export default SocialIconContainer;
