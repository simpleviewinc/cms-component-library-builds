/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Navigation, {
	NavigationProps,
	NavigationVariants,
} from './Navigation';

expect.extend(toHaveNoViolations);

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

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

	it('renders a logo image', () => {
		// Arrange
		const logoUrl =
			'https://res.cloudinary.com/simpleview/image/upload/v1479294427/crm/tasmaniaau/simpleview0-4029f1a85056a36_4029f38c-5056-a36a-0cf6231230353b32.png';
		const options: NavigationProps = {
			type: NavigationVariants.combo,
			showSecondaryNav: true,
			logo: {
				defaultSource: {
					imageUrl: logoUrl,
				},
			},
		};
		// Act
		render(
			<Navigation
				{...options}
				data-testid='image'
			/>,
		);
		// Assert
		const navComponent = screen.getByTestId('image');
		const logoImage = navComponent.querySelector('img');
		expect(logoImage).toHaveAttribute('src', logoUrl);
	});

	it('renders children correctly', () => {
		// Arrange
		const logoUrl =
			'https://res.cloudinary.com/simpleview/image/upload/v1479294427/crm/tasmaniaau/simpleview0-4029f1a85056a36_4029f38c-5056-a36a-0cf6231230353b32.png';
		const options: NavigationProps = {
			type: NavigationVariants.dropDownNav,
			showSecondaryNav: true,
			logo: {
				defaultSource: {
					imageUrl: logoUrl,
				},
			},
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
		const logoUrl =
			'https://res.cloudinary.com/simpleview/image/upload/v1479294427/crm/tasmaniaau/simpleview0-4029f1a85056a36_4029f38c-5056-a36a-0cf6231230353b32.png';
		const options: NavigationProps = {
			type: NavigationVariants.dropDownNav,
			showSecondaryNav: false,
			logo: {
				defaultSource: {
					imageUrl: logoUrl,
				},
			},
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
		const logoUrl =
			'https://res.cloudinary.com/simpleview/image/upload/v1479294427/crm/tasmaniaau/simpleview0-4029f1a85056a36_4029f38c-5056-a36a-0cf6231230353b32.png';
		const options: NavigationProps = {
			type: NavigationVariants.dropDownNav,
			showSecondaryNav: true,
			logo: {
				defaultSource: {
					imageUrl: logoUrl,
				},
			},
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
