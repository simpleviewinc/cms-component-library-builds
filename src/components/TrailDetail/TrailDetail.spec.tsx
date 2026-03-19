/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import TrailDetail from './TrailDetail';
import trailCollectionTestData from '../../utils/test-data/collections/TrailCollectionTestData';
import type { DifficultyStickerProps } from '../DifficultySticker';
import { createMediaFromAsset } from '../../stories/utils/createMediaFromAsset';

expect.extend(toHaveNoViolations);

const coreTrailData = {
	difficulty: trailCollectionTestData[1]
		.difficulty as DifficultyStickerProps['level'],
	title: trailCollectionTestData[1].title,
	category: trailCollectionTestData[1].category?.tag
		? {
				id: Number(trailCollectionTestData[1].category?.id),
				title: trailCollectionTestData[1].category?.tag,
		  }
		: undefined,
	distance: trailCollectionTestData[1].distance,
	duration: trailCollectionTestData[1].duration,
	ascent: trailCollectionTestData[1].ascent,
	startDate: trailCollectionTestData[1].start_date,
	endDate: trailCollectionTestData[1].end_date,
	address: trailCollectionTestData[1].address,
	link: trailCollectionTestData[1].link?.url
		? {
				url: trailCollectionTestData[1].link?.url,
		  }
		: undefined,
	latitude: trailCollectionTestData[1].geolocation.coordinates[1],
	longitude: trailCollectionTestData[1].geolocation.coordinates[0],
	// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
	asset: createMediaFromAsset(trailCollectionTestData[1].asset),
	id: trailCollectionTestData[1]._id,
	description: trailCollectionTestData[1].description,
};

describe('TrailDetail', () => {
	it('renders a title', () => {
		render(
			<TrailDetail
				data-testId='trail-test'
				{...coreTrailData}
				region='Oro Valley'
			/>,
		);
		const trail = screen.getByTestId('trail-test');
		const hasTitle = !!trail.textContent?.includes(
			trailCollectionTestData[1].title,
		);
		expect(hasTitle).toBeTruthy();
	});

	it('renders a difficulty tag', () => {
		render(
			<TrailDetail
				data-testId='trail-test'
				{...coreTrailData}
			/>,
		);
		const trail = screen.getByTestId('trail-test');
		const diffTag = trailCollectionTestData[1].difficulty;

		const hasDifficulty =
			diffTag !== undefined &&
			!!trail.textContent?.includes(diffTag);
		expect(hasDifficulty).toBeTruthy();
	});

	it('renders a region', () => {
		render(
			<TrailDetail
				region='TEST-REGION'
				data-testId='trail-test'
				{...coreTrailData}
			/>,
		);
		const trail = screen.getByTestId('trail-test');

		const hasRegion = !!trail.textContent?.includes('TEST-REGION');
		expect(hasRegion).toBeTruthy();
	});

	it('renders distance, duration, ascent, category', () => {
		render(
			<TrailDetail
				data-testId='trail-test'
				{...coreTrailData}
			/>,
		);
		const trail = screen.getByTestId('trail-test');

		const hasDistance =
			trailCollectionTestData[1].distance &&
			!!trail.textContent?.includes(
				`${trailCollectionTestData[1].distance} miles`,
			);
		const hasDuration =
			trailCollectionTestData[1].duration &&
			!!trail.textContent?.includes(
				`${trailCollectionTestData[1].duration} hours`,
			);
		const hasAscent =
			trailCollectionTestData[1].ascent &&
			!!trail.textContent?.includes(
				`${trailCollectionTestData[1].ascent} ft`,
			);
		const hasCat =
			trailCollectionTestData[1].category?.tag &&
			!!trail.textContent?.includes(
				trailCollectionTestData[1].category?.tag,
			);

		expect(hasDistance).toBeTruthy();
		expect(hasDuration).toBeTruthy();
		expect(hasAscent).toBeTruthy();
		expect(hasCat).toBeTruthy();
	});

	it('renders location and url', () => {
		render(
			<TrailDetail
				data-testId='trail-test'
				{...coreTrailData}
			/>,
		);
		const trail = screen.getByTestId('trail-test');

		const hasLocation =
			trailCollectionTestData[1].address &&
			!!trail.textContent?.includes(
				trailCollectionTestData[1].address,
			);

		const linkElement = trail.querySelector(
			`a[href="${trailCollectionTestData[1].link?.url}"]`,
		);
		const hasUrl = linkElement !== null;

		expect(hasLocation).toBeTruthy();
		expect(hasUrl).toBeTruthy();
	});

	it('should display an image', async () => {
		render(
			<TrailDetail
				data-testId='trail-test'
				{...coreTrailData}
			/>,
		);
		const trail = screen.getByTestId('trail-test');
		const hasImage =
			trail.querySelector('img')?.getAttribute('alt') ===
			trailCollectionTestData[1].asset?.alt_text;
		expect(hasImage).toBeTruthy();
	});

	it('should display accordion', async () => {
		render(
			<TrailDetail
				data-testId='trail-test'
				{...coreTrailData}
			/>,
		);
		const trail = screen.getByTestId('trail-test');

		const hasOverviewTab = trail.querySelector('#overview');
		expect(hasOverviewTab).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<TrailDetail {...coreTrailData} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
