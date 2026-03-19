import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import Jumplist, { type JumplistProps } from './Jumplist';
import JumplistItem from './JumplistItem';
import { Text } from '../Text';

export default {
	title: 'Widgets/Jumplist',
	component: Jumplist,
} as Meta<typeof Jumplist>;

const Template: StoryFn<typeof Jumplist> = (args: JumplistProps) => {
	return (
		<div style={{ paddingBlock: '1rem' }}>
			<Jumplist {...args} />
		</div>
	);
};

const DummyContent = () => (
	<Text
		as='p'
		variant='bodyLg'
		weight='regular'
	>
		At vero eos et accusamus et iusto odio dignissimos ducimus qui
		blanditiis praesentium voluptatum deleniti atque corrupti quos
		dolores et quas molestias excepturi sint occaecati cupiditate
		non provident, similique sunt in culpa qui officia deserunt
		mollitia animi, id est laborum et dolorum fuga. Et harum quidem
		rerum facilis est et expedita distinctio.
		<br />
		<br />
		Nam libero tempore, cum soluta nobis est eligendi optio cumque
		nihil impedit quo minus id quod maxime placeat facere possimus,
		omnis voluptas assumenda est, omnis dolor repellendus.
		Temporibus autem quibusdam et aut officiis debitis aut rerum
		necessitatibus saepe eveniet ut et voluptates repudiandae.
	</Text>
);

export const Default = Template.bind({});
Default.args = {
	title: 'Jump List Title',
	heading: 2,
	navColumns: 1,
	fullwidth: false,
	items: [
		<JumplistItem
			key='2'
			title='Heading Style 2'
			titleVariant='displayMd'
		>
			<DummyContent />
		</JumplistItem>,
		<JumplistItem
			key='3'
			title='Heading Style 3'
			titleVariant='displaySm'
		>
			<DummyContent />
		</JumplistItem>,
		<JumplistItem
			key='4'
			title='Heading Style 4'
			titleVariant='displayXs'
		>
			<DummyContent />
		</JumplistItem>,
		<JumplistItem
			key='1'
			title='Hidden Title Item'
			hideTitle
		>
			<p style={{ fontWeight: 'bold' }}>
				The title for this Jumplist Item is hidden.
			</p>
		</JumplistItem>,
	],
};
Default.argTypes = {
	items: {
		control: {
			disable: true,
		},
	},
};
Default.parameters = {
	layout: 'fullscreen',
};
