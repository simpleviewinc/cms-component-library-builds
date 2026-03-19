import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import {
	faChevronRight,
	faList,
} from '@fortawesome/pro-solid-svg-icons';
import PageBlogIndex, {
	type PageBlogIndexProps,
} from './PageBlogIndex';
import * as testData from '../../utils/test-data';
import { createArgs } from '../Postcard/Postcard.stories';
import navCollectionTestData from '../../utils/test-data/collections/NavigationCollectionTestData';

export default {
	title: 'Modules/Blog Index Page',
	component: PageBlogIndex,
} as Meta<typeof PageBlogIndex>;

const Template: StoryFn<typeof PageBlogIndex> = (
	args: PageBlogIndexProps,
) => {
	return <PageBlogIndex {...args} />;
};

const navLinksWithoutShow = navCollectionTestData.map(
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	({ show, ...rest }) => rest,
);

export const Default = Template.bind({});
Default.args = {
	navProps: {
		navLinks: navLinksWithoutShow,
		triggerButtonText: 'All Categories',
		triggerButtonProps: {
			size: 'large',
			variant: 'primary',
			endIcon: {
				def: faList,
				iconSize: 'sm',
			},
			'aria-label': 'All Categories',
		},
		linkIcon: {
			def: faChevronRight,
			iconSize: 'sm',
		},
		navLinkDescriptorText: 'Blog Categories:',
	},
	paginationProps: {
		totalPages: 3,
	},
	posts: [
		createArgs({ ...testData.blog, recid: 1 }),
		createArgs({ ...testData.blog, recid: 1 }),
		createArgs({ ...testData.blog, recid: 1 }),
		createArgs({ ...testData.blog, recid: 1 }),
		createArgs({ ...testData.blog, recid: 1 }),
		createArgs({ ...testData.blog, recid: 1 }),
		createArgs({ ...testData.blog, recid: 1 }),
		createArgs({ ...testData.blog, recid: 1 }),
		createArgs({ ...testData.blog, recid: 1 }),
		createArgs({ ...testData.blog, recid: 1 }),
	],
};
Default.parameters = {
	layout: 'fullscreen',
};
