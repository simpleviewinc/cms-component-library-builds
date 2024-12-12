import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import Accordion, { AccordionProps } from './Accordion';
import AccordionTab from './Tab/AccordionTab';
import { Text } from '../Text';
import Button from '../Button';
import Map, { MapProviders } from '../Map';
import { listingsCategoryMapping } from '../../utils/test-data/LEO/ListingTestData';

const content = (
	<Text>
		So you two dig up, dig up dinosaurs? Eventually, you do plan to
		have dinosaurs on your dinosaur tour, right? Yeah, but John, if
		The Pirates of the Caribbean breaks down, the pirates don&apos;t
		eat the tourists. Eventually, you do plan to have dinosaurs on
		your dinosaur tour, right?
	</Text>
);
const stringContent =
	"So you two dig up, dig up dinosaurs? Eventually, you do plan to have dinosaurs on your dinosaur tour, right? Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Eventually, you do plan to have dinosaurs on your dinosaur tour, right?";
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
const mapContent = (
	<div>
		<Map
			provider={MapProviders.google}
			pois={[]}
			listingsCategoryMap={listingsCategoryMapping}
		/>
	</div>
);

const htmlContent = (
	<div>
		<h3>HTML Content</h3>
		<br />
		<p>This is a paragraph within an accordion tab.</p>
		<ul>
			<li>Item 1</li>
			<li>Item 2</li>
			<li>Item 3</li>
		</ul>
	</div>
);

const idPrefix = Date.now();

export default {
	title: 'Widgets/Accordion',
	component: Accordion,
} as Meta<typeof Accordion>;

const Template: StoryFn<typeof Accordion> = (args: AccordionProps) => {
	const { defaultOpen, children } = args;

	return (
		<div style={{ marginBlock: '2rem' }}>
			<Accordion
				defaultOpen={defaultOpen}
				{...args}
			>
				{children}
			</Accordion>
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	defaultOpen: 'none',
	headingTitle: 'Accordion',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		name: 'chevron-right',
		appearance: 'solid',
		iconSize: 'sm',
	},
	heading: 3,
	children: (
		<>
			<AccordionTab
				id={`${idPrefix}-1`}
				label='Button content'
			>
				{contentWithButton}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-2`}
				label='HTML content'
			>
				{htmlContent}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-3`}
				label='String content'
			>
				{stringContent}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-4`}
				label='Accordion to Jeff with a really really long title that will wrap on a new line'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-5`}
				label='Map content'
			>
				{mapContent}
			</AccordionTab>
		</>
	),
};
Default.parameters = {
	layout: 'fullscreen',
};

export const AllTabsOpen = Template.bind({});
AllTabsOpen.args = {
	defaultOpen: 'all',
	headingTitle: 'Accordion',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		name: 'chevron-right',
		appearance: 'solid',
		iconSize: 'sm',
	},
	heading: 3,
	children: (
		<>
			<AccordionTab
				id={`${idPrefix}-1`}
				label='Button content'
			>
				{contentWithButton}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-2`}
				label='HTML content'
				disabled
			>
				{htmlContent}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-3`}
				label='String content'
			>
				{stringContent}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-4`}
				label='Accordion to Jeff with a really really long title that will wrap on a new line'
			>
				{content}
			</AccordionTab>
		</>
	),
};
AllTabsOpen.parameters = {
	layout: 'fullscreen',
};

export const OneTabOpen = Template.bind({});
OneTabOpen.args = {
	defaultOpen: `${idPrefix}-3`,
	headingTitle: 'Accordion',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		name: 'chevron-right',
		appearance: 'solid',
		iconSize: 'sm',
	},
	heading: 3,
	children: (
		<>
			<AccordionTab
				id={`${idPrefix}-1`}
				label='Button content'
			>
				{contentWithButton}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-2`}
				label='HTML content'
			>
				{htmlContent}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-3`}
				label='String content'
			>
				{stringContent}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-4`}
				label='Accordion to Jeff with a really really long title that will wrap on a new line'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-5`}
				label='Map content'
			>
				{mapContent}
			</AccordionTab>
		</>
	),
};
OneTabOpen.parameters = {
	layout: 'fullscreen',
};

export const MultipleTabsOpen = Template.bind({});
MultipleTabsOpen.args = {
	defaultOpen: [`${idPrefix}-1`, `${idPrefix}-2`],
	headingTitle: 'Accordion',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		name: 'chevron-right',
		appearance: 'solid',
		iconSize: 'sm',
	},
	heading: 3,
	children: (
		<>
			<AccordionTab
				id={`${idPrefix}-1`}
				label='Button content'
			>
				{contentWithButton}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-2`}
				label='HTML content'
			>
				{htmlContent}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-3`}
				label='String content'
			>
				{stringContent}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-4`}
				label='Accordion to Jeff with a really really long title that will wrap on a new line'
			>
				{content}
			</AccordionTab>
			<AccordionTab
				id={`${idPrefix}-5`}
				label='Map content'
			>
				{mapContent}
			</AccordionTab>
		</>
	),
};
MultipleTabsOpen.parameters = {
	layout: 'fullscreen',
};
