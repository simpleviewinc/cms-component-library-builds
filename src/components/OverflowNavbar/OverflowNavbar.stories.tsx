import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import {
	faChevronRight,
	faList,
} from '@fortawesome/pro-solid-svg-icons';
import OverflowNavbar, {
	type OverflowNavbarProps,
} from './OverflowNavbar';
import { Panel, PanelColumn } from '../Panel';
import navCollectionTestData from '../../utils/test-data/collections/NavigationCollectionTestData';

export default {
	title: 'Widgets/ Overflow Navbar',
	component: OverflowNavbar,
	parameters: {
		layout: 'fullscreen',
	},
} as Meta<typeof OverflowNavbar>;

const Template: StoryFn<typeof OverflowNavbar> = (
	args: OverflowNavbarProps,
) => {
	return <OverflowNavbar {...args} />;
};

const navLinksWithoutShow = navCollectionTestData.map(
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	({ show, ...rest }) => rest,
);

export const Default = Template.bind({});
Default.args = {
	navLinks: navLinksWithoutShow as OverflowNavbarProps['navLinks'],
	triggerButtonText: 'All Categories',
	triggerButtonTextMobile: 'All Categories Mobile',
	triggerButtonProps: {
		size: 'large',
		variant: 'primary',
		endIcon: {
			def: faList,
		},
		'aria-label': 'All Categories',
	},
	triggerButtonMobileProps: {
		size: 'small',
		variant: 'primary',
		endIcon: {
			def: faList,
		},
		'aria-label': 'All Categories Mobile',
	},
	linkIcon: {
		def: faChevronRight,
		iconSize: 'sm',
	},
	navLinkDescriptorText: 'Blog Categories:',
};

const TemplateWithPanel: StoryFn<typeof OverflowNavbar> = (
	args: OverflowNavbarProps,
) => {
	return (
		<Panel>
			<PanelColumn size={6}>
				<OverflowNavbar {...args} />
			</PanelColumn>
		</Panel>
	);
};

export const OverflowNavbarInPanel = TemplateWithPanel.bind({});
OverflowNavbarInPanel.args = {
	navLinks: navLinksWithoutShow as OverflowNavbarProps['navLinks'],
	triggerButtonText: 'All Categories',
	triggerButtonTextMobile: 'All Categories Mobile',
	triggerButtonProps: {
		size: 'large',
		variant: 'primary',
		endIcon: {
			def: faList,
		},
		'aria-label': 'All Categories',
	},
	triggerButtonMobileProps: {
		size: 'small',
		variant: 'primary',
		endIcon: {
			def: faList,
		},
		'aria-label': 'All Categories Mobile',
	},
	linkIcon: {
		def: faChevronRight,
		iconSize: 'sm',
	},
	navLinkDescriptorText: 'Blog Categories:',
};
