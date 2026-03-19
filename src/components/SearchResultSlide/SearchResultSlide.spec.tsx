/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import SearchResultSlide, {
	SearchResultSlideProps,
} from './SearchResultSlide';
import { ImageType } from '../../types/shared';
import { dangerousHtmlToText } from '../../utils/utils';

expect.extend(toHaveNoViolations);

const image: ImageType = {
	id: 'image-id',
	sources: [
		{
			url: 'https://picsum.photos/seed/search-result-slide/225/150',
			width: 225,
			height: 150,
			type: 'jpg',
			minScreenWidth: '1000px',
		},
		{
			url: 'https://picsum.photos/seed/search-result-slide/920/400',
			width: 920,
			height: 400,
			type: 'jpg',
			minScreenWidth: '600px',
		},
		{
			url: 'https://picsum.photos/seed/search-result-slide/520/356',
			width: 520,
			height: 356,
			type: 'jpg',
			minScreenWidth: '375px',
		},
	],
	defaultSource: {
		url: 'https://picsum.photos/seed/search-result-slide/328/224',
		width: 328,
		height: 224,
	},
	credit: 'Some credit',
	altText: 'This is alt text',
};

const args: SearchResultSlideProps = {
	image,
	title: 'Search Result Title',
	description:
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
	pageType: 'Listings',
	link: {
		url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579115/',
	},
	heading: 2,
	fullwidth: false,
};

describe('SearchResultSlide', () => {
	it('should display title, type, path, image, and description', () => {
		render(<SearchResultSlide {...args} />);

		expect(
			screen.getByRole('link', {
				name: dangerousHtmlToText(args.title),
			}),
		).toBeVisible();
		expect(
			screen
				.getByRole('link', {
					name: dangerousHtmlToText(args.title),
				})
				.getAttribute('href'),
		).toBe(args.link.url);
		expect(screen.getByText(String(args.pageType))).toBeVisible();
		expect(
			screen.getByText(
				/\/listing\/search-result-image-tidbit-title\/579115\//,
			),
		).toBeVisible();
		expect(
			screen.getByRole('img', { name: args.image?.altText }),
		).toBeVisible();
		expect(
			screen.getByText(/Lorem ipsum dolor sit amet/),
		).toBeVisible();
	});

	it('should handle relative URLs and query params', () => {
		render(
			<SearchResultSlide
				{...args}
				link={{ url: '/example/path?query=test' }}
			/>,
		);

		expect(screen.getByText(/\/example\/path$/)).toBeVisible();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<SearchResultSlide {...args} />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
