/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { createArgs } from '../ImageTidbit/ImageTidbit.stories';
import * as testData from '../../utils/test-data';
import YouMayAlsoLike from './YouMayAlsoLike';

expect.extend(toHaveNoViolations);
const title = 'Test Title';
const testYmalData = [
	createArgs(testData.attraction),
	createArgs(testData.event),
	createArgs(testData.offer),
	createArgs(testData.blog),
	createArgs(testData.slide),
	createArgs(testData.restaurant),
];

describe('You May Also Like', () => {
	it('should render with a title', () => {
		render(
			<YouMayAlsoLike
				data-testid='ymal-id'
				title={title}
				slides={testYmalData.slice(0, 3)}
				heading={6}
			/>,
		);
		const ymal = screen.getByTestId('ymal-id');
		const heading = screen.getByRole('heading', { level: 6 });

		expect(ymal).toBeVisible();
		expect(heading).toHaveTextContent(title);
	});

	it('should render all slides with no max set', () => {
		render(
			<YouMayAlsoLike
				data-testid='ymal-id'
				title={title}
				slides={testYmalData}
			/>,
		);
		const ymal = screen.getByTestId('ymal-id');

		testYmalData.forEach((item) => {
			const slideTitle = ymal.textContent?.includes(item.title);
			expect(slideTitle).toBeTruthy();
		});
	});

	it('should render all slides with a max set', () => {
		const MAX = 1;
		render(
			<YouMayAlsoLike
				data-testid='ymal-id'
				title={title}
				slides={testYmalData}
				maxResults={MAX}
			/>,
		);
		const ymal = screen.getByTestId('ymal-id');

		testYmalData.forEach((item, index) => {
			const slideTitle = ymal.textContent?.includes(item.title);
			if (index < MAX) {
				expect(slideTitle).toBeTruthy();
			} else {
				expect(slideTitle).toBeFalsy();
			}
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<YouMayAlsoLike
				title={title}
				slides={testYmalData}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
