import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import SocialIcons, { type SocialIconsProps } from './SocialIcons';
import { socialMedia } from '../../utils/test-data';

type SocialIconsStoryArgs = SocialIconsProps & {
	width?: number;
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

	return (
		<div
			style={{
				maxWidth: `${width}px`,
				padding: '1.25rem',
				backgroundColor: containerBackgroundColor,
			}}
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

Default.argTypes = {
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
