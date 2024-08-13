import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import LEOModule, {
	LEOModuleProps,
} from './LEOModule';

export default {
	title: 'Modules/LEO Module',
	component: LEOModule,
} as Meta<typeof LEOModule>;

const Template: StoryFn<typeof LEOModule> = (
	args: LEOModuleProps,
) => {
	return <LEOModule {...args} />;
};

export const Standard = Template.bind({});
Standard.args = {
	type: 'listings',
};
