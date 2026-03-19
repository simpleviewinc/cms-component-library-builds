/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import AlternatingBanner from './AlternatingBanner';
import lodgingCollectionTestData from '../../utils/test-data/collections/LodgingCollectionTestData';
import eventCollectionTestData from '../../utils/test-data/collections/EventCollectionTestData';
import trailCollectionTestData from '../../utils/test-data/collections/TrailCollectionTestData';
import blogCollectionTestData from '../../utils/test-data/collections/BlogCollectionTestData';
import { mediaGalleryAlbumCollectionTestData } from '../../utils/test-data/collections/MediaGalleryCollectionTestData';
import { LinkProps } from '../Link';
import { transformCollectionsToBanner } from '../Banner/Banner.stories';

expect.extend(toHaveNoViolations);

const dataObj = [
	{
		...transformCollectionsToBanner(lodgingCollectionTestData[0]),
		buttonText: 'CTA Lodging Button',
	},
	{
		...transformCollectionsToBanner(eventCollectionTestData[0]),
		buttonText: 'CTA Event Button',
	},
	{
		...transformCollectionsToBanner(trailCollectionTestData[0]),
		buttonText: 'CTA Trail Button',
	},
	{
		...transformCollectionsToBanner(
			mediaGalleryAlbumCollectionTestData[0],
		),
		buttonText: 'CTA Media Button',
	},
	{
		...transformCollectionsToBanner(blogCollectionTestData[0]),
		buttonText: 'CTA Blog Button',
	},
	{
		...transformCollectionsToBanner(lodgingCollectionTestData[0]),
	},
];
const titleString = 'Test Title';
const linkObj: LinkProps = {
	to: {
		url: 'https://www.simpleviewinc.com',
		target: '_blank',
	},
};

describe('Alternating Banner', () => {
	it('renders an alternating banner with link and title and correct number of slides', () => {
		render(
			<AlternatingBanner
				data={dataObj}
				title={titleString}
				headerLink={linkObj}
				headerHeading={6}
				data-testid='alt-banner'
			/>,
		);
		const banner = screen.getByTestId('alt-banner');
		const button = screen.getByRole('link', {
			name: 'View All',
		});
		const articles = screen.getAllByRole('article');
		const headingEl = screen.getByRole('heading', {
			level: 6,
			name: titleString,
		});
		expect(banner).toBeInTheDocument();
		expect(button).toBeInTheDocument();
		expect(articles).toHaveLength(dataObj.length);
		expect(headingEl).toBeInTheDocument();
	});

	it('renders a link with custom label', () => {
		const label = 'CTA Button Label';

		render(
			<AlternatingBanner
				data={dataObj}
				title={titleString}
				headerLink={linkObj}
				headerButtonText={label}
				data-testid='alt-banner'
			/>,
		);

		const button = screen.getByRole('link', {
			name: label,
		});
		expect(button).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const label = 'CTA Button Label';
		const { container } = render(
			<AlternatingBanner
				data={dataObj}
				title={titleString}
				headerLink={linkObj}
				headerButtonText={label}
				data-testid='alt-banner'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
