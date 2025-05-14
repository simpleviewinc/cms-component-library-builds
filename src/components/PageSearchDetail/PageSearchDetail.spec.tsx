/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import PageSearchDetail, {
	PageSearchDetailProps,
} from './PageSearchDetail';

expect.extend(toHaveNoViolations);

const props: PageSearchDetailProps = {
	filterBarProps: {
		query: '',
		filterButtons: [
			{
				name: 'all',
				label: 'All',
				count: 56,
			},
			{
				name: 'listings',
				label: 'Listings',
				count: 20,
				icon: {
					name: 'list',
					appearance: 'regular',
				},
			},
			{
				name: 'blog',
				label: 'Blog',
				count: 14,
				icon: {
					name: 'file-lines',
					appearance: 'regular',
				},
			},
			{
				name: 'articles',
				label: 'Articles',
				count: 10,
				icon: {
					name: 'newspaper',
					appearance: 'regular',
				},
			},
			{
				name: 'pages',
				label: 'Pages',
				count: 6,
				icon: {
					name: 'window',
					appearance: 'regular',
				},
			},
			{
				name: 'offers',
				label: 'Offers',
				count: 5,
				icon: {
					name: 'ticket',
					appearance: 'regular',
				},
			},
			{
				name: 'events',
				label: 'Events',
				count: 1,
				icon: {
					name: 'calendar-days',
					appearance: 'regular',
				},
			},
		],
	},
	paginationProps: {
		totalPages: 25,
	},
	slides: [
		{
			image: {
				id: 'image-id-1',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-1/225/150',
						width: 225,
						height: 150,
						imageFormat: 'jpg',
						minScreenWidth: '680px',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-1/600/410',
						width: 600,
						height: 410,
						imageFormat: 'jpg',
						minScreenWidth: '375px',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/search-result-slide-1/328/224',
					width: 328,
					height: 224,
				},
				credit: 'Some credit',
				altText: 'This is alt text',
			},
			title: 'Search Result Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
			pageType: 'Listings',
			link: {
				url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579115/',
			},
			heading: 2,
		},
		{
			image: {
				id: 'image-id-2',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-2/225/150',
						width: 225,
						height: 150,
						imageFormat: 'jpg',
						minScreenWidth: '680px',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-2/600/410',
						width: 600,
						height: 410,
						imageFormat: 'jpg',
						minScreenWidth: '375px',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/search-result-slide-2/328/224',
					width: 328,
					height: 224,
				},
				credit: 'Some credit',
				altText: 'This is alt text',
			},
			title: 'Search Result Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
			pageType: 'Listings',
			link: {
				url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579116/',
			},
			heading: 2,
		},
		{
			image: {
				id: 'image-id-3',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-3/225/150',
						width: 225,
						height: 150,
						imageFormat: 'jpg',
						minScreenWidth: '680px',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-3/600/410',
						width: 600,
						height: 410,
						imageFormat: 'jpg',
						minScreenWidth: '375px',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/search-result-slide-3/328/224',
					width: 328,
					height: 224,
				},
				credit: 'Some credit',
				altText: 'This is alt text',
			},
			title: 'Search Result Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
			pageType: 'Listings',
			link: {
				url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579117/',
			},
			heading: 2,
		},
		{
			image: {
				id: 'image-id-4',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-4/225/150',
						width: 225,
						height: 150,
						imageFormat: 'jpg',
						minScreenWidth: '680px',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-4/600/410',
						width: 600,
						height: 410,
						imageFormat: 'jpg',
						minScreenWidth: '375px',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/search-result-slide-4/328/224',
					width: 328,
					height: 224,
				},
				credit: 'Some credit',
				altText: 'This is alt text',
			},
			title: 'Search Result Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
			pageType: 'Listings',
			link: {
				url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579118/',
			},
			heading: 2,
		},
		{
			image: {
				id: 'image-id-5',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-5/225/150',
						width: 225,
						height: 150,
						imageFormat: 'jpg',
						minScreenWidth: '680px',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-5/600/410',
						width: 600,
						height: 410,
						imageFormat: 'jpg',
						minScreenWidth: '375px',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/search-result-slide-5/328/224',
					width: 328,
					height: 224,
				},
				credit: 'Some credit',
				altText: 'This is alt text',
			},
			title: 'Search Result Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
			pageType: 'Listings',
			link: {
				url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579119/',
			},
			heading: 2,
		},
		{
			image: {
				id: 'image-id-6',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-6/225/150',
						width: 225,
						height: 150,
						imageFormat: 'jpg',
						minScreenWidth: '680px',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-6/600/410',
						width: 600,
						height: 410,
						imageFormat: 'jpg',
						minScreenWidth: '375px',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/search-result-slide-6/328/224',
					width: 328,
					height: 224,
				},
				credit: 'Some credit',
				altText: 'This is alt text',
			},
			title: 'Search Result Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
			pageType: 'Listings',
			link: {
				url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579120/',
			},
			heading: 2,
		},
		{
			image: {
				id: 'image-id-7',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-7/225/150',
						width: 225,
						height: 150,
						imageFormat: 'jpg',
						minScreenWidth: '680px',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-7/600/410',
						width: 600,
						height: 410,
						imageFormat: 'jpg',
						minScreenWidth: '375px',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/search-result-slide-7/328/224',
					width: 328,
					height: 224,
				},
				credit: 'Some credit',
				altText: 'This is alt text',
			},
			title: 'Search Result Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
			pageType: 'Listings',
			link: {
				url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579121/',
			},
			heading: 2,
		},
		{
			image: {
				id: 'image-id-8',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-8/225/150',
						width: 225,
						height: 150,
						imageFormat: 'jpg',
						minScreenWidth: '680px',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-8/600/410',
						width: 600,
						height: 410,
						imageFormat: 'jpg',
						minScreenWidth: '375px',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/search-result-slide-8/328/224',
					width: 328,
					height: 224,
				},
				credit: 'Some credit',
				altText: 'This is alt text',
			},
			title: 'Search Result Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
			pageType: 'Listings',
			link: {
				url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579122/',
			},
			heading: 2,
		},
		{
			image: {
				id: 'image-id-9',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-9/225/150',
						width: 225,
						height: 150,
						imageFormat: 'jpg',
						minScreenWidth: '680px',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-9/600/410',
						width: 600,
						height: 410,
						imageFormat: 'jpg',
						minScreenWidth: '375px',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/search-result-slide-9/328/224',
					width: 328,
					height: 224,
				},
				credit: 'Some credit',
				altText: 'This is alt text',
			},
			title: 'Search Result Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
			pageType: 'Listings',
			link: {
				url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579123/',
			},
			heading: 2,
		},
		{
			image: {
				id: 'image-id-10',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-10/225/150',
						width: 225,
						height: 150,
						imageFormat: 'jpg',
						minScreenWidth: '680px',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/search-result-slide-10/600/410',
						width: 600,
						height: 410,
						imageFormat: 'jpg',
						minScreenWidth: '375px',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/search-result-slide-10/328/224',
					width: 328,
					height: 224,
				},
				credit: 'Some credit',
				altText: 'This is alt text',
			},
			title: 'Search Result Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
			pageType: 'Listings',
			link: {
				url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579124/',
			},
			heading: 2,
		},
	],
};

describe('PageSearchDetail', () => {
	it('should not have any testable a11y violations', async () => {
		const { container } = render(<PageSearchDetail {...props} />);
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
