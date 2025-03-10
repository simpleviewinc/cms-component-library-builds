/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { listingsCategoryMapping } from '../../utils/test-data/LEO/ListingTestData';
import { lodgingDetailTestData } from '../../utils/test-data/LEO/detail/ListingDetailTestData';
import LEODetail from './LEODetail';
import headerStyles from './layout/LEOHeaderLayout/LEOHeaderLayout.module.css';

expect.extend(toHaveNoViolations);

describe('LEO Detail', () => {
	it('should display a title', async () => {
		render(
			<LEODetail
				data={lodgingDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');
		const titleIsH1 =
			detail.querySelector(`.${headerStyles.title}`)?.tagName ===
			'H1';
		expect(titleIsH1).toBeTruthy();
	});

	it('should display an image', async () => {
		render(
			<LEODetail
				data={lodgingDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');
		const hasImage =
			detail.querySelector('img')?.getAttribute('alt') ===
			lodgingDetailTestData.media?.[0].altText;
		expect(hasImage).toBeTruthy();
	});

	it('should render custom header children', async () => {
		const headerChildren = (
			<div data-testid='header-child'>Test</div>
		);
		render(
			<LEODetail
				data={lodgingDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				headerChildren={headerChildren}
				data-testid='test-detail'
			/>,
		);
		const child = screen.getByTestId('header-child');
		expect(child).toBeInTheDocument();
	});

	it('should render custom sidebar children', async () => {
		const sidebarChildren = (
			<div data-testid='sidebar-child'>Test</div>
		);
		render(
			<LEODetail
				data={lodgingDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				sidebarChildren={sidebarChildren}
				data-testid='test-detail'
			/>,
		);
		const child = screen.getByTestId('sidebar-child');
		expect(child).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEODetail
				data={lodgingDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
