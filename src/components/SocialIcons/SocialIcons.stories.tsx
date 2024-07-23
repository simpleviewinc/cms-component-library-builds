import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import SocialIcons, { type SocialIconsProps } from './SocialIcons';
import { socialMedia } from '../../utils/test-data';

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
	const { width = 400, variant = 'link', ...rest } = args;
	const containerBackgroundColor =
		variant === 'light-button' || variant === 'link'
			? 'var(--brand-600)'
			: 'var(--base-white)';
	const titleColor =
		variant === 'dark-button'
			? 'var(--brand-600)'
			: 'var(--base-white)';

	return (
		<div
			style={
				{
					'--social-icon-title-color-override': titleColor,
					maxWidth: `${width}px`,
					padding: '1.25rem',
					backgroundColor: containerBackgroundColor,
				} as React.CSSProperties
			}
		>
			<SocialIcons
				variant={variant}
				{...rest}
			/>
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	links: socialMedia,
	width: 400,
};
Default.argTypes = widthControl;

export const WithTitle = Template.bind({});
WithTitle.args = {
	links: socialMedia,
	variant: 'light-button',
	title: 'Follow Us',
	width: 600,
};
WithTitle.argTypes = widthControl;
