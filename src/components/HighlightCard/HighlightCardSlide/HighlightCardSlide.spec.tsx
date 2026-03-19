/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import HighlightCardSlide from './HighlightCardSlide';
import {
	generateSources,
	GenerateSourcesProps,
} from '../../../hooks/useCloudinaryAsset/useCloudinaryAsset';
import { ImageType } from '../../../types/shared';

expect.extend(toHaveNoViolations);

const title = 'Title';
const description =
	'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequuntur doloremque alias rerum dolore obcaecati itaque esse maiores impedit. Excepturi, nulla. Deleniti, dolorum totam? Quibusdam excepturi odio dolorem eum ratione tempora!';
const url = 'http://simpleviewinc.com';
const assetSourceID =
	'crm/demo/AC-Hotel-Tucson_83EE062C-5056-A36A-09214F65A53BBEA7-83edd0845056a36_83eee651-5056-a36a-09fb5a156056ccc2';
const assetSourceURL =
	'https://res.cloudinary.com/simpleview/image/upload/v1628620331/clients/base/cayetano_gil_rguHxZmOF5U_unsplash_e01958f0-52f1-4ff0-91b0-5a1d104d23ba.jpg';
const assetAltText = 'Alt Text';
const buttonText = 'Button Text';
const date = '2024-08-31T06:59:59.000Z';

const createImage = (
	assetSource: string,
	altText: string = assetAltText,
): ImageType => {
	const aspect = 170 / 96;
	const generateSourcesArgs: GenerateSourcesProps = {
		asset: assetSource,
		defaultSize: {
			width: 600,
			aspect,
		},
		sizes: [
			{
				minScreenWidth: '1000px',
				width: 1400,
				aspect,
			},
			{
				minScreenWidth: '600px',
				width: 1000,
				aspect,
			},
		],
		defaultFormat: 'jpg',
	};
	const { defaultSource, sources } = generateSources(
		generateSourcesArgs,
	);
	return {
		id: 'test-image-id',
		altText,
		defaultSource,
		sources,
	};
};

describe('HighlightCardSlide', () => {
	it('renders highlight card slide including image, description, and button', () => {
		render(
			<HighlightCardSlide
				title={title}
				description={description}
				url={url}
				image={createImage(assetSourceID)}
				buttonText={buttonText}
				data-testid='test-highlight-card-slide'
			/>,
		);
		const highlightCardSlide = screen.getByTestId(
			'test-highlight-card-slide',
		);
		const hasTitle = screen.getByText(title);
		const hasDescription = screen.getByText(description);
		const imageEl = screen.getByRole('img', {
			name: assetAltText,
		}) as HTMLImageElement;

		expect(imageEl).toBeInTheDocument();
		expect(highlightCardSlide).toBeInTheDocument();
		expect(hasTitle).toBeInTheDocument();
		expect(hasDescription).toBeTruthy();
	});

	it('renders an image using a asset id', () => {
		render(
			<HighlightCardSlide
				title={title}
				description={description}
				url={url}
				image={createImage(assetSourceID)}
				buttonText={buttonText}
				data-testid='test-highlight-card-slide'
			/>,
		);
		const imageEl = screen.getByRole('img', {
			name: assetAltText,
		}) as HTMLImageElement;

		expect(imageEl).toBeInTheDocument();
		expect(imageEl.src).toMatch(assetSourceID);
	});

	it('renders an image using a url string', () => {
		render(
			<HighlightCardSlide
				title={title}
				description={description}
				url={url}
				image={createImage(assetSourceURL)}
				buttonText={buttonText}
				data-testid='test-highlight-card-slide'
			/>,
		);

		const imageEl = screen.getByRole('img', {
			name: assetAltText,
		}) as HTMLImageElement;

		expect(imageEl).toBeInTheDocument();
		expect(imageEl.src).toMatch(assetSourceURL);
	});

	it('renders a date sticker', () => {
		render(
			<HighlightCardSlide
				title={title}
				description={description}
				url={url}
				image={createImage(assetSourceID)}
				buttonText={buttonText}
				date={date}
				data-testid='test-highlight-card-slide'
			/>,
		);
		const highlightCardSlide = screen.getByTestId(
			'test-highlight-card-slide',
		);
		const hasDateBlock =
			!!highlightCardSlide.querySelector('.date-sticker');
		expect(hasDateBlock).toBeTruthy();
	});

	it('renders a button, button label and link', () => {
		render(
			<HighlightCardSlide
				title={title}
				description={description}
				url={url}
				image={createImage(assetSourceID)}
				buttonText={buttonText}
				heading={6}
			/>,
		);
		const buttonEl = screen.getByRole('link', {
			name: buttonText,
		});
		expect(buttonEl).toBeInTheDocument();
		expect(buttonEl).toHaveAttribute('href', url);
	});

	it('renders an h6 tag', () => {
		render(
			<HighlightCardSlide
				title={title}
				description={description}
				url={url}
				image={createImage(assetSourceID)}
				buttonText={buttonText}
				heading={6}
			/>,
		);

		expect(
			screen.getByRole('heading', { level: 6 }),
		).toHaveTextContent(title);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<HighlightCardSlide
				title={title}
				description={description}
				url={url}
				image={createImage(assetSourceID)}
				buttonText={buttonText}
				date={date}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
