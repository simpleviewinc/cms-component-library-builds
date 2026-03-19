import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { List, ListItem } from './List';

const dummyData = [
	{
		id: 'li1',
		text: `Life, uh, finds a way.`,
	},
	{
		id: 'li2',
		text: `I gave it a cold? I gave it a virus. A computer virus. Checkmate...`,
	},
	{
		id: 'li3',
		text: `You're a very talented young man, with your own clever thoughts and ideas. Do you need a manager?`,
	},
	{
		id: 'li4',
		text: `Must go faster.`,
	},
	{
		id: 'li5',
		text: `Some text that covers more than one line. Do you have any idea how long it takes those cups to decompose. Remind me to thank John for a lovely weekend. Must go faster. I gave it a cold? I gave it a virus. A computer virus. Did he just throw my cat out of the window? Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. I was part of something special. Hey, you know how I'm, like, always trying to save the planet? Here's my chance. God creates dinosaurs. God destroys dinosaurs. God creates Man. Man destroys God. Man creates Dinosaurs. Is this my espresso machine? Wh-what is-h-how did you get my espresso machine?`,
	},
];

export default {
	title: 'Layouts/Modular/List',
	component: List,
} as Meta<typeof List>;

const Template: StoryFn<typeof List> = (
	args: React.ComponentProps<typeof List>,
) => {
	const { children } = args;
	return <List {...args}>{children}</List>;
};

// unordered lists
export const UnorderedList = Template.bind({});
UnorderedList.args = {
	type: 'unordered',
	showListMarkers: true,
	children: dummyData.map((item) => (
		<ListItem key={item.id}>{item.text}</ListItem>
	)),
};

export const UnorderedListWithoutMarkers = Template.bind({});
UnorderedListWithoutMarkers.args = {
	type: 'unordered',
	showListMarkers: false,
	children: dummyData.map((item) => (
		<ListItem key={item.id}>{item.text}</ListItem>
	)),
};

export const UnorderedListWithSublists = Template.bind({});
UnorderedListWithSublists.args = {
	type: 'unordered',
	showListMarkers: true,
	children: dummyData.map((item, index) => {
		return (
			<ListItem key={item.id}>
				{item.text}

				{index === 2 && (
					<List
						type='unordered'
						showListMarkers
					>
						{dummyData.slice(0, 2).map((childItem, ind) => {
							return (
								<ListItem key={childItem.id}>
									{childItem.text}
									{ind === 1 && (
										<List
											type='unordered'
											showListMarkers
										>
											{dummyData
												.slice(2, 4)
												.map((subChildItem) => (
													<ListItem
														key={
															subChildItem.id
														}
													>
														{
															subChildItem.text
														}
													</ListItem>
												))}
										</List>
									)}
								</ListItem>
							);
						})}
					</List>
				)}
			</ListItem>
		);
	}),
};

// ordered lists
export const OrderedList = Template.bind({});
OrderedList.args = {
	type: 'ordered',
	showListMarkers: true,
	children: dummyData.map((item) => (
		<ListItem key={item.id}>{item.text}</ListItem>
	)),
};

export const OrderedListWithoutMarkers = Template.bind({});
OrderedListWithoutMarkers.args = {
	type: 'ordered',
	showListMarkers: false,
	children: dummyData.map((item) => (
		<ListItem key={item.id}>{item.text}</ListItem>
	)),
};

export const OrderedListWithSublists = Template.bind({});
OrderedListWithSublists.args = {
	type: 'ordered',
	showListMarkers: true,
	children: dummyData.map((item, index) => {
		return (
			<ListItem key={item.id}>
				{item.text}

				{index === 2 && (
					<List
						type='ordered'
						showListMarkers
					>
						{dummyData.slice(0, 2).map((childItem, ind) => {
							return (
								<ListItem key={childItem.id}>
									{childItem.text}
									{ind === 1 && (
										<List
											type='ordered'
											showListMarkers
										>
											{dummyData
												.slice(2, 4)
												.map((subChildItem) => (
													<ListItem
														key={
															subChildItem.id
														}
													>
														{
															subChildItem.text
														}
													</ListItem>
												))}
										</List>
									)}
								</ListItem>
							);
						})}
					</List>
				)}
			</ListItem>
		);
	}),
};
