/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import HighlightCard from './HighlightCard';
import lodgingCollectionTestData from '../../utils/test-data/collections/LodgingCollectionTestData';
import { mapSlideData } from './HighlightCard.stories';

expect.extend(toHaveNoViolations);
const dataArr = [
	mapSlideData(lodgingCollectionTestData[0]),
	mapSlideData(lodgingCollectionTestData[1]),
	mapSlideData(lodgingCollectionTestData[2]),
	mapSlideData(lodgingCollectionTestData[3]),
];

describe('HighlightCard', () => {
	it('should render the collection header', () => {
		render(
			<HighlightCard
				headingTitle='TestTitle'
				heading={4}
				slideHeading={5}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				dataArray={dataArr}
			/>,
		);

		expect(
			screen.getByRole('heading', { level: 4 }),
		).toHaveTextContent('TestTitle');

		expect(
			screen.getByRole('link', {
				name: 'View All',
			}),
		).toHaveAttribute('href', lodgingCollectionTestData[0].url);
	});

	it('should not render less than 2 slides', () => {
		render(<HighlightCard dataArray={dataArr} />);

		expect(
			screen.queryByTestId('highlight-card'),
		).not.toBeInTheDocument();
	});

	it('should render no more than 4 slides', () => {
		render(
			<HighlightCard
				slideHeading={6}
				dataArray={[
					...dataArr,
					{ ...mapSlideData(lodgingCollectionTestData[4]) },
				]}
			/>,
		);

		expect(
			screen.queryAllByRole('heading', { level: 6 }),
		).toHaveLength(4);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<HighlightCard
				headingTitle='Test Title'
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				dataArray={dataArr}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
