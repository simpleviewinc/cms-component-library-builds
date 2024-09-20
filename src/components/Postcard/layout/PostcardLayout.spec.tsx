/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import * as testData from '../../../utils/test-data';
import { AssetType } from '../../../types/data-types';
import { GenerateSourcesProps } from '../../../hooks';
import PostcardLayout from './PostcardLayout';
import { VariantTypes } from '../types';
import { HeadingType } from '../../../types/shared';

expect.extend(toHaveNoViolations);

const assetFormat: Omit<GenerateSourcesProps, 'asset'> = {
	defaultSize: {
		width: 120,
		aspect: 100 / 125,
	},
	sizes: [
		{
			minScreenWidth: '1000px',
			width: 400,
			aspect: 375 / 250,
		},
		{
			minScreenWidth: '600px',
			width: 250,
			aspect: 225 / 225,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

const cloudinaryUrl =
	'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,h_250,q_75,w_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg';

const url: AssetType = {
	_id: '123',
	type: 'image',
	thumbnail: cloudinaryUrl,
};

const postcardOptions = {
	slideType: 'slide' as VariantTypes,
	assetFormat,
	heading: 3 as HeadingType,
	hasTripBuilder: true,
};

const postcardChildren = (
	<>
		<div
			id='child-1'
			data-testid='test-postcard-1'
		>
			Child One
		</div>
		<div
			id='child-2'
			data-testid='test-postcard-2'
		>
			Child Two
		</div>
		<div
			id='child-3'
			data-testid='test-postcard-3'
		>
			Child Three
		</div>
	</>
);

describe('PostcardLayour Slide', () => {
	it('should render with children', () => {
		render(
			<PostcardLayout
				data={{
					...testData.slide,
					isDTN: true,
					asset: url,
				}}
				{...postcardOptions}
				data-testid='test-postcard'
			>
				{postcardChildren}
			</PostcardLayout>,
		);

		expect(
			screen.getByTestId('test-postcard-1'),
		).toBeInTheDocument();
		expect(
			screen.getByTestId('test-postcard-2'),
		).toBeInTheDocument();
		expect(
			screen.getByTestId('test-postcard-2'),
		).toBeInTheDocument();
	});

	it('should render with sticker', () => {
		render(
			<PostcardLayout
				data={{
					...testData.slide,
					isDTN: true,
					asset: url,
				}}
				{...postcardOptions}
				data-testid='test-postcard'
				stickerOverlay={
					<div data-testid='test-sticker-content'>
						Sticker Content
					</div>
				}
			>
				{postcardChildren}
			</PostcardLayout>,
		);

		expect(
			screen.getAllByTestId('test-sticker-content')[0],
		).toBeInTheDocument();
	});

	it('should render with content left of image', () => {
		render(
			<PostcardLayout
				data={{
					...testData.slide,
					isDTN: true,
					asset: url,
				}}
				{...postcardOptions}
				contentLeft={
					<div data-testid='test-left-content'>
						Left Content
					</div>
				}
			>
				{postcardChildren}
			</PostcardLayout>,
		);

		const leftContent = screen.getByTestId('test-left-content');

		expect(leftContent).toBeInTheDocument();
	});

	it('should render with images', () => {
		render(
			<PostcardLayout
				data={{
					...testData.slide,
					isDTN: true,
					asset: url,
				}}
				{...postcardOptions}
				data-testid='test-postcard'
			>
				{postcardChildren}
			</PostcardLayout>,
		);

		const imageElements = screen
			.getByTestId('test-postcard')
			.querySelector('.img-cont');

		const image = imageElements;
		const testDataLink = testData.slide.asset.thumbnail;
		expect(testDataLink).toBeTruthy();
		expect(image).toBeVisible();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<PostcardLayout
				data={{
					...testData.slide,
					isDTN: true,
					asset: url,
				}}
				{...postcardOptions}
			>
				{postcardChildren}
			</PostcardLayout>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
