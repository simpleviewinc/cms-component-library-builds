import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Sticker from './Sticker';

expect.extend(toHaveNoViolations);

describe('Sticker', () => {
	it('should render title', () => {
		const title = 'Hello World';
		render(<Sticker title={title} />);
		expect(screen.getByText(title)).toBeInTheDocument();
	});

	it('should render add a class icon-only when there is not title', () => {
		const title = '';
		render(
			<Sticker
				data-testid='icon-only'
				title={title}
			/>,
		);
		expect(screen.getByTestId('icon-only')).toHaveClass(
			'icon-sticker',
		);
	});

	// test that checks that the size prop is applied
	it('should apply the size prop', () => {
		type AllSizes = 'small' | 'medium' | 'large';
		const sizes: AllSizes[] = ['small', 'medium', 'large'];
		// Act
		render(
			<>
				{sizes.map((size) => (
					<Sticker
						size={size}
						data-testid={size}
						key={size}
					/>
				))}
			</>,
		);

		sizes.forEach((size) => {
			const btn = screen.getByTestId(size);
			expect(btn).toHaveClass(size);
		});
	});

	// test that checks that the startIcon prop is applied
	it('should apply the startIcon prop', () => {
		const title = 'Hello World';
		const startIconName = 'arrow-left';
		// Act
		render(
			<Sticker
				title={title}
				data-testid='start-icon'
				startIcon={{ appearance: 'solid', name: startIconName }}
			/>,
		);
		// Assert that there is an icon
		const stickerSpan = screen.getByTestId('start-icon');
		expect(stickerSpan).toContainHTML(`svg`);

		// Asset that the icon has the correct data-icon attribute
		// eslint-disable-next-line
		const svgElement = stickerSpan.querySelector('svg');
		expect(svgElement).toHaveAttribute('data-icon', startIconName);
	});

	// test that checks that the endIcon prop is applied and an svg is displaying
	it('should apply the endIcon prop', () => {
		const title = 'Hello World';
		const endIconName = 'arrow-left';
		// Act
		render(
			<Sticker
				title={title}
				data-testid='end-icon'
				endIcon={{ appearance: 'solid', name: endIconName }}
			/>,
		);
		// Assert that there is an icon
		const stickerSpan = screen.getByTestId('end-icon');
		expect(stickerSpan).toContainHTML('svg');

		// Asset that the icon has the correct data-icon attribute
		// eslint-disable-next-line
		const svgElement = stickerSpan.querySelector('svg');
		expect(svgElement).toHaveAttribute('data-icon', endIconName);
	});

	// test that checks that the startIcon and endIcon props are applied and svgs are displaying
	it('should apply the endIcon prop', () => {
		const title = 'Hello World';
		const startIconName = 'arrow-left';
		const endIconName = 'arrow-left';
		// Act
		render(
			<Sticker
				title={title}
				data-testid='both-icons'
				startIcon={{ appearance: 'solid', name: startIconName }}
				endIcon={{ appearance: 'solid', name: endIconName }}
			/>,
		);
		// Assert that there is an icon
		const stickerSpan = screen.getByTestId('both-icons');
		expect(stickerSpan).toContainHTML('svg');

		// Asset that the icon has the correct data-icon attribute
		// eslint-disable-next-line
		const startSvgElement = stickerSpan.querySelectorAll('svg')[0];
		expect(startSvgElement).toHaveAttribute(
			'data-icon',
			startIconName,
		);

		// eslint-disable-next-line
		const endSvgElement = stickerSpan.querySelectorAll('svg')[1];
		expect(endSvgElement).toHaveAttribute('data-icon', endIconName);
	});

	// test that checks that the startIcon and title will not display if the title is undefined or an empty string
	it('should not apply the startIcon prop if the title is undefined or an empty string', () => {
		const title = '';
		// Act
		render(
			<Sticker
				title={title}
				data-testid='start-icon-no-title'
				startIcon={{ appearance: 'solid', name: 'arrow-left' }}
			/>,
		);
		// Assert
		expect(
			screen.getByTestId('start-icon-no-title'),
		).not.toContainHTML('svg');
	});

	it('should not have any testable a11y violations', async () => {
		const title = 'Hello World';
		const { container } = render(
			<Sticker
				title={title}
				endIcon={{ appearance: 'solid', name: 'arrow-right' }}
				startIcon={{ appearance: 'solid', name: 'arrow-left' }}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
