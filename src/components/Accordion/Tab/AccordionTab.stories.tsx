import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import AccordionTab, { AccordionTabProps } from './AccordionTab';
import { Text } from '../../Text';
import Button from '../../Button';

const contentWithButton = (
	<div
		style={{
			display: 'flex',
			flexDirection: 'column',
			gap: '20px',
		}}
	>
		<Text>
			So you two dig up, dig up dinosaurs? Eventually, you do plan
			to have dinosaurs on your dinosaur tour, right? Yeah, but
			John, if The Pirates of the Caribbean breaks down, the
			pirates don&apos;t eat the tourists. Eventually, you do plan
			to have dinosaurs on your dinosaur tour, right?
		</Text>
		<Button
			style={{ maxWidth: 'fit-content' }}
			variant='secondaryGray'
		>
			Button
		</Button>
	</div>
);

export default {
	title: 'Widgets/Accordion/Tab',
	component: AccordionTab,
} as Meta<typeof AccordionTab>;

const Template: StoryFn<typeof AccordionTab> = (
	args: AccordionTabProps,
) => {
	const { children } = args;

	return (
		<div style={{ marginBlock: '2rem' }}>
			<AccordionTab {...args}>{children}</AccordionTab>
		</div>
	);
};

export const IndividualTab = Template.bind({});
IndividualTab.args = {
	children: contentWithButton,
	id: 'test-id-1',
	label: 'Test Label',
};
