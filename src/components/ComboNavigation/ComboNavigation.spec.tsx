/* eslint-disable testing-library/no-node-access */
import React, { useState } from 'react';
import {
	render,
	screen,
	cleanup,
	waitFor,
} from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import { faAbacus, faCat } from '@fortawesome/pro-solid-svg-icons';
import {
	navTree,
	navTreeTheSecond,
} from '../../utils/test-data/navigation/NavTestData';
import ComboNavigation from './ComboNavigation';
import styles from './ComboNavigation.module.css';

const Demo = () => {
	const [navOpen, setNavOpen] = useState(true);

	return (
		<div data-testid='combo-nav-demo'>
			<button
				onClick={() => setNavOpen(false)}
				data-testid='close-nav-button'
			>
				Close the nav
			</button>
			<ComboNavigation
				navLists={[
					{
						id: 'abc',
						items: navTree,
					},
				]}
				navOpen={navOpen}
			/>
		</div>
	);
};

expect.extend(toHaveNoViolations);

describe('ComboNavigation', () => {
	afterEach(cleanup);

	it('should render one primary and one secondary nav list', () => {
		render(
			<ComboNavigation
				navLists={[
					{
						id: 'abc',
						items: navTree,
					},
					{
						id: 'def',
						items: navTreeTheSecond,
						type: 'secondary',
					},
				]}
				data-testid='test-combo-nav'
			/>,
		);
		const nav = screen.getByTestId('test-combo-nav');
		const lists = Array.from(
			nav.querySelectorAll(`.${styles['nav-list']}`),
		);
		const hasOnePrimaryList =
			lists.filter((list) =>
				list.classList.contains(styles.primary),
			).length === 1;
		const hasOneSecondaryList =
			lists.filter((list) =>
				list.classList.contains(styles.secondary),
			).length === 1;

		expect(hasOnePrimaryList).toBeTruthy();
		expect(hasOneSecondaryList).toBeTruthy();
	});

	it('should render custom "open" and "close" icons', () => {
		render(
			<ComboNavigation
				navLists={[
					{
						id: 'abc',
						items: navTree,
					},
				]}
				openIcon={{
					def: faCat,
				}}
				closeIcon={{
					def: faAbacus,
				}}
				data-testid='test-combo-nav'
			/>,
		);
		const nav = screen.getByTestId('test-combo-nav');
		const openIconIsCat =
			nav
				.querySelector('.dropdown-toggle .open-icon svg')
				?.getAttribute('data-icon') === 'cat';
		const closeIconIsAbacus =
			nav
				.querySelector('.dropdown-toggle .close-icon svg')
				?.getAttribute('data-icon') === 'abacus';

		expect(openIconIsCat).toBeTruthy();
		expect(closeIconIsAbacus).toBeTruthy();
	});

	it('should close all dropdown menus when "navOpen" is set to false', async () => {
		render(<Demo />);
		const nav = screen.getByTestId('combo-nav-demo');
		const closeNavButton = screen.getByTestId('close-nav-button');
		const user = userEvent.setup();
		const dropdownToggle = nav.querySelector(
			'.dropdown-toggle',
		) as HTMLButtonElement;

		await user.click(dropdownToggle);

		await waitFor(() => {
			expect(dropdownToggle.getAttribute('aria-expanded')).toBe(
				'true',
			);
		});

		await user.click(closeNavButton);

		await waitFor(() => {
			expect(dropdownToggle.getAttribute('aria-expanded')).toBe(
				'false',
			);
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<ComboNavigation
				navLists={[
					{
						id: 'abc',
						items: navTree,
					},
				]}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
