/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { faPaw } from '@fortawesome/pro-solid-svg-icons';
import IconTidbit from './IconTidbit';
import * as testData from '../../utils/test-data';

expect.extend(toHaveNoViolations);

describe('IconTidbit', () => {
	it('should apply the heading prop correctly', () => {
		render(
			<IconTidbit
				data={{
					...testData.slide,
					icon: { name: 'paw', appearance: 'solid' },
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				heading={6}
			/>,
		);
		expect(
			screen.getByRole('heading', { level: 6 }),
		).toHaveTextContent(testData.slide.title);
	});

	it('should render the title text', () => {
		render(
			<IconTidbit
				data={{
					...testData.slide,
					icon: { name: 'paw', appearance: 'solid' },
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				heading={6}
			/>,
		);
		expect(
			screen.getByText(testData.slide.title),
		).toBeInTheDocument();
	});

	it('should render the description text', () => {
		render(
			<IconTidbit
				data={{
					...testData.slide,
					icon: { name: 'paw', appearance: 'solid' },
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				heading={6}
			/>,
		);
		if (testData.slide.description) {
			expect(
				screen.getByText(testData.slide.description),
			).toBeInTheDocument();
		}
	});

	it('should render the icon', () => {
		render(
			<IconTidbit
				data={{
					...testData.slide,
					icon: { def: faPaw },
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				heading={6}
				data-testid='test-icon-tidbit'
			/>,
		);
		const icontidbit = screen.getByTestId('test-icon-tidbit');
		const icon = icontidbit.querySelector(`[data-icon='paw']`);
		expect(icon).toBeInTheDocument();
	});

	it('should render the number as an icon', () => {
		render(
			<IconTidbit
				data={{
					...testData.slide,
					icon: 41,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				heading={6}
				data-testid='test-icon-tidbit'
			/>,
		);
		const icontidbit = screen.getByTestId('test-icon-tidbit');
		expect(icontidbit).toHaveTextContent('41');
	});

	it('should render a link', () => {
		render(
			<IconTidbit
				data={{
					...testData.slide,
					icon: { name: 'paw', appearance: 'solid' },
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				heading={6}
			/>,
		);
		const titleLink = screen.getByRole('link');
		expect(titleLink).toBeInTheDocument();
		expect(titleLink).toHaveAttribute('href', testData.slide.url);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<IconTidbit
				data={{
					...testData.slide,
					icon: { name: 'paw', appearance: 'solid' },
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				heading={6}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
