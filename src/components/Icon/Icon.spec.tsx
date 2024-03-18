import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Icon, { IconPrefixes, IconProps } from './Icon';

expect.extend(toHaveNoViolations);

describe('Icon', () => {
	it('renders a solid icon', () => {
		// Arrange
		const options: IconProps = {
			name: 'game-console-handheld',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-solid'
			/>,
		);
		// Assert
		expect(
			screen
				.getByTestId('icon-solid')
				.getAttribute('data-prefix') === IconPrefixes.solid,
		).toBeTruthy();
	});

	it('renders a sharp light icon', () => {
		// Arrange
		const options: IconProps = {
			name: 'game-console-handheld',
			appearance: 'sharp-light',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-sharp'
			/>,
		);
		// Assert
		expect(
			screen
				.getByTestId('icon-sharp')
				.getAttribute('data-prefix') ===
				IconPrefixes['sharp-light'],
		).toBeTruthy();
	});
	it('renders a sharp solid icon', () => {
		// Arrange
		const options: IconProps = {
			name: 'game-console-handheld',
			appearance: 'sharp-solid',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-sharp'
			/>,
		);
		// Assert
		expect(
			screen
				.getByTestId('icon-sharp')
				.getAttribute('data-prefix') ===
				IconPrefixes['sharp-solid'],
		).toBeTruthy();
	});
	it('renders a sharp regular icon', () => {
		// Arrange
		const options: IconProps = {
			name: 'game-console-handheld',
			appearance: 'sharp-regular',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-sharp'
			/>,
		);
		// Assert
		expect(
			screen
				.getByTestId('icon-sharp')
				.getAttribute('data-prefix') ===
				IconPrefixes['sharp-regular'],
		).toBeTruthy();
	});
	it('renders a sharp thin icon', () => {
		// Arrange
		const options: IconProps = {
			name: 'game-console-handheld',
			appearance: 'sharp-thin',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-sharp'
			/>,
		);
		// Assert
		expect(
			screen
				.getByTestId('icon-sharp')
				.getAttribute('data-prefix') ===
				IconPrefixes['sharp-thin'],
		).toBeTruthy();
	});

	it('renders a regular icon', () => {
		// Arrange
		const options: IconProps = {
			name: 'game-console-handheld',
			appearance: 'regular',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-regular'
			/>,
		);
		// Assert
		expect(
			screen
				.getByTestId('icon-regular')
				.getAttribute('data-prefix') === IconPrefixes.regular,
		).toBeTruthy();
	});

	it('renders a brand icon', () => {
		// Arrange
		const options: IconProps = {
			name: 'playstation',
			appearance: 'brands',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-brand'
			/>,
		);
		// Assert
		expect(
			screen
				.getByTestId('icon-brand')
				.getAttribute('data-prefix') === IconPrefixes.brands,
		).toBeTruthy();
	});

	it('renders a duotone icon', () => {
		// Arrange
		const options: IconProps = {
			name: 'game-console-handheld',
			appearance: 'duotone',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-duotone'
			/>,
		);
		// Assert
		expect(
			screen
				.getByTestId('icon-duotone')
				.getAttribute('data-prefix') === IconPrefixes.duotone,
		).toBeTruthy();
	});

	it('renders a light icon', () => {
		// Arrange
		const options: IconProps = {
			name: 'game-console-handheld',
			appearance: 'light',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-light'
			/>,
		);
		// Assert
		expect(
			screen
				.getByTestId('icon-light')
				.getAttribute('data-prefix') === IconPrefixes.light,
		).toBeTruthy();
	});

	it('renders a thin icon', () => {
		// Arrange
		const options: IconProps = {
			name: 'game-console-handheld',
			appearance: 'thin',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-thin'
			/>,
		);
		// Assert
		expect(
			screen
				.getByTestId('icon-thin')
				.getAttribute('data-prefix') === IconPrefixes.thin,
		).toBeTruthy();
	});

	it('should render fixed width icons at fixed widths', () => {
		// Arrange
		const options: IconProps = {
			name: 'game-console-handheld',
			appearance: 'thin',
			widthType: 'fixed',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-fixed'
			/>,
		);

		const icon = screen.getByTestId('icon-fixed');
		/* eslint-disable testing-library/no-node-access */
		expect(icon?.parentElement).toHaveStyle(
			'width: calc(1.125rem + 2px)',
		);
		expect(icon?.parentElement).toHaveStyle(
			'height: calc(1.125rem + 2px)',
		);
		/* eslint-enable testing-library/no-node-access */
	});

	it('should render inherit width icons at inherit widths', () => {
		// Arrange
		const options: IconProps = {
			name: 'game-console-handheld',
			appearance: 'thin',
			widthType: 'inherit',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-fixed'
			/>,
		);

		const icon = screen.getByTestId('icon-fixed');
		/* eslint-disable testing-library/no-node-access */
		expect(icon?.parentElement).not.toHaveStyle(
			'width: calc(1.125rem + 2px)',
		);
		expect(icon?.parentElement).not.toHaveStyle(
			'height: calc(1.125rem + 2px)',
		);
		/* eslint-enable testing-library/no-node-access */
	});

	it('should not contain the fa-fw className when width is inherit', () => {
		// Arrange
		const options: IconProps = {
			name: 'game-console-handheld',
			appearance: 'thin',
			widthType: 'inherit',
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-inherit'
			/>,
		);
		expect(screen.getByTestId('icon-inherit')).not.toHaveClass(
			'fa-fw',
		);
	});

	it('should not have any testable a11y violations', async () => {
		const options: IconProps = {
			name: 'game-console-handheld',
			appearance: 'light',
		};

		const { container } = render(<Icon {...options} />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
