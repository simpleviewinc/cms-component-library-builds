/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import ImageBox from './ImageBox';
import { image } from '../../utils/test-data/Widgets/image';

const caption = `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`;

expect.extend(toHaveNoViolations);

describe('ImageBox', () => {
	it('renders an image', () => {
		render(
			<ImageBox
				image={image}
				data-testid='test-image-box'
			/>,
		);
		const imageBox = screen.getByTestId('test-image-box');
		const imageEl = imageBox.querySelector('.image');
		const altTextMatchesImage =
			imageEl?.getAttribute('alt') === image.alt_text;

		expect(imageEl).not.toBeNull();
		expect(altTextMatchesImage).toBeTruthy();
	});

	it('renders a caption', () => {
		render(
			<ImageBox
				image={image}
				caption={caption}
				data-testid='test-image-box'
			/>,
		);
		const imageBox = screen.getByTestId('test-image-box');

		expect(imageBox).toHaveTextContent(caption);
	});

	it('renders an image with a 3:2 aspect ratio by default', () => {
		render(
			<ImageBox
				image={image}
				data-testid='test-image-box'
			/>,
		);
		const imageBox = screen.getByTestId('test-image-box');
		const imageEl = imageBox.querySelector('.image');
		const imageWidthIsCorrect =
			imageEl?.getAttribute('width') === '600';
		const imageHeightIsCorrect =
			imageEl?.getAttribute('height') === '400';

		expect(imageWidthIsCorrect).toBeTruthy();
		expect(imageHeightIsCorrect).toBeTruthy();
	});

	it('renders an image with a 16:9 aspect ratio if "aspectRatio" is set to "16:9"', () => {
		render(
			<ImageBox
				image={image}
				aspectRatio={[16, 9]}
				data-testid='test-image-box'
			/>,
		);
		const imageBox = screen.getByTestId('test-image-box');
		const imageEl = imageBox.querySelector('.image');
		const imageWidthIsCorrect =
			imageEl?.getAttribute('width') === '600';
		const imageHeightIsCorrect =
			imageEl?.getAttribute('height') === '338';

		expect(imageWidthIsCorrect).toBeTruthy();
		expect(imageHeightIsCorrect).toBeTruthy();
	});

	it('hides photo credits if "showCredits" is false', () => {
		render(
			<ImageBox
				image={image}
				hidePhotoCredit
				data-testid='test-image-box'
			/>,
		);
		const imageBox = screen.getByTestId('test-image-box');
		const credit = imageBox.querySelector('.photo-credit');

		expect(credit).toBeNull();
	});

	it('hides the photo credit icon if "hidePhotoCreditIcon" is true', () => {
		render(
			<ImageBox
				image={image}
				hidePhotoCreditIcon
				data-testid='test-image-box'
			/>,
		);
		const imageBox = screen.getByTestId('test-image-box');
		const creditIcon = imageBox.querySelector(
			'.photo-credit .icon',
		);

		expect(creditIcon).toBeNull();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<ImageBox image={image} />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
