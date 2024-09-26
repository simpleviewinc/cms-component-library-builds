/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import ImageBoxGrid from './ImageBoxGrid';
import {
	image,
	image1,
	image2,
	image3,
} from '../../utils/test-data/Widgets/image';

const caption = `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`;
const images = [
	{ image: image1, caption },
	{ image: image2 },
	{ image },
];
const images4 = [
	{ image: image1, caption },
	{ image: image2 },
	{ image: image3 },
	{ image },
];
const images2 = [{ image: image1, caption }, { image: image2 }];
const images1 = [{ image: image1, caption }];

expect.extend(toHaveNoViolations);

describe('ImageBoxGrid', () => {
	it('renders an image box grid including images, captions, and photo credit', () => {
		render(
			<ImageBoxGrid
				images={images}
				data-testid='test-image-box-grid'
			/>,
		);
		const imageBoxGrid = screen.getByTestId('test-image-box-grid');
		expect(imageBoxGrid).toBeInTheDocument();

		const imageEls = imageBoxGrid.querySelectorAll('.image');
		imageEls.forEach((imageEl, i) => {
			const altTextMatchesImage =
				imageEl?.getAttribute('alt') ===
				images[i].image.alt_text;
			expect(imageEl).not.toBeNull();
			expect(altTextMatchesImage).toBeTruthy();
		});

		const imageBoxEls = imageBoxGrid.querySelectorAll('.image-box');
		imageBoxEls.forEach((el, i) => {
			const captionEl = images[i]?.caption;
			if (captionEl) {
				expect(el).toHaveTextContent(caption);
			}
			const creditEl = images[i]?.image?.credits;
			if (creditEl) {
				expect(el).toHaveTextContent(creditEl);
			}
		});
	});

	it('renders 3 images when provided 3 images', () => {
		render(
			<ImageBoxGrid
				images={images}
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
				images={images}
				hideAllCaptions
				data-testid='test-image-box-grid'
			/>,
		);
		const imageBoxGrid = screen.getByTestId('test-image-box-grid');
		const imageBoxGridEls =
			imageBoxGrid.querySelectorAll('.image-box');

		imageBoxGridEls.forEach((el, i) => {
			const captionEl = images[i]?.caption;
			if (captionEl) {
				expect(el).not.toHaveTextContent(captionEl);
			}
		});
	});

	it('renders component and hides all photo credits', () => {
		render(
			<ImageBoxGrid
				images={images}
				hideAllPhotoCredits
				data-testid='test-image-box-grid'
			/>,
		);
		const imageBoxGrid = screen.getByTestId('test-image-box-grid');
		const imageBoxGridEls =
			imageBoxGrid.querySelectorAll('.image-box');

		imageBoxGridEls.forEach((el, i) => {
			const creditEl = images[i]?.image?.credits;
			if (creditEl) {
				expect(el).not.toHaveTextContent(creditEl);
			}
		});
	});

	it('renders 2 images with aspect landscape ', () => {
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
		expect(imageBoxGrid).toHaveClass('landscape');
	});

	it('renders 2 images with aspect portrait ', () => {
		render(
			<ImageBoxGrid
				images={images2}
				preferredAspect='portrait'
				data-testid='test-image-box-grid'
			/>,
		);
		const imageBoxGrid = screen.getByTestId('test-image-box-grid');
		const imageBoxGridEls =
			imageBoxGrid.querySelectorAll('.image-box');
		expect(imageBoxGridEls.length).toEqual(2);
		expect(imageBoxGrid).toHaveClass('portrait');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<ImageBoxGrid images={images} />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
