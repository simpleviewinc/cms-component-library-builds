import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Jumplist, { type JumplistProps } from './Jumplist';
import JumplistItem from './JumplistItem';
import { Text } from '../Text';

export default {
	title: 'Widgets/Jumplist',
	component: Jumplist,
} as Meta<typeof Jumplist>;

const Template: StoryFn<typeof Jumplist> = (args: JumplistProps) => {
	return <Jumplist {...args} />;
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
	heading: 1,
	items: [
		<JumplistItem
			title='Heading Style 2'
			key='2'
			titleVariant='displayMd'
			heading={2}
		>
			<DummyContent />
		</JumplistItem>,
		<JumplistItem
			title='Heading Style 3'
			key='3'
			titleVariant='displaySm'
			heading={3}
		>
			<DummyContent />
		</JumplistItem>,
		<JumplistItem
			title='Heading Style 4'
			key='4'
			titleVariant='displayXs'
			heading={4}
		>
			<DummyContent />
		</JumplistItem>,
	],
};
