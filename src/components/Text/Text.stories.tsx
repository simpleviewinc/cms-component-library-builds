import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';

import Text from './Text';
import TextStyleVariants from './TextStyleVariants';

export default {
	title: 'System Assets/Text',
	component: Text,
	argTypes: {
		variant: {
			control: {
				type: 'select',
				options: Object.keys(TextStyleVariants),
			},
		},
	},
} as Meta<typeof Text>;

const Template: StoryFn<typeof Text> = (args) => {
	const { children } = args;
	return <Text {...args}>{children}</Text>;
};

export const StringAsChild = Template.bind({});
StringAsChild.args = {
	as: 'h1',
	children: 'This is an h1 header string',
	variant: 'displayXl',
};

export const ElementAsChild = Template.bind({});
ElementAsChild.args = {
	variant: 'bodySm',
	children: (
		<span>
			This is JSX text wrapped in a span tag, with a{' '}
			<strong>strong</strong> tag
		</span>
	),
};

export const DangerouslySetHTMLAsChild = Template.bind({});
DangerouslySetHTMLAsChild.args = {
	variant: 'bodySm',
	dangerouslySetInnerHTML: {
		__html: '<em>This is emphasised text, <strong style="color: maroon">dangerously</strong> rendered.</em>',
	},
};
