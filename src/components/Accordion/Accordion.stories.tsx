import { ComponentMeta, ComponentStory } from '@storybook/react';
import React, { Fragment } from 'react';
import { Accordion, AccordionTab, AccordionProps } from './Accordion';
import { Text } from '../Text';

const content = (
	<Text>
		So you two dig up, dig up dinosaurs? Eventually, you do plan to
		have dinosaurs on your dinosaur tour, right? Yeah, but John, if
		The Pirates of the Caribbean breaks down, the pirates don&apos;t
		eat the tourists. Eventually, you do plan to have dinosaurs on
		your dinosaur tour, right?
	</Text>
);
const idPrefix = Date.now();

export default {
	title: 'Components/Layouts/Accordion',
	component: Accordion,
} as ComponentMeta<typeof Accordion>;

const Template: ComponentStory<typeof Accordion> = (
	args: AccordionProps,
) => {
	const { defaultOpen, initialHeightAll, children } = args;

	return (
		<Accordion
			defaultOpen={defaultOpen}
			initialHeightAll={initialHeightAll}
		>
			{children}
		</Accordion>
	);
};

export const AllTabsClosed = Template.bind({});
AllTabsClosed.args = {
	defaultOpen: 'none',
	children: (
		<>
			<AccordionTab
				id={`${idPrefix}-1`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-2`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-3`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
		</>
	),
};

export const AllTabsOpen = Template.bind({});
AllTabsOpen.args = {
	defaultOpen: 'all',
	children: (
		<>
			<AccordionTab
				id={`${idPrefix}-1`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-2`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-3`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
		</>
	),
};

export const FirstTabOpen = Template.bind({});
FirstTabOpen.args = {
	defaultOpen: `${idPrefix}-1`,
	children: (
		<>
			<AccordionTab
				id={`${idPrefix}-1`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-2`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-3`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
		</>
	),
};

export const VariableHeightOpenAll = Template.bind({});
VariableHeightOpenAll.args = {
	defaultOpen: `none`,
	initialHeightAll: 50,
	children: (
		<>
			<AccordionTab
				id={`${idPrefix}-1`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-2`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-3`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
		</>
	),
};

export const VariableHeightOpenSingle = Template.bind({});
VariableHeightOpenSingle.args = {
	defaultOpen: `none`,
	children: (
		<>
			<AccordionTab
				id={`${idPrefix}-1`}
				label='Accordion to Jeff'
				initialHeight={50}
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-2`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-3`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
		</>
	),
};

export const FunIcons = Template.bind({});
FunIcons.args = {
	defaultOpen: `none`,
	children: (
		<>
			<AccordionTab
				openIcon={{
					name: 'bomb',
					appearance: 'solid',
				}}
				closedIcon={{
					name: 'explosion',
					appearance: 'solid',
				}}
				id={`${idPrefix}-1`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				openIcon={{
					name: 'bomb',
					appearance: 'solid',
				}}
				closedIcon={{
					name: 'explosion',
					appearance: 'solid',
				}}
				id={`${idPrefix}-2`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				openIcon={{
					name: 'bomb',
					appearance: 'solid',
				}}
				closedIcon={{
					name: 'explosion',
					appearance: 'solid',
				}}
				id={`${idPrefix}-3`}
				label='Accordion to Jeff'
			>
				{content}
			</AccordionTab>
		</>
	),
};
