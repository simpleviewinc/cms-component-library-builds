import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import { Panel, PanelColumn, PanelProps } from './Panel';
import ErrorTestComponent from '../../lib/ErrorTestComponent';

const dummyData = {
	evenCol: (
		<PanelColumn size={6}>
			<h2>This is a size 6 column</h2>
			<p>
				Eventually, you do plan to have dinosaurs on your
				dinosaur tour, right? Remind me to thank John for a
				lovely weekend. You&apos;re a very talented young man,
				with your own clever thoughts and ideas. Do you need a
				manager? Hey, you know how I&apos;m, like, always trying
				to save the planet? Here&apos;s my chance.
			</p>
		</PanelColumn>
	),
	smallCol: (
		<PanelColumn size={4}>
			<h2>This is a size 4 column</h2>
			<p>
				Yeah, but your scientists were so preoccupied with
				whether or not they could, they didn&apos;t stop to
				think if they should. You really think you can fly that
				thing? You really think you can fly that thing?
				You&apos;re a very talented young man, with your own
				clever thoughts and ideas. Do you need a manager?
			</p>
		</PanelColumn>
	),
	largeCol: (
		<PanelColumn size={8}>
			<h2>This is a size 8 column</h2>
			<p>
				They&apos;re using our own satellites against us. And
				the clock is ticking. God creates dinosaurs. God
				destroys dinosaurs. God creates Man. Man destroys God.
				Man creates Dinosaurs. Yeah, but John, if The Pirates of
				the Caribbean breaks down, the pirates don&apos;t eat
				the tourists.
			</p>
		</PanelColumn>
	),
	fullCol: (
		<PanelColumn size={12}>
			<h2>This is a size 12 column</h2>
			<p>
				They&apos;re using our own satellites against us. And
				the clock is ticking. God creates dinosaurs. God
				destroys dinosaurs. God creates Man. Man destroys God.
				Man creates Dinosaurs. Yeah, but John, if The Pirates of
				the Caribbean breaks down, the pirates don&apos;t eat
				the tourists.
			</p>
		</PanelColumn>
	),
};

export default {
	title: 'Components/Structure/Panels/Panel',
	component: Panel,
} as ComponentMeta<typeof Panel>;

const Template: ComponentStory<typeof Panel> = (args: PanelProps) => {
	const { children } = args;
	return <Panel {...args}>{children}</Panel>;
};

export const SingleColumn = Template.bind({});
SingleColumn.args = {
	children: dummyData.fullCol,
};

export const TwoColumnsEven = Template.bind({});
TwoColumnsEven.args = {
	children: [dummyData.evenCol, dummyData.evenCol],
};

export const SidebarLeft = Template.bind({});
SidebarLeft.args = {
	children: [dummyData.smallCol, dummyData.largeCol],
};

export const SidebarRight = Template.bind({});
SidebarRight.args = {
	children: [dummyData.largeCol, dummyData.smallCol],
};

export const ThreeColumns = Template.bind({});
ThreeColumns.args = {
	children: [
		dummyData.smallCol,
		dummyData.smallCol,
		dummyData.smallCol,
	],
};

export const ErrorBoundary = Template.bind({});
ErrorBoundary.args = {
	children: (
		<>
			<ErrorTestComponent />
			{dummyData.smallCol}
			{dummyData.smallCol}
		</>
	),
};
