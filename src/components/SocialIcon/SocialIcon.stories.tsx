import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faPinterestP } from '@fortawesome/free-brands-svg-icons';
import SocialIcon, {
	type SocialIconProps,
	SocialTypes,
} from './SocialIcon';
import { socialMedia } from '../../utils/test-data';

export default {
	title: 'UI Controls/Social Media Icon',
	component: SocialIcon,
	globals: {
		backgrounds: { value: 'dark' },
	},
} as Meta<SocialIconProps>;

const Template: StoryFn<typeof SocialIcon> = (
	args: SocialIconProps,
) => {
	return <SocialIcon {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	socialName: socialMedia[0].social_network as keyof SocialTypes,
	sizeVariant: 'sm',
	link: socialMedia[0].link,
};

export const CustomSocial = Template.bind({});
CustomSocial.args = {
	socialName: 'custom',
	sizeVariant: 'sm',
	link: {
		url: 'http://www.pinterest.com',
		target: '_blank',
	},
	customIcon: {
		def: faPinterestP,
	},
};
