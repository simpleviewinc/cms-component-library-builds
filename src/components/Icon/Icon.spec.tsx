import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { faGameConsoleHandheld as faGameConsoleHandheldSolid } from '@fortawesome/pro-solid-svg-icons';
import { faGameConsoleHandheld as faGameConsoleHandheldSharpLight } from '@fortawesome/sharp-light-svg-icons';
import { faGameConsoleHandheld as faGameConsoleHandheldSharpSolid } from '@fortawesome/sharp-solid-svg-icons';
import { faGameConsoleHandheld as faGameConsoleHandheldSharpRegular } from '@fortawesome/sharp-regular-svg-icons';
import { faGameConsoleHandheld as faGameConsoleHandheldSharpThin } from '@fortawesome/sharp-thin-svg-icons';
import { faGameConsoleHandheld as faGameConsoleHandheldRegular } from '@fortawesome/pro-regular-svg-icons';
import { faPlaystation } from '@fortawesome/free-brands-svg-icons';
import { faGameConsoleHandheld as faGameConsoleHandheldDuotone } from '@fortawesome/pro-duotone-svg-icons';
import { faGameConsoleHandheld as faGameConsoleHandheldLight } from '@fortawesome/pro-light-svg-icons';
import { faGameConsoleHandheld as faGameConsoleHandheldThin } from '@fortawesome/pro-thin-svg-icons';
import Icon, { IconProps } from './Icon';

expect.extend(toHaveNoViolations);

describe('Icon', () => {
	it('renders a solid icon', () => {
		// Arrange
		const options: IconProps = {
			def: faGameConsoleHandheldSolid,
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-solid'
			/>,
		);
		// Assert
		expect(screen.getByTestId('icon-solid')).toHaveAttribute(
			'data-prefix',
			'fas',
		);
	});

	it('renders a sharp light icon', () => {
		// Arrange
		const options: IconProps = {
			def: faGameConsoleHandheldSharpLight,
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-sharp'
			/>,
		);
		// Assert
		expect(screen.getByTestId('icon-sharp')).toHaveAttribute(
			'data-prefix',
			'fasl',
		);
	});
	it('renders a sharp solid icon', () => {
		// Arrange
		const options: IconProps = {
			def: faGameConsoleHandheldSharpSolid,
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-sharp'
			/>,
		);
		// Assert
		expect(screen.getByTestId('icon-sharp')).toHaveAttribute(
			'data-prefix',
			'fass',
		);
	});
	it('renders a sharp regular icon', () => {
		// Arrange
		const options: IconProps = {
			def: faGameConsoleHandheldSharpRegular,
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-sharp'
			/>,
		);
		// Assert
		expect(screen.getByTestId('icon-sharp')).toHaveAttribute(
			'data-prefix',
			'fasr',
		);
	});
	it('renders a sharp thin icon', () => {
		// Arrange
		const options: IconProps = {
			def: faGameConsoleHandheldSharpThin,
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-sharp'
			/>,
		);
		// Assert
		expect(screen.getByTestId('icon-sharp')).toHaveAttribute(
			'data-prefix',
			'fast',
		);
	});

	it('renders a regular icon', () => {
		// Arrange
		const options: IconProps = {
			def: faGameConsoleHandheldRegular,
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-regular'
			/>,
		);
		// Assert
		expect(screen.getByTestId('icon-regular')).toHaveAttribute(
			'data-prefix',
			'far',
		);
	});

	it('renders a brand icon', () => {
		// Arrange
		const options: IconProps = {
			def: faPlaystation,
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-brand'
			/>,
		);
		// Assert
		expect(screen.getByTestId('icon-brand')).toHaveAttribute(
			'data-prefix',
			'fab',
		);
	});

	it('renders a duotone icon', () => {
		// Arrange
		const options: IconProps = {
			def: faGameConsoleHandheldDuotone,
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-duotone'
			/>,
		);
		// Assert
		expect(screen.getByTestId('icon-duotone')).toHaveAttribute(
			'data-prefix',
			'fad',
		);
	});

	it('renders a light icon', () => {
		// Arrange
		const options: IconProps = {
			def: faGameConsoleHandheldLight,
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-light'
			/>,
		);
		// Assert
		expect(screen.getByTestId('icon-light')).toHaveAttribute(
			'data-prefix',
			'fal',
		);
	});

	it('renders a thin icon', () => {
		// Arrange
		const options: IconProps = {
			def: faGameConsoleHandheldThin,
		};
		// Act
		render(
			<Icon
				{...options}
				data-testid='icon-thin'
			/>,
		);
		// Assert
		expect(screen.getByTestId('icon-thin')).toHaveAttribute(
			'data-prefix',
			'fat',
		);
	});

	it('should render fixed width icons at fixed widths', () => {
		// Arrange
		const options: IconProps = {
			def: faGameConsoleHandheldThin,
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
			'--icon-container-size: calc(1.125rem + 2px)',
		);
		/* eslint-enable testing-library/no-node-access */
	});

	it('should render inherit width icons at inherit widths', () => {
		// Arrange
		const options: IconProps = {
			def: faGameConsoleHandheldThin,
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
			'--icon-container-size: calc(1.125rem + 2px)',
		);
		/* eslint-enable testing-library/no-node-access */
	});

	it('should not contain the fa-fw className when width is inherit', () => {
		// Arrange
		const options: IconProps = {
			def: faGameConsoleHandheldThin,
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
			def: faGameConsoleHandheldThin,
		};

		const { container } = render(<Icon {...options} />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
