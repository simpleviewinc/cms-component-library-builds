/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import {
	faChevronRight,
	faList,
} from '@fortawesome/pro-solid-svg-icons';
import PageBlogIndex, { PageBlogIndexProps } from './PageBlogIndex';
import * as testData from '../../utils/test-data';
import navCollectionTestData from '../../utils/test-data/collections/NavigationCollectionTestData';

expect.extend(toHaveNoViolations);

const { listingsCategoryMap } = testData;

const navLinksWithoutShow = navCollectionTestData.map(
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	({ show, ...rest }) => rest,
);

const props: PageBlogIndexProps = {
	navProps: {
		'aria-label': 'Categories',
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
	listingsCategoryMap,
	posts: [
		testData.blog,
		testData.blog,
		testData.blog,
		testData.blog,
		testData.blog,
		testData.blog,
		testData.blog,
		testData.blog,
		testData.blog,
		testData.blog,
	],
};

describe('PageBlogIndex', () => {
	it('should not have any testable a11y violations', async () => {
		const { container } = render(<PageBlogIndex {...props} />);

		const results = await axe(container, {
			rules: {
				// Turning off unique landmarks as we have mobile and desktop pagination
				// that show in the screen one at a time and require the same aria label
				'landmark-unique': { enabled: false },
			},
		});

		expect(results).toHaveNoViolations();
	});
});
