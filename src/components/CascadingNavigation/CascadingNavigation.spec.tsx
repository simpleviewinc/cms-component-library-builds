/* eslint-disable testing-library/no-node-access */
import React from 'react';
import {
	render,
	screen,
	waitFor,
	fireEvent,
} from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import { navTree } from '../../utils/test-data/navigation/NavTestData';
import CascadingNavigation from './CascadingNavigation';
import styles from './CascadingNavigation.module.css';

expect.extend(toHaveNoViolations);

describe('CascadingNavigation', () => {
	it('should render a "primary" style nav list by default', () => {
		render(
			<CascadingNavigation
				navList={{
					id: 'nav-tree-1',
					items: navTree,
				}}
				data-testid='test-nav'
			/>,
		);
		const nav = screen.getByTestId('test-nav');
		const list = nav.querySelector(`.${styles['nav-list']}`);

		expect(list).toBeInTheDocument();
		expect(nav.classList.contains(styles.primary)).toBeTruthy();
	});

	it('should render a "secondary" style nav list', () => {
		render(
			<CascadingNavigation
				navList={{
					id: 'nav-tree-1',
					items: navTree,
					type: 'secondary',
				}}
				data-testid='test-nav'
			/>,
		);
		const nav = screen.getByTestId('test-nav');
		const list = nav.querySelector(`.${styles['nav-list']}`);

		expect(list).toBeInTheDocument();
		expect(nav.classList.contains(styles.secondary)).toBeTruthy();
	});

	it('should reveal a dropdown on hover', async () => {
		render(
			<CascadingNavigation
				navList={{
					id: 'nav-tree-1',
					items: navTree,
				}}
				data-testid='test-nav'
			/>,
		);
		const nav = screen.getByTestId('test-nav');
		const navItem = nav.querySelector('.nav-item') as HTMLLIElement;
		const dropdown = nav.querySelector('.dropdown-menu');
		const user = userEvent.setup();

		await user.hover(navItem);
		await waitFor(() => {
			expect(dropdown).toBeVisible();
		});
	});

	it('should reveal a dropdown on focus', async () => {
		render(
			<CascadingNavigation
				navList={{
					id: 'nav-tree-1',
					items: navTree,
				}}
				data-testid='test-nav'
			/>,
		);
		const nav = screen.getByTestId('test-nav');
		const navLink = nav.querySelector(
			'.nav-link',
		) as HTMLAnchorElement;
		const dropdown = nav.querySelector('.dropdown-menu');

		fireEvent(navLink, new FocusEvent('focus'));
		await waitFor(() => {
			expect(dropdown).toBeVisible();
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<CascadingNavigation
				navList={{
					id: 'nav-tree-1',
					items: navTree,
				}}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
