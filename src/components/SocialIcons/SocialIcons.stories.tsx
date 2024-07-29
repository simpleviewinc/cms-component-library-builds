import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import SocialIcons, { type SocialIconsProps } from './SocialIcons';
import { socialMedia } from '../../utils/test-data';
import Link from '../Link';
import Icon from '../Icon';
import styles from './SocialIcons.module.css';

type SocialIconsStoryArgs = SocialIconsProps & {
	width?: number;
};

const widthControl = {
	width: {
		control: {
			type: 'number',
			min: 200,
			max: 1000,
			step: 50,
		},
		description:
			'For Storybook testing only and is not a part of the Social Icons compponent. Sets the max-width (px) of the parent container.',
	},
};

export default {
	title: 'Widgets/Social Media Icons',
	component: SocialIcons,
} as Meta<SocialIconsStoryArgs>;

const Template: StoryFn<SocialIconsStoryArgs> = (
	args: SocialIconsStoryArgs,
) => {
	const { width = 400, ...rest } = args;

	return (
		<>
			<style>
				{`
					.social-icons .link {
						width: var(--space-10);
						color: var(--social-icon-color-override, var(--brand-600));
						background-color: var(--social-icon-background-override, var(--base-white));
						border-radius: var(--radius-md);
					}
				`}
			</style>
			<div
				style={
					{
						'--social-icon-title-color-override':
							'var(--base-white)',
						maxWidth: `${width}px`,
						backgroundColor: 'var(--brand-600)',
					} as React.CSSProperties
				}
			>
				<SocialIcons {...rest}>
					{socialMedia.map((link) => {
						const siteName =
							link.social_network.split(/[-_]/)[0];

						return (
							<li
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
										iconSize='md'
										aria-hidden='true'
										{...link.icon}
									/>
								</Link>
							</li>
						);
					})}
				</SocialIcons>
			</div>
		</>
	);
};

export const Default = Template.bind({});
Default.args = {
	width: 400,
};
Default.argTypes = widthControl;

export const WithTitle = Template.bind({});
WithTitle.args = {
	variant: 'light-button',
	title: 'Follow Us',
	width: 600,
};
WithTitle.argTypes = widthControl;
