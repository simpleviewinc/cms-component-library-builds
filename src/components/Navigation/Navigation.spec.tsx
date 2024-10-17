/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { NavigationVariants } from './navigation-types';
import Navigation from './Navigation';
import Link from '../Link';
import { ImageProps } from '../Image';
import {
	navTree,
	navTreeTheSecond,
} from '../../utils/test-data/navigation/NavTestData';
import { NavListType } from '../../types/navigation/NavigationType';

expect.extend(toHaveNoViolations);

jest.mock('./variants/CascadingNavbar', () =>
	jest.requireActual('./variants/CascadingNavbar'),
);

const logoUrl: ImageProps = {
	id: 'logo',
	defaultSource: {
		imageUrl:
			'https://www.simpleviewinc.com/includes/public/assets/shared/logos/logo-simpleview.svg',
	},
	altText: 'Simpleview Logo',
	loading: 'eager',
	credit: 'Simpleview',
};

const childrenComponents = (
	<Link
		to={{
			url: 'https://simpleviewinc.com',
			target: '_blank',
		}}
		size='small'
		variant='primaryWhite'
		data-testid='cta-child'
	>
		Button CTA
	</Link>
);

const navLists: NavListType[] = [
	{ items: navTree, id: 'nav-tree-1' },
	{
		items: navTreeTheSecond,
		id: 'nav-tree-2',
		type: 'secondary',
	},
];

describe('Navigation', () => {
	afterEach(() => {
		jest.clearAllMocks();
	});

	it('renders a Cascading Navigation component via lazy loading', async () => {
		render(
			<Navigation
				type={NavigationVariants.cascading}
				showSecondaryNav
				navLists={navLists}
				logoAsset={logoUrl}
				headerAttributesExtra={
					{
						'data-testid': 'cascading',
					} as React.HTMLAttributes<HTMLDivElement>
				}
			/>,
		);
		const nav = await screen.findByTestId('cascading');
		expect(nav).toBeInTheDocument();
	});

	it('renders the logo component', async () => {
		render(
			<Navigation
				type={NavigationVariants.cascading}
				showSecondaryNav
				navLists={navLists}
				logoAsset={logoUrl}
				headerAttributesExtra={
					{
						'data-testid': 'cascading',
					} as React.HTMLAttributes<HTMLDivElement>
				}
			/>,
		);
		const navLogoImgs = await screen.findAllByAltText(
			'Simpleview Logo',
		);
		navLogoImgs.forEach((navLogoImg) => {
			expect(navLogoImg).toHaveAttribute(
				'src',
				logoUrl.defaultSource.imageUrl,
			);
		});
	});

	it('renders children correctly', async () => {
		render(
			<Navigation
				type={NavigationVariants.cascading}
				showSecondaryNav
				navLists={navLists}
				logoAsset={logoUrl}
				headerWidgetsDesktop={childrenComponents}
				headerAttributesExtra={
					{
						'data-testid': 'cascading',
					} as React.HTMLAttributes<HTMLDivElement>
				}
			/>,
		);
		const childButton = await screen.findByTestId('cta-child');
		expect(childButton).toBeInTheDocument();
	});

	it('renders the primary nav only', async () => {
		render(
			<Navigation
				type={NavigationVariants.cascading}
				showSecondaryNav={false}
				navLists={navLists}
				logoAsset={logoUrl}
				headerAttributesExtra={
					{
						'data-testid': 'primary',
					} as React.HTMLAttributes<HTMLDivElement>
				}
			/>,
		);

		const navComponent = await screen.findByTestId('primary');
		expect(navComponent).toBeInTheDocument();
		expect(navComponent).toHaveClass('primary-only');
	});

	it('renders the primary and secondary nav', async () => {
		render(
			<Navigation
				type={NavigationVariants.cascading}
				showSecondaryNav
				navLists={navLists}
				logoAsset={logoUrl}
				headerAttributesExtra={
					{
						'data-testid': 'secondary',
					} as React.HTMLAttributes<HTMLDivElement>
				}
			/>,
		);
		const navComponent = await screen.findByTestId('secondary');
		expect(navComponent).toBeInTheDocument();
		expect(navComponent).toHaveClass('show-secondary');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Navigation
				type={NavigationVariants.cascading}
				showSecondaryNav
				navLists={navLists}
				logoAsset={logoUrl}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
