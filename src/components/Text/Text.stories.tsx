import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import Text from './Text';
import TextStyleVariants from './TextStyleVariants';

export default {
	title: 'Components/UI/Elements/Text',
	component: Text,
	argTypes: {
		variant: {
			control: {
				type: 'select',
				options: Object.keys(TextStyleVariants),
			},
		},
	},
} as ComponentMeta<typeof Text>;

const Template: ComponentStory<typeof Text> = (args) => {
	const { children } = args;
	return <Text {...args}>{children}</Text>;
};

export const Header1 = Template.bind({});
Header1.args = {
	as: 'h1',
	children: 'This is an h1 header string',
	variant: 'heading1',
};

export const Header2 = Template.bind({});
Header2.args = {
	as: 'h2',
	children: (
		<span>
			JSX span h2 header with a class of `cool-header` with an{' '}
			<i>italic</i> tag
		</span>
	),
	variant: 'heading2',
	className: 'cool-header',
};

export const Body1 = Template.bind({});
Body1.args = {
	as: 'p',
	className: 'some test',
	children:
		'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
};

export const Body2 = Template.bind({});
Body2.args = {
	variant: 'body2',
	children:
		'default "as" prop... Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
};

export const Span = Template.bind({});
Span.args = {
	variant: 'heading1',
	children: (
		<span>
			This is JSX text wrapped in a span tag, with a{' '}
			<strong>strong</strong> tag
		</span>
	),
};
