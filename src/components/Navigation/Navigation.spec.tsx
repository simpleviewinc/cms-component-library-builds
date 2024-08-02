/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Navigation, {
	NavigationProps,
	NavigationVariants,
} from './Navigation';
import NavLogo from '../NavLogo';

expect.extend(toHaveNoViolations);

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

const logoUrl =
	'https://www.simpleviewinc.com/includes/public/assets/shared/logos/logo-simpleview.svg';

const Logo = () => {
	return (
		<NavLogo
			asset={{
				id: 'logo',
				defaultSource: {
					imageUrl: logoUrl,
				},
				altText: 'Simpleview Logo',
				loading: 'eager',
			}}
		/>
	);
};

describe('Navigation', () => {
	it('renders a Drop Down Navigation component', () => {
		// Arrange
		const options: NavigationProps = {
			type: NavigationVariants.dropDownNav,
			showSecondaryNav: true,
		};
		// Act
		render(
			<Navigation
				{...options}
				data-testid='dropDown'
			/>,
		);
		// Assert
		expect(screen.getByTestId('dropDown')).toBeInTheDocument();
	});

	it('renders a Three Column Navigation component', () => {
		// Arrange
		const options: NavigationProps = {
			type: NavigationVariants.threeColumn,
			showSecondaryNav: true,
		};
		// Act
		render(
			<Navigation
				{...options}
				data-testid='threeCol'
			/>,
		);
		// Assert
		expect(screen.getByTestId('threeCol')).toBeInTheDocument();
	});

	it('renders a Simple Navigation component', () => {
		// Arrange
		const options: NavigationProps = {
			type: NavigationVariants.simple,
			showSecondaryNav: true,
		};
		// Act
		render(
			<Navigation
				{...options}
				data-testid='simple'
			/>,
		);
		// Assert
		expect(screen.getByTestId('simple')).toBeInTheDocument();
	});

	it('renders a Combo Navigation component', () => {
		// Arrange
		const options: NavigationProps = {
			type: NavigationVariants.combo,
			showSecondaryNav: true,
		};
		// Act
		render(
			<Navigation
				{...options}
				data-testid='combo'
			/>,
		);
		// Assert
		expect(screen.getByTestId('combo')).toBeInTheDocument();
	});

	it('renders the logo component', () => {
		// Arrange
		const options: NavigationProps = {
			type: NavigationVariants.combo,
			showSecondaryNav: true,
			logo: <Logo />,
		};
		// Act
		render(<Navigation {...options} />);
		// Assert
		const logoImage = screen.getByAltText('Simpleview Logo');
		expect(logoImage).toHaveAttribute('src', logoUrl);
	});

	it('renders children correctly', () => {
		// Arrange
		const options: NavigationProps = {
			type: NavigationVariants.dropDownNav,
			showSecondaryNav: true,
			logo: <Logo />,
		};
		// Act
		render(
			<Navigation {...options}>
				<button data-testid='button'>Click me</button>
			</Navigation>,
		);
		// Assert
		expect(screen.getByTestId('button')).toBeInTheDocument();
	});

	it('renders the primary nav only', () => {
		// Arrange
		const options: NavigationProps = {
			type: NavigationVariants.dropDownNav,
			showSecondaryNav: false,
			logo: <Logo />,
		};
		// Act
		render(
			<Navigation
				{...options}
				data-testid='primary'
			/>,
		);
		// Assert
		const navComponent = screen.getByTestId('primary');
		expect(navComponent).toBeInTheDocument();
		expect(
			navComponent.querySelector('#secondary-nav-dropdown'),
		).not.toBeInTheDocument();
	});

	it('renders the primary and secondary nav', () => {
		// Arrange
		const options: NavigationProps = {
			type: NavigationVariants.dropDownNav,
			showSecondaryNav: true,
			logo: <Logo />,
		};
		// Act
		render(
			<Navigation
				{...options}
				data-testid='primary'
			/>,
		);
		// Assert
		const navComponent = screen.getByTestId('primary');
		expect(navComponent).toBeInTheDocument();
		expect(
			navComponent.querySelector('#secondary-nav-dropdown'),
		).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Navigation
				type={NavigationVariants.dropDownNav}
				showSecondaryNav
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
