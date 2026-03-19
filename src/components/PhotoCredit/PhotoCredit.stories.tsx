import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faCamera } from '@fortawesome/pro-solid-svg-icons';
import PhotoCredit, { type PhotoCreditProps } from './PhotoCredit';

export default {
	title: 'System Assets/Photo Credit',
	component: PhotoCredit,
} as Meta<typeof PhotoCredit>;

const Template: StoryFn<typeof PhotoCredit> = (
	args: PhotoCreditProps,
) => {
	return <PhotoCredit {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	title: 'Atiba Jefferson',
	variant: 'contained',
	icon: faCamera,
	hideIcon: false,
};
