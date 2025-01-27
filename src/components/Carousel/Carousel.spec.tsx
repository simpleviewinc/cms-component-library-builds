/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Carousel from './Carousel';
import * as testData from '../../utils/test-data';
import { DataType } from '../../types/data-types';
import { LinkProps } from '../Link';

expect.extend(toHaveNoViolations);

const data: DataType[] = [
	testData.slide,
	{ hasTripBuilder: true, ...testData.accommodation },
	{ hasTripBuilder: true, ...testData.restaurant },
	{ hasTripBuilder: true, ...testData.offer },
	{ hasTripBuilder: true, ...testData.attraction },
	{ hasTripBuilder: true, ...testData.event },
	{ hasTripBuilder: true, ...testData.bookDirect },
	{ hasTripBuilder: true, ...testData.blog },
];

const link: LinkProps = {
	to: {
		url: 'https://www.simpleviewinc.com',
		target: '_blank',
	},
};

// Mock the dynamic import
const createMockComponent = (testId: string) => {
	const MockComponent: React.FC = () => (
		<div data-testid={testId}>{`${testId} Component`}</div>
	);
	return MockComponent;
};

// Mock the dynamic imports
jest.mock('../Card', () => createMockComponent('card'));
jest.mock('../Cover', () => createMockComponent('cover'));
jest.mock('../DateTidbit', () => createMockComponent('datetidbit'));
jest.mock('../IconTidbit', () => createMockComponent('icontidbit'));
jest.mock('../IconTile', () => createMockComponent('icontile'));
jest.mock('../ImageTidbit', () => createMockComponent('imagetidbit'));
jest.mock('../Postcard', () => createMockComponent('postcard'));
jest.mock('../Tidbit', () => createMockComponent('tidbit'));
jest.mock('../Tile', () => createMockComponent('tile'));
// add/remove as needed

describe('Carousel', () => {
	afterEach(() => {
		jest.clearAllMocks();
	});

	it('should render carousel title and heading', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		const headingLevel = 3;
		const title = 'Carousel Title';
		render(
			<Carousel
				dataArray={data}
				listingsCategoryMap={testData.listingsCategoryMap}
				componentType='card'
				carouselTitle={title}
				carouselLink={link}
				carouselHeading={headingLevel}
				data-testid='test-carousel'
			/>,
		);

		// This is testing implicitly that the heading is rendered at the right level
		const heading = await screen.findByRole('heading', {
			level: headingLevel,
			name: title,
		});
		expect(heading).toBeInTheDocument();
	});

	it('should render carousel link, name and button', async () => {
		render(
			<Carousel
				dataArray={data}
				listingsCategoryMap={testData.listingsCategoryMap}
				componentType='card'
				carouselTitle='Carousel Title'
				carouselButtonName='Carousel Button Name'
				carouselLink={link}
				data-testid='test-carousel'
			/>,
		);

		const linkEl = await screen.findByRole('link', {
			name: 'Carousel Button Name',
		});

		expect(linkEl).toBeInTheDocument();
		expect(linkEl).toHaveAttribute(
			'href',
			'https://www.simpleviewinc.com',
		);
		expect(linkEl.querySelector('svg')).toHaveClass(
			'fa-chevron-right',
		);
	});

	it('should dynamically render a card', async () => {
		render(
			<Carousel
				dataArray={data}
				listingsCategoryMap={testData.listingsCategoryMap}
				componentType='card'
				carouselTitle='Carousel Title'
				carouselLink={link}
				data-testid='test-carousel'
			/>,
		);

		const cards = await screen.findAllByTestId('card');
		const test = await screen.findByTestId('test-carousel');
		expect(test).toHaveClass('card');
		expect(test).not.toHaveClass('cover');
		cards.forEach((card) => {
			expect(card).toBeInTheDocument();
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Carousel
				dataArray={data}
				listingsCategoryMap={testData.listingsCategoryMap}
				componentType='card'
				carouselTitle='Card'
				carouselLink={link}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
