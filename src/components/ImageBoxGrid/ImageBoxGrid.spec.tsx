/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import ImageBoxGrid from './ImageBoxGrid';
import { images } from '../../utils/test-data/Widgets/image';
import transformWidgetImageToMediaType from '../../stories/utils/transformWidgetImageToMediaType';

const caption = `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`;
const testImages = [
	{
		image: transformWidgetImageToMediaType(images[1], [16, 9]),
		caption,
	},
	{ image: transformWidgetImageToMediaType(images[2], [6, 4]) },
	{ image: transformWidgetImageToMediaType(images[0], [6, 4]) },
];
const images4 = [
	{
		image: transformWidgetImageToMediaType(images[1], [16, 9]),
		caption,
	},
	{ image: transformWidgetImageToMediaType(images[2], [6, 4]) },
	{ image: transformWidgetImageToMediaType(images[3], [6, 4]) },
	{ image: transformWidgetImageToMediaType(images[0], [6, 4]) },
];
const images2 = [
	{
		image: transformWidgetImageToMediaType(images[1], [6, 4]),
		caption,
	},
	{ image: transformWidgetImageToMediaType(images[2], [6, 4]) },
];
const images1 = [
	{
		image: transformWidgetImageToMediaType(images[1], [3, 2]),
		caption,
	},
];

expect.extend(toHaveNoViolations);

describe('ImageBoxGrid', () => {
	it('renders an image box grid including images, captions, and photo credit', () => {
		render(
			<ImageBoxGrid
				images={testImages}
				data-testid='test-image-box-grid'
			/>,
		);
		const imageBoxGrid = screen.getByTestId('test-image-box-grid');
		expect(imageBoxGrid).toBeInTheDocument();

		const imageEls = imageBoxGrid.querySelectorAll('.image');
		imageEls.forEach((imageEl, i) => {
			const altTextMatchesImage =
				imageEl?.getAttribute('alt') ===
				testImages[i].image.altText;
			expect(imageEl).not.toBeNull();
			expect(altTextMatchesImage).toBeTruthy();
		});

		const imageBoxEls = imageBoxGrid.querySelectorAll('.image-box');
		imageBoxEls.forEach((el, i) => {
			const captionEl = testImages[i]?.caption;
			if (captionEl) {
				expect(el).toHaveTextContent(caption);
			}
			const imageData = testImages[i]?.image;
			const creditEl =
				imageData?.type === 'image'
					? imageData.credit
					: undefined;
			if (creditEl) {
				expect(el).toHaveTextContent(creditEl);
			}
		});
	});

	it('renders 3 images when provided 3 images', () => {
		render(
			<ImageBoxGrid
				images={testImages}
				data-testid='test-image-box-grid'
			/>,
		);
		const imageBoxGrid = screen.getByTestId('test-image-box-grid');
		const imageBoxGridEls =
			imageBoxGrid.querySelectorAll('.image-box');
		expect(imageBoxGridEls.length).toEqual(3);
	});

	it('renders 3 images when provided more than 3 images', () => {
		render(
			<ImageBoxGrid
				images={images4}
				data-testid='test-image-box-grid'
			/>,
		);
		const imageBoxGrid = screen.getByTestId('test-image-box-grid');
		const imageBoxGridEls =
			imageBoxGrid.querySelectorAll('.image-box');
		expect(imageBoxGridEls.length).toEqual(3);
	});

	it('renders 2 images', () => {
		render(
			<ImageBoxGrid
				images={images2}
				data-testid='test-image-box-grid'
			/>,
		);
		const imageBoxGrid = screen.getByTestId('test-image-box-grid');
		const imageBoxGridEls =
			imageBoxGrid.querySelectorAll('.image-box');
		expect(imageBoxGridEls.length).toEqual(2);
	});

	it('renders 1 image', () => {
		render(
			<ImageBoxGrid
				images={images1}
				data-testid='test-image-box-grid'
			/>,
		);
		const imageBoxGrid = screen.getByTestId('test-image-box-grid');
		const imageBoxGridEls =
			imageBoxGrid.querySelectorAll('.image-box');
		expect(imageBoxGridEls.length).toEqual(1);
	});

	it('renders component and hides all captions', () => {
		render(
			<ImageBoxGrid
				images={testImages}
				hideAllCaptions
				data-testid='test-image-box-grid'
			/>,
		);
		const imageBoxGrid = screen.getByTestId('test-image-box-grid');
		const imageBoxGridEls =
			imageBoxGrid.querySelectorAll('.image-box');

		imageBoxGridEls.forEach((el, i) => {
			const captionEl = testImages[i]?.caption;
			if (captionEl) {
				expect(el).not.toHaveTextContent(captionEl);
			}
		});
	});

	it('renders component and hides all photo credits', () => {
		render(
			<ImageBoxGrid
				images={testImages}
				hideAllPhotoCredits
				data-testid='test-image-box-grid'
			/>,
		);
		const imageBoxGrid = screen.getByTestId('test-image-box-grid');
		const imageBoxGridEls =
			imageBoxGrid.querySelectorAll('.image-box');

		imageBoxGridEls.forEach((el, i) => {
			const imageData = testImages[i]?.image;
			const creditEl =
				imageData?.type === 'image'
					? imageData.credit
					: undefined;
			if (creditEl) {
				expect(el).not.toHaveTextContent(creditEl);
			}
		});
	});

	it('renders 2 images', () => {
		render(
			<ImageBoxGrid
				images={images2}
				data-testid='test-image-box-grid'
			/>,
		);
		const imageBoxGrid = screen.getByTestId('test-image-box-grid');
		const imageBoxGridEls =
			imageBoxGrid.querySelectorAll('.image-box');
		expect(imageBoxGridEls.length).toEqual(2);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<ImageBoxGrid images={testImages} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
