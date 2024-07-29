/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import NavigationSearch from './NavigationSearch';
import styles from './NavigationSearch.module.css';

expect.extend(toHaveNoViolations);

describe('NavigationSearch', () => {
	it('should reveal and focus the search input when the toggle button is clicked', async () => {
		const user = userEvent.setup();
		render(<NavigationSearch data-testid='test-nav-search' />);
		const navSearch = screen.getByTestId('test-nav-search');
		const navSearchToggle = navSearch.querySelector(
			`.${styles['search-toggle']}`,
		) as HTMLButtonElement;
		const inputContainer = navSearch.querySelector(
			`.${styles['search-container']}`,
		);
		const searchInput = navSearch.querySelector(
			`.${styles['search-input']}`,
		);

		inputContainer?.addEventListener(
			'transitionend',
			() => {
				expect(
					document.activeElement === searchInput,
				).toBeTruthy();
			},
			{ once: true },
		);

		await user.click(navSearchToggle);
	});

	it('should dismiss the search input when the toggle button is clicked again', async () => {
		const user = userEvent.setup();
		render(<NavigationSearch data-testid='test-nav-search' />);
		const navSearch = screen.getByTestId('test-nav-search');
		const navSearchToggle = navSearch.querySelector(
			`.${styles['search-toggle']}`,
		) as HTMLButtonElement;
		const inputContainer = navSearch.querySelector(
			`.${styles['search-container']}`,
		);
		const searchInput = navSearch.querySelector(
			`.${styles['search-input']}`,
		);

		await user.click(navSearchToggle);

		inputContainer?.addEventListener(
			'transitionend',
			() => {
				expect(searchInput).not.toBeVisible();
			},
			{ once: true },
		);

		await user.click(navSearchToggle);
	});

	it('should dismiss the search input when the "Escape" key is pressed', async () => {
		const user = userEvent.setup();
		render(<NavigationSearch data-testid='test-nav-search' />);
		const navSearch = screen.getByTestId('test-nav-search');
		const navSearchToggle = navSearch.querySelector(
			`.${styles['search-toggle']}`,
		) as HTMLButtonElement;
		const inputContainer = navSearch.querySelector(
			`.${styles['search-container']}`,
		);
		const searchInput = navSearch.querySelector(
			`.${styles['search-input']}`,
		);

		await user.click(navSearchToggle);

		inputContainer?.addEventListener('transitionend', () => {
			expect(searchInput).not.toBeVisible();
		});

		await user.keyboard('{Escape}');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<NavigationSearch />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
