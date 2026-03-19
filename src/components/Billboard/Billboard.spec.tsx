/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { act, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Billboard from './Billboard';
import * as testData from '../../utils/test-data';
import styles from './Billboard.module.css';
import { createMediaFromAsset } from '../../stories/utils/createMediaFromAsset';

expect.extend(toHaveNoViolations);

const slideArray = [
	{
		id: String(testData.slide.recid),
		title: testData.slide.title,
		asset: createMediaFromAsset(testData.slide.asset),
		description: testData.slide.description,
		sponsored: testData.slide.isDTN,
		link: testData.slide.link,
		subtitle: testData.slide.subtitle,
		ctaLabel: testData.slide.ctaLabel,
	},
	{
		id: String(testData.navItem.recid),
		title: testData.navItem.title,
		asset: createMediaFromAsset(testData.navItem.asset),
		description: testData.navItem.description,
		sponsored: testData.navItem.isDTN,
		link: testData.navItem.link,
		subtitle: testData.navItem.subtitle,
		ctaLabel: testData.navItem.ctaLabel,
	},
	{
		id: String(testData.blog.recid),
		title: testData.blog.title,
		asset: createMediaFromAsset(testData.blog.asset),
		description: testData.blog.description,
		sponsored: testData.blog.isDTN,
		link: testData.blog.link,
		subtitle: testData.blog.subtitle,
		ctaLabel: testData.blog.ctaLabel,
	},
	{
		id: String(testData.restaurant.recid),
		title: testData.restaurant.title,
		asset: createMediaFromAsset(testData.restaurant.asset),
		description: testData.restaurant.description,
		sponsored: testData.restaurant.isDTN,
		link: testData.restaurant.link,
		subtitle: testData.restaurant.subtitle,
		ctaLabel: testData.restaurant.ctaLabel,
	},
	{
		id: String(testData.offer.recid),
		title: testData.offer.title,
		asset: createMediaFromAsset(testData.offer.asset),
		description: testData.offer.description,
		sponsored: testData.offer.isDTN,
		link: testData.offer.link,
		subtitle: testData.offer.subtitle,
		ctaLabel: testData.offer.ctaLabel,
	},
	{
		id: String(testData.event.recid),
		title: testData.event.title,
		asset: createMediaFromAsset(testData.event.asset),
		description: testData.event.description,
		sponsored: testData.event.isDTN,
		link: testData.event.link,
		subtitle: testData.event.subtitle,
		ctaLabel: testData.event.ctaLabel,
	},
];

// Mock the dynamic import
const createMockComponent = (testId: string) => {
	const MockComponent: React.FC = () => (
		<div data-testid={testId}>{`${testId} Component`}</div>
	);
	return MockComponent;
};

// Mock the dynamic imports
jest.mock('./variants/CarouselBillboard', () =>
	createMockComponent('carousel'),
);
jest.mock('./variants/MosaicBillboard', () =>
	createMockComponent('mosaic'),
);
jest.mock('./variants/VideoBillboard', () =>
	createMockComponent('video'),
);

describe('Billboard', () => {
	afterEach(() => {
		jest.clearAllMocks();
	});

	it('should not have any testable a11y violations', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		const awaittedContainer = await act(async () => {
			const { container } = render(
				<Billboard data={slideArray[0]} />,
			);
			return container;
		});

		const results = await axe(awaittedContainer);

		expect(results).toHaveNoViolations();
	});

	it('renders a "classic" billboard by default', () => {
		render(
			<Billboard
				data={slideArray[0]}
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');

		expect(
			billboard.classList.contains(styles['billboard-classic']),
		).toBeTruthy();
	});

	it('renders a slim billboard when "variant" is set to "slim"', () => {
		render(
			<Billboard
				data={slideArray[0]}
				variant='slim'
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');

		expect(
			billboard.classList.contains(styles['billboard-slim']),
		).toBeTruthy();
	});

	it('renders a video billboard when "variant" is set to "video"', async () => {
		const vid =
			'https://cdn.glitch.me/cf562e80-be8c-4e9a-9127-9c9274ecf553%2FSimpleview%202014%20Overview.mp4';
		const trackSrc = '/not/actual/captions.vtt';
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<Billboard
					data={{
						id: String(testData.video.recid),
						title: testData.video.title,
						asset: createMediaFromAsset(
							testData.video.asset,
						),
						description: testData.video.description,
						sponsored: !!testData.video.isDTN,
						link: testData.video.link,
						subtitle: testData.video.subtitle,
					}}
					variant='video'
					video={{
						url: vid,
						tracks: [
							{
								label: 'English',
								kind: 'subtitles',
								srclang: 'en',
								src: trackSrc,
								isDefault: true,
							},
						],
					}}
				/>,
			);
		});
		const videoBillboard = await screen.findByTestId('video');

		expect(videoBillboard).toBeInTheDocument();
	});

	it('renders a carousel billboard when "variant" is set to "carousel"', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<Billboard
					data={slideArray}
					variant='carousel'
				/>,
			);
		});
		const carouselBillboard = await screen.findByTestId('carousel');

		expect(carouselBillboard).toBeInTheDocument();
	});

	it('renders a mosaic billboard when "variant" is set to "mosaic"', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<Billboard
					data={slideArray}
					variant='mosaic'
				/>,
			);
		});
		const mosaicBillboard = await screen.findByTestId('mosaic');

		expect(mosaicBillboard).toBeInTheDocument();
	});

	it('renders the "billboard1" marquee variant when a single slide is passed into the mosaic billboard', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<Billboard
					data={slideArray[0]}
					variant='mosaic'
				/>,
			);
		});
		const mosaicBillboard = await screen.findByTestId('mosaic');

		expect(mosaicBillboard).toBeInTheDocument();
	});

	it('renders the "billboard2" marquee variant when two slides are passed into the mosaic billboard', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<Billboard
					data={[slideArray[0], slideArray[1]]}
					variant='mosaic'
				/>,
			);
		});
		const mosaicBillboard = await screen.findByTestId('mosaic');

		expect(mosaicBillboard).toBeInTheDocument();
	});

	it('renders the "billboard3" marquee variant when three slides are passed into the mosaic billboard', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<Billboard
					data={[slideArray[0], slideArray[1], slideArray[2]]}
					variant='mosaic'
				/>,
			);
		});
		const mosaicBillboard = await screen.findByTestId('mosaic');

		expect(mosaicBillboard).toBeInTheDocument();
	});

	it('renders the "billboard4" marquee variant when four slides are passed into the mosaic billboard', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<Billboard
					data={[
						slideArray[0],
						slideArray[1],
						slideArray[2],
						slideArray[3],
					]}
					variant='mosaic'
				/>,
			);
		});
		const mosaicBillboard = await screen.findByTestId('mosaic');

		expect(mosaicBillboard).toBeInTheDocument();
	});

	it('renders the "billboard5" marquee variant when five slides are passed into the mosaic billboard', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<Billboard
					data={[
						slideArray[0],
						slideArray[1],
						slideArray[2],
						slideArray[3],
						slideArray[4],
					]}
					variant='mosaic'
				/>,
			);
		});
		const mosaicBillboard = await screen.findByTestId('mosaic');

		expect(mosaicBillboard).toBeInTheDocument();
	});

	it('renders the "billboard5" marquee variant when more than five slides are passed into the mosaic billboard', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<Billboard
					data={slideArray}
					variant='mosaic'
				/>,
			);
		});
		const mosaicBillboard = await screen.findByTestId('mosaic');

		expect(mosaicBillboard).toBeInTheDocument();
	});

	it('renders a "Sponsored" subtitle when "isDTN" is true', () => {
		render(
			<Billboard
				data={{
					...slideArray[0],
					sponsored: true,
				}}
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');
		const subtitle = billboard.querySelector(
			`.${styles['billboard-subtitle']}`,
		);

		expect(subtitle).toHaveTextContent('Sponsored');
	});

	it('renders an "h2" tag if "heading" is set to 2', () => {
		render(
			<Billboard
				data={slideArray[0]}
				heading={2}
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');
		const title = billboard.querySelector(
			`.${styles['billboard-title']}`,
		) as HTMLHeadingElement;

		expect(title.tagName === 'H2').toBeTruthy();
	});

	it('hides the button link when "hideButtonLink" is set to true', () => {
		render(
			<Billboard
				data={slideArray[0]}
				hideButtonLink
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');
		const button = billboard.querySelector(
			`.${styles['billboard-button']}`,
		);

		expect(button).toBeNull();
	});

	it('changes button text when "buttonText" is set', () => {
		const buttonText = 'Life, uh, finds a way';

		render(
			<Billboard
				data={slideArray[0]}
				buttonText={buttonText}
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');
		const button = billboard.querySelector(
			`.${styles['billboard-button']}`,
		);

		expect(button).toHaveTextContent(buttonText);
	});

	it('hides the subtitle when "hideSubtitle" is set to true', () => {
		render(
			<Billboard
				data={slideArray[0]}
				hideSubtitle
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');
		const subtitle = billboard.querySelector(
			`.${styles['billboard-subtitle']}`,
		);

		expect(subtitle).toBeNull();
	});

	it('shows "Sponsored" subtitle when "isDTN" is true, even if "hideSubtitle" is set to true', () => {
		render(
			<Billboard
				data={{
					...slideArray[0],
					sponsored: true,
				}}
				hideSubtitle
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');
		const subtitle = billboard.querySelector(
			`.${styles['billboard-subtitle']}`,
		);

		expect(subtitle).toBeInTheDocument();
		expect(subtitle).toHaveTextContent('Sponsored');
	});
});
