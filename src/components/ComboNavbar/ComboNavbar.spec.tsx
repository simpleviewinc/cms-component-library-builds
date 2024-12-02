/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import ComboNavbar from './ComboNavbar';
import Link from '../Link';
import { ImageProps } from '../Image';
import {
	navTree,
	navTreeTheSecond,
} from '../../utils/test-data/navigation/NavTestData';
import { NavListType } from '../../types/navigation/NavigationType';

expect.extend(toHaveNoViolations);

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

	it('renders the logo component', async () => {
		render(
			<ComboNavbar
				navLists={navLists}
				logoAsset={logoUrl}
				data-testid='cascading'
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
			<ComboNavbar
				navLists={navLists}
				logoAsset={logoUrl}
				headerWidgetsDesktop={childrenComponents}
				data-testid='cascading'
			/>,
		);
		const childButton = await screen.findByTestId('cta-child');
		expect(childButton).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<ComboNavbar
				navLists={navLists}
				logoAsset={logoUrl}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
